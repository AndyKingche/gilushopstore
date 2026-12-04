import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, ChangeDetectorRef, Inject, PLATFORM_ID, ElementRef, ViewChild, HostListener } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { CartItem } from '../../../core/models/cart-item.model';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-cart-sidebar',
  templateUrl: './cart-sidebar.component.html',
  styleUrls: ['./cart-sidebar.component.scss'],
  animations: [
    trigger('slideAnimation', [
      state('closed', style({ transform: 'translateX(100%)' })),
      state('open', style({ transform: 'translateX(0)' })),
      // Drawer curve in, quicker ease-out away
      transition('closed => open', [animate('420ms cubic-bezier(0.32, 0.72, 0, 1)')]),
      transition('open => closed', [animate('260ms cubic-bezier(0.23, 1, 0.32, 1)')])
    ]),
    trigger('fadeAnimation', [
      state('closed', style({ opacity: 0 })),
      state('open', style({ opacity: 1 })),
      transition('closed => open', [animate('300ms ease-out')]),
      transition('open => closed', [animate('300ms ease-in')])
    ])
  ]
})
export class CartSidebarComponent implements OnInit, OnChanges {
  private _isOpen = false;
  @ViewChild('cartSidebar') cartSidebar?: ElementRef<HTMLElement>;
  @ViewChild('cartOverlay') cartOverlay?: ElementRef<HTMLElement>;
  private drawerDrag: { pointerId: number; startX: number; startTime: number; deltaX: number; dragging: boolean } | null = null;

  @Input()
  get isOpen(): boolean { return this._isOpen; }
  set isOpen(value: boolean) {
    this._isOpen = value;
    if (value) {
      this.checkAuth();
      this.cdr.detectChanges();
      setTimeout(() => {
        if (this.cartSidebar) {
          const sidebar = this.cartSidebar.nativeElement;
          sidebar.style.transition = '';
          sidebar.style.transform = '';
        }
        if (this.cartOverlay) {
          this.cartOverlay.nativeElement.style.transition = '';
          this.cartOverlay.nativeElement.style.opacity = '';
        }
      }, 0);
    }
  }

  @Output() close = new EventEmitter<void>();
  cartItems$: Observable<CartItem[]>;
  total = 0;
  itemCount = 0;
  isLoggedIn = false;
  userName = '';

  constructor(
    private cdr: ChangeDetectorRef,
    private cartService: CartService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.cartItems$ = this.cartService.items$;
  }

  ngOnInit(): void {
    this.cartService.items$.subscribe(items => {
      this.total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      this.itemCount = items.reduce((count, item) => count + item.quantity, 0);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] && changes['isOpen'].currentValue === true) {
      this.checkAuth();
      this.cdr.detectChanges();
    }
  }

  checkAuth(): void {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('authToken');
      const name = localStorage.getItem('userName');
      this.isLoggedIn = !!token;
      this.userName = name || '';
    }
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userName');
    }
    this.isLoggedIn = false;
    this.userName = '';
    this.router.navigate(['/']);
  }

  onClose(): void { this.close.emit(); }
  removeItem(productId: string): void { this.cartService.removeItem(productId); }
  updateQuantity(productId: string, quantity: number): void { this.cartService.updateQuantity(productId, quantity); }
  clearCart(): void { this.cartService.clearCart(); }

  checkout(): void {
    this.cartService.openWhatsApp();
  }

  // Payphone checkout lives in its own page now
  vistaPago(): void {
    if (this.cartService.getItemCount() === 0) {
      return;
    }
    this.onClose();
    this.router.navigate(['/checkout']);
  }

  onDrawerPointerDown(event: PointerEvent): void {
    if (!isPlatformBrowser(this.platformId) || event.pointerType === 'mouse' || !this.cartSidebar) {
      return;
    }

    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, button, a, form')) {
      return;
    }

    this.drawerDrag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startTime: performance.now(),
      deltaX: 0,
      dragging: false
    };
    this.cartSidebar.nativeElement.setPointerCapture(event.pointerId);
  }

  onDrawerPointerMove(event: PointerEvent): void {
    if (!this.drawerDrag || this.drawerDrag.pointerId !== event.pointerId || !this.cartSidebar) {
      return;
    }

    const deltaX = event.clientX - this.drawerDrag.startX;
    if (!this.drawerDrag.dragging && deltaX > 8) {
      this.drawerDrag.dragging = true;
    }
    if (!this.drawerDrag.dragging) {
      return;
    }

    const resisted = Math.max(0, deltaX);
    const width = this.cartSidebar.nativeElement.offsetWidth;
    const rubberBand = resisted > width * 0.45
      ? width * 0.45 + (resisted - width * 0.45) * 0.2
      : resisted;
    this.drawerDrag.deltaX = deltaX;
    this.cartSidebar.nativeElement.style.transition = 'none';
    this.cartSidebar.nativeElement.style.transform = `translateX(${rubberBand}px)`;

    if (this.cartOverlay) {
      const progress = Math.min(resisted / width, 1);
      this.cartOverlay.nativeElement.style.opacity = String(1 - progress);
    }
  }

  onDrawerPointerUp(event: PointerEvent): void {
    if (!this.drawerDrag || this.drawerDrag.pointerId !== event.pointerId || !this.cartSidebar) {
      return;
    }

    const elapsed = Math.max(performance.now() - this.drawerDrag.startTime, 1);
    const velocity = this.drawerDrag.deltaX / elapsed * 1000;
    const threshold = this.cartSidebar.nativeElement.offsetWidth * 0.35;
    const shouldClose = this.drawerDrag.deltaX > threshold || (this.drawerDrag.deltaX > 24 && velocity > 700);
    this.finishDrawerDrag(shouldClose);
  }

  onDrawerPointerCancel(event: PointerEvent): void {
    if (this.drawerDrag?.pointerId === event.pointerId) {
      this.finishDrawerDrag(false);
    }
  }

  private finishDrawerDrag(shouldClose: boolean): void {
    if (!this.cartSidebar) {
      this.drawerDrag = null;
      return;
    }

    const sidebar = this.cartSidebar.nativeElement;
    sidebar.style.transition = 'transform 220ms cubic-bezier(0.32, 0.72, 0, 1)';
    if (shouldClose) {
      sidebar.style.transform = `translateX(${sidebar.offsetWidth}px)`;
      if (this.cartOverlay) {
        this.cartOverlay.nativeElement.style.transition = 'opacity 220ms ease';
        this.cartOverlay.nativeElement.style.opacity = '0';
      }
      window.setTimeout(() => this.onClose(), this.prefersReducedMotion() ? 120 : 220);
    } else {
      sidebar.style.transform = 'translateX(0)';
      if (this.cartOverlay) {
        this.cartOverlay.nativeElement.style.transition = 'opacity 180ms ease';
        this.cartOverlay.nativeElement.style.opacity = '1';
      }
    }
    this.drawerDrag = null;
  }

  private prefersReducedMotion(): boolean {
    return isPlatformBrowser(this.platformId) &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  }

  getImageUrl(path: string): string {
    return `${environment.imageUrl}/${path}`;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen) {
      this.onClose();
    }
  }

  goToShop(): void {
    this.onClose();
    this.router.navigate(['/shop']);
  }

  trackByProduct(_index: number, item: CartItem): string {
    return item.product.id;
  }

  private static readonly LOWER_WORDS = new Set(['de', 'del', 'en', 'y', 'e', 'o', 'u', 'a', 'al', 'la', 'el', 'los', 'las', 'con', 'para', 'por', 'sin']);

  /** ALL-CAPS catalog names shown in title case; mixed case is left as is. */
  displayName(text: string | null | undefined): string {
    if (!text) {
      return '';
    }
    const letters = text.replace(/\bx\d+\b/gi, '').replace(/[^\p{L}]/gu, '');
    if (letters.length <= 3 || letters !== letters.toUpperCase()) {
      return text;
    }
    return text
      .toLowerCase()
      .split(' ')
      .map((word, index) => {
        if (/^x\d+$/.test(word)) return word;
        if (index > 0 && CartSidebarComponent.LOWER_WORDS.has(word)) return word;
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(' ');
  }
}