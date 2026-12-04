import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Observable, Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { CartItem } from '../../core/models/cart-item.model';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { ModalService } from '../../core/services/modal.service';
import { PayphoneOrderRequest } from '../../core/services/payphone-confirmation.service';
import { PendingPayphoneOrderService } from '../../core/services/pending-payphone-order.service';

interface CheckoutFormControls {
  nameOrder: FormControl<string>;
  identificationOrder: FormControl<string>;
  cellphoneOrder: FormControl<string>;
  provinceOrder: FormControl<string>;
  cityOrder: FormControl<string>;
  addressReference: FormControl<string>;
}

type CheckoutField = keyof CheckoutFormControls;

interface PayphoneButtonOptions {
  token: string;
  storeId: string;
  amount: number;
  amountWithoutTax: number;
  amountWithTax: number;
  tax: number;
  service: number;
  tip: number;
  currency: string;
  clientTransactionId: string;
  reference: string;
  backgroundColor: string;
}

declare const PPaymentButtonBox: new (options: PayphoneButtonOptions) => {
  render: (selector: string) => void;
};

// Catalogue prices already include 15% VAT
const VAT_RATE = 1.15;

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit, OnDestroy {
  cartItems$: Observable<CartItem[]>;
  total = 0;
  itemCount = 0;
  paymentError = '';
  isPreparingPayment = false;
  checkoutForm!: FormGroup<CheckoutFormControls>;

  // Typed so the template can't drift from the form
  readonly errors: Record<CheckoutField, string> = {
    nameOrder: 'Ingresa tu nombre completo.',
    identificationOrder: 'Escribe un número de 10 o 13 dígitos.',
    cellphoneOrder: 'Escribe un celular de 10 a 13 dígitos, sin espacios.',
    provinceOrder: 'Ingresa la provincia.',
    cityOrder: 'Ingresa la ciudad.',
    addressReference: 'Escribe una dirección y una referencia de entrega.'
  };

  private readonly DRAFT_KEY = 'gilu-checkout-draft';
  private subscriptions = new Subscription();

  constructor(
    private cartService: CartService,
    private modalService: ModalService,
    private formBuilder: FormBuilder,
    private pendingOrderService: PendingPayphoneOrderService,
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.cartItems$ = this.cartService.items$;
  }

  ngOnInit(): void {
    this.checkoutForm = this.formBuilder.nonNullable.group({
      nameOrder: ['', [Validators.required, Validators.pattern(/\S/), Validators.minLength(2), Validators.maxLength(100)]],
      identificationOrder: ['', [Validators.required, Validators.pattern(/^(?:\d{10}|\d{13})$/)]],
      cellphoneOrder: ['', [Validators.required, Validators.pattern(/^\d{10,13}$/)]],
      provinceOrder: ['', [Validators.required, Validators.pattern(/\S/), Validators.minLength(2), Validators.maxLength(80)]],
      cityOrder: ['', [Validators.required, Validators.pattern(/\S/), Validators.minLength(2), Validators.maxLength(80)]],
      addressReference: ['', [Validators.required, Validators.pattern(/\S/), Validators.minLength(5), Validators.maxLength(240)]]
    });

    this.restoreDraft();

    // Keep what was typed if the page reloads or the buyer goes back to the shop
    this.subscriptions.add(
      this.checkoutForm.valueChanges.pipe(debounceTime(300)).subscribe(value => this.saveDraft(value))
    );

    this.subscriptions.add(
      this.cartService.items$.subscribe(items => {
        this.total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
        this.itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
    this.modalService.close();
  }

  get taxIncluded(): number {
    return this.total - this.total / VAT_RATE;
  }

  showError(field: CheckoutField): boolean {
    const control = this.checkoutForm.controls[field];
    return control.invalid && control.touched;
  }

  getImageUrl(path: string): string {
    return `${environment.imageUrl}/${path}`;
  }

  ejecutarCajitaPagos(): void {
    this.checkoutForm.markAllAsTouched();
    this.paymentError = '';

    if (this.checkoutForm.invalid) {
      this.focusFirstInvalid();
      return;
    }
    if (this.cartService.getItemCount() === 0 || this.isPreparingPayment) {
      return;
    }
    if (!isPlatformBrowser(this.platformId)) {
      this.paymentError = 'El pago solo se puede iniciar desde un navegador.';
      return;
    }
    if (typeof PPaymentButtonBox === 'undefined') {
      this.paymentError = 'No pudimos cargar Payphone. Actualiza la página e inténtalo de nuevo.';
      return;
    }

    this.isPreparingPayment = true;
    const clientTransactionID = 'ID-' + Date.now();
    const items = this.cartService.getItems();
    const amount = Math.round(this.cartService.getTotal() * 100);
    const amountWithTax = Math.round(amount / VAT_RATE);
    const tax = amount - amountWithTax;
    const order = this.buildOrderRequest(items, tax);

    try {
      this.pendingOrderService.save(clientTransactionID, order);
      const ppb = new PPaymentButtonBox({
        // Credenciales Payphone
        token: environment.payphone_token,
        storeId: environment.payphone_storeId,

        // Los precios del catálogo incluyen IVA del 15%; PayPhone recibe valores en centavos.
        amount,
        amountWithoutTax: 0,
        amountWithTax,
        tax,

        service: 0,
        tip: 0,

        currency: 'USD',

        clientTransactionId: clientTransactionID,

        reference: 'Compra en GILÚ SHOP',

        backgroundColor: '#D95F80'
      });

      this.modalService.open();
      setTimeout(() => ppb.render('#pp-button'), 0);
    } catch (error) {
      console.error('No se pudo preparar el pago con Payphone.', error);
      this.paymentError = 'No pudimos preparar el pago. Revisa tu conexión e inténtalo de nuevo.';
    } finally {
      this.isPreparingPayment = false;
    }
  }

  private focusFirstInvalid(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const field = (Object.keys(this.checkoutForm.controls) as CheckoutField[])
      .find(key => this.checkoutForm.controls[key].invalid);
    if (field) {
      document.querySelector<HTMLElement>(`[formControlName="${field}"]`)?.focus();
    }
  }

  private restoreDraft(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      const draft = JSON.parse(sessionStorage.getItem(this.DRAFT_KEY) || '{}');
      this.checkoutForm.patchValue(draft, { emitEvent: false });
    } catch {
      sessionStorage.removeItem(this.DRAFT_KEY);
    }
    // Signed-in buyers start with their name filled in
    const name = this.authService.userName();
    if (name && !this.checkoutForm.controls.nameOrder.value) {
      this.checkoutForm.controls.nameOrder.setValue(name, { emitEvent: false });
    }
  }

  private saveDraft(value: Partial<Record<CheckoutField, string>>): void {
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.setItem(this.DRAFT_KEY, JSON.stringify(value));
    }
  }

  private buildOrderRequest(items: CartItem[], taxCents: number): PayphoneOrderRequest {
    const form = this.checkoutForm.getRawValue();
    const details = items.map(item => {
      const totalCents = Math.round(item.product.price * item.quantity * 100);
      const netCents = Math.round(totalCents / VAT_RATE);
      return {
        quantity: item.quantity,
        description: `${item.product.name} (${item.product.brand})`,
        totalValue: totalCents / 100,
        totalValueWithoutTax: netCents / 100,
        productTax: (totalCents - netCents) / 100
      };
    });
    const today = new Date();
    const orderDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');

    return {
      orderStatus: 'Pendiente',
      orderKind: 'Venta online',
      orderTax: taxCents / 100,
      orderDate,
      orderTotal: Math.round(this.cartService.getTotal() * 100) / 100,
      userId: null,
      clientId: null,
      enterpriseId: null,
      invoiceId: null,
      ...form,
      details
    };
  }
}
