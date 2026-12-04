import { animate, style, transition, trigger } from '@angular/animations';
import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { SeoService } from '../../core/services/seo.service';

interface CarouselProduct {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  animations: [
    trigger('productDepth', [
      transition('* => *', [
        style({
          opacity: 0.35,
          transform: 'translate3d(0, 14px, -180px) scale(0.84)'
        }),
        animate(
          '760ms cubic-bezier(0.16, 1, 0.3, 1)',
          style({ opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' })
        )
      ])
    ]),
    trigger('productLabel', [
      transition('* => *', [
        style({ opacity: 0, filter: 'blur(4px)', transform: 'translateY(4px)' }),
        animate(
          '320ms cubic-bezier(0.23, 1, 0.32, 1)',
          style({ opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' })
        )
      ])
    ]),
    trigger('productShadow', [
      transition('* => *', [
        style({
          opacity: 0.08,
          transform: 'translate3d(-50%, 10px, -180px) scale(0.72)'
        }),
        animate(
          '760ms cubic-bezier(0.16, 1, 0.3, 1)',
          style({
            opacity: 0.24,
            transform: 'translate3d(-50%, 0, 0) scale(1)'
          })
        )
      ])
    ])
  ]
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly carouselAutoplayIntervalMs = 6000;
  private carouselDrag: { pointerId: number; startX: number; startY: number; startTime: number; deltaX: number; horizontal: boolean } | null = null;

  readonly carouselProducts: CarouselProduct[] = [
    {
      src: 'assets/carousel/maybelline.webp',
      alt: 'Base Super Stay Lumi Matte de Maybelline'
    },
    {
      src: 'assets/carousel/hudab.webp',
      alt: 'Polvo compacto de Huda Beauty'
    },
    {
      src: 'assets/carousel/toofaced.png',
      alt: 'Corrector Born This Way de Too Faced'
    },
    {
      src: 'assets/carousel/benetint.png',
      alt: 'Tinta para labios y mejillas Benetint de Benefit'
    },
    {
      src: 'assets/carousel/patrick-ta.png',
      alt: 'Blush y bronzer de Patrick Ta'
    },
    {
      src: 'assets/carousel/got2b.png',
      alt: 'Gel de cejas Got2b de Schwarzkopf'
    },
    {
      src: 'assets/carousel/mayfit.png',
      alt: 'Base Fit Me de Maybelline'
    },
    {
      src: 'assets/carousel/ital.png',
      alt: 'Italia Deluxe - lip liner'
    },
    {
      src: 'assets/carousel/rare.png',
      alt: 'Rare Beauty - blush'
    },
    {
      src: 'assets/carousel/fitmeloose.png',
      alt: 'Maybelline Fit Me Loose Powder'
    },
    {
      src: 'assets/carousel/matteink.png',
      alt: 'Maybelline Matte Ink - labial líquido'
    },
    {
      src: 'assets/carousel/skinink.png',
      alt: 'Loreal Skin Ink - base líquida'
    },
    {
      src: 'assets/carousel/lorealinfa.png',
      alt: 'Loreal Infalliblel - corrector líquido'
    },
    {
      src: 'assets/carousel/baseinfa.png',
      alt: 'Loreal Infallible - base líquida'
    },
    {
      src: 'assets/carousel/elftint.png',
      alt: 'Elf Cosmetics - tint para labios y mejillas'
    },
    {
      src: 'assets/carousel/elfcorrector.webp',
      alt: 'Elf Cosmetics - corrector líquido'
    },
    {
      src: 'assets/carousel/maybellineteddy.png',
      alt: 'Nyx Cosmetics - blush compacto'
    },
    {
      src: 'assets/carousel/liplinerbcc.png',
      alt: 'Lápiz delineador de labios de Beauty Creations'
    },
    {
      src: 'assets/carousel/lorealprom.png',
      alt: 'Base Infallible Pro-Matte de L’Oréal Paris'
    },
    {
      src: 'assets/carousel/maybellineteddy.png',
      alt: 'Tinta Super Stay Teddy Tint de Maybelline'
    },
    {
      src: 'assets/carousel/milanirubor.png',
      alt: 'Rubor compacto de Milani'
    },
    {
      src: 'assets/carousel/lorealfij.png',
      alt: 'Spray fijador Infallible de L’Oréal Paris'
    },
    {
      src: 'assets/carousel/bcreaba.webp',
      alt: 'Tinte labial Pink Energy de Beauty Creations'
    },
    {
      src: 'assets/carousel/lip-italia.png',
      alt: 'Labial de Italia Deluxe'
    },
    {
      src: 'assets/carousel/elfpower.png',
      alt: 'Primer Power Grip de e.l.f. Cosmetics'
    },
    {
      src: 'assets/carousel/bissusubor.png',
      alt: 'Rubor compacto de Bissú'
    },
    {
      src: 'assets/carousel/elfblush.webp',
      alt: 'Rubor líquido de e.l.f. Cosmetics'
    },
    {
      src: 'assets/carousel/benefithoola.png',
      alt: 'Bronceador Hoola de Benefit'
    },
    {
      src: 'assets/carousel/starface.png',
      alt: 'Parches hidrocoloides para granitos de Starface'
    },
    {
      src: 'assets/carousel/catricecorrector.avif',
      alt: 'Corrector líquido de Catrice'
    },
    {
      src: 'assets/carousel/maybellingrippy.png',
      alt: 'Primer Grippy Serum de Maybelline'
    },
    {
      src: 'assets/carousel/lorealskintint.png',
      alt: 'Base con color Accord Parfait Nude de L’Oréal Paris'
    },
    {
      src: 'assets/carousel/contourelf.png',
      alt: 'Contorno Halo Glow Beauty Wand de e.l.f. Cosmetics'
    },
    {
      src: 'assets/carousel/settingsorayelf.webp',
      alt: 'Spray fijador Power Grip Dewy de e.l.f. Cosmetics'
    },
    {
      src: 'assets/carousel/elff.webp',
      alt: 'Tinta labial de e.l.f. Cosmetics'
    },
    {
      src: 'assets/carousel/bcr.png',
      alt: 'Rubor compacto de Beauty Creations'
    },
    {
      src: 'assets/carousel/nyxglue.png',
      alt: 'Primer The Face Glue de NYX Professional Makeup'
    },
    {
      src: 'assets/carousel/onesi.png',
      alt: 'Spray fijador On ’Til Dawn de One/Size'
    },
    {
      src: 'assets/carousel/elflapizcejas.webp',
      alt: 'Lápiz para cejas de e.l.f. Cosmetics'
    },
    {
      src: 'assets/carousel/lorealhialu.png',
      alt: 'Tinta labial Hyaluron Tint de L’Oréal Paris'
    }
  ];

  /** Product cut-outs for the cajitas emprendedoras band. */
  readonly ventureProducts: string[] = [
    'assets/carousel/maybellineteddy.png',
    'assets/carousel/matteink.png',
    'assets/carousel/elftint.png'
  ];

  carouselIndex = 0;
  prefersReducedMotion = false;
  /** Autoplay rests while the pointer or keyboard focus is on the carousel. */
  isCarouselHeld = false;

  private routerSubscription?: Subscription;
  private reducedMotionQuery?: MediaQueryList;
  private carouselTimer?: number;

  private readonly onReducedMotionChange = (event: MediaQueryListEvent): void => {
    this.prefersReducedMotion = event.matches;
    this.syncCarouselAutoplay();
  };

  constructor(
    private seoService: SeoService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.pickRandomStartProduct();
    this.setupMotionPreference();
    this.setupSeo();
    
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      if (event.urlAfterRedirects === '/' || event.urlAfterRedirects === '') {
        this.setupSeo();
      }
    });

    this.seoService.setJsonLd(
    this.seoService.generateWebSiteSchema(),
    'schema-website'
  );

  this.seoService.setJsonLd(
    this.seoService.generateOrganizationSchema(),
    'schema-organization'
  );

  this.seoService.setJsonLd(
    this.seoService.generateLocalBusinessSchema(),
    'schema-store'
  );
  }

  ngAfterViewInit(): void {
    this.setupSeo();
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
    this.reducedMotionQuery?.removeEventListener('change', this.onReducedMotionChange);
    this.stopCarouselAutoplay();
  }

  get activeCarouselProduct(): CarouselProduct {
    return this.carouselProducts[this.carouselIndex];
  }

  /** Re-creates the progress bar on every slide and every hold/release. */
  get progressKey(): string {
    return `${this.carouselIndex}-${this.isCarouselHeld}`;
  }

  get isAutoplayRunning(): boolean {
    return this.carouselTimer !== undefined;
  }

  pad(value: number): string {
    return value.toString().padStart(2, '0');
  }

  onCarouselPointerDown(event: PointerEvent): void {
    if (!isPlatformBrowser(this.platformId) || event.pointerType === 'mouse') {
      return;
    }
    this.carouselDrag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startTime: performance.now(),
      deltaX: 0,
      horizontal: false
    };
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  onCarouselPointerMove(event: PointerEvent): void {
    if (!this.carouselDrag || this.carouselDrag.pointerId !== event.pointerId) {
      return;
    }
    const deltaX = event.clientX - this.carouselDrag.startX;
    const deltaY = event.clientY - this.carouselDrag.startY;
    if (!this.carouselDrag.horizontal) {
      if (Math.abs(deltaX) < 8) {
        return;
      }
      this.carouselDrag.horizontal = Math.abs(deltaX) > Math.abs(deltaY);
      if (!this.carouselDrag.horizontal) {
        return;
      }
    }

    this.carouselDrag.deltaX = deltaX;
    const stage = event.currentTarget as HTMLElement;
    const image = stage.querySelector('img');
    if (image) {
      image.style.transition = 'none';
      const width = stage.offsetWidth;
      const resisted = Math.abs(deltaX) > width * 0.45
        ? Math.sign(deltaX) * (width * 0.45 + (Math.abs(deltaX) - width * 0.45) * 0.2)
        : deltaX;
      image.style.transform = `translateX(${resisted * 0.55}px) scale(0.98)`;
    }
  }

  onCarouselPointerUp(event: PointerEvent): void {
    if (!this.carouselDrag || this.carouselDrag.pointerId !== event.pointerId) {
      return;
    }
    const elapsed = Math.max(performance.now() - this.carouselDrag.startTime, 1);
    const velocity = this.carouselDrag.deltaX / elapsed * 1000;
    const threshold = 48;
    if (this.carouselDrag.horizontal &&
      (this.carouselDrag.deltaX < -threshold || (this.carouselDrag.deltaX < -24 && velocity < -700))) {
      this.finishCarouselDrag(true, event.currentTarget as HTMLElement);
    } else if (this.carouselDrag.horizontal &&
      (this.carouselDrag.deltaX > threshold || (this.carouselDrag.deltaX > 24 && velocity > 700))) {
      this.finishCarouselDrag(false, event.currentTarget as HTMLElement);
    } else {
      this.resetCarouselDrag(event.currentTarget as HTMLElement);
    }
  }

  onCarouselPointerCancel(event: PointerEvent): void {
    if (this.carouselDrag?.pointerId === event.pointerId) {
      this.resetCarouselDrag(event.currentTarget as HTMLElement);
    }
  }

  private finishCarouselDrag(next: boolean, stage: HTMLElement): void {
    const image = stage.querySelector('img');
    if (image) {
      image.style.transition = this.prefersReducedMotion
        ? 'transform 120ms ease-out'
        : 'transform 220ms cubic-bezier(0.32, 0.72, 0, 1)';
      image.style.transform = 'translateX(0) scale(1)';
    }
    this.carouselDrag = null;
    if (next) {
      this.showNextProduct();
    } else {
      this.showPreviousProduct();
    }
  }

  private resetCarouselDrag(stage: HTMLElement): void {
    const image = stage.querySelector('img');
    if (image) {
      image.style.transition = this.prefersReducedMotion
        ? 'transform 120ms ease-out'
        : 'transform 220ms cubic-bezier(0.32, 0.72, 0, 1)';
      image.style.transform = 'translateX(0) scale(1)';
    }
    this.carouselDrag = null;
  }

  showPreviousProduct(): void {
    this.carouselIndex = (
      this.carouselIndex - 1 + this.carouselProducts.length
    ) % this.carouselProducts.length;
    this.syncCarouselAutoplay();
  }

  showNextProduct(): void {
    this.carouselIndex = (this.carouselIndex + 1) % this.carouselProducts.length;
    this.syncCarouselAutoplay();
  }

  holdCarousel(held: boolean): void {
    if (this.isCarouselHeld === held) {
      return;
    }
    this.isCarouselHeld = held;
    this.syncCarouselAutoplay();
  }

  /** Each visit opens on a random product; the carousel continues from there. */
  private pickRandomStartProduct(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.carouselIndex = Math.floor(Math.random() * this.carouselProducts.length);
  }

  private setupMotionPreference(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (typeof window.matchMedia === 'function') {
      this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.prefersReducedMotion = this.reducedMotionQuery.matches;
      this.reducedMotionQuery.addEventListener('change', this.onReducedMotionChange);
    }

    this.syncCarouselAutoplay();
  }

  private syncCarouselAutoplay(): void {
    this.stopCarouselAutoplay();

    if (
      !isPlatformBrowser(this.platformId) ||
      this.prefersReducedMotion ||
      this.isCarouselHeld
    ) {
      return;
    }

    this.carouselTimer = window.setInterval(() => {
      this.carouselIndex = (this.carouselIndex + 1) % this.carouselProducts.length;
    }, this.carouselAutoplayIntervalMs);
  }

  private stopCarouselAutoplay(): void {
    if (this.carouselTimer === undefined) {
      return;
    }

    window.clearInterval(this.carouselTimer);
    this.carouselTimer = undefined;
  }

  private setupSeo(): void {
    this.seoService.setTitle('Gilú Shop - Maquillaje Original en Ecuador | Maybelline, e.l.f, NYX');
    
    this.seoService.clearMetaTags();
    
    this.seoService.updateMetaTags({
      title: 'Gilú Shop - Maquillaje Original en Ecuador | Maybelline, e.l.f, NYX',
      description: 'Tu tienda de maquillaje 100% original en Otavalo Ecuador. Encuentra las mejores marcas: Maybelline, E.l.f. Cosmetics, Loreal, NYX, Huda Beauty, Too Faced, Victoria Secret y más.',
      keywords: 'maquillaje, cosmetics, Ecuador, Otavalo, Maybelline, e.l.f, Loreal, NYX, Huda Beauty, tienda online, beauty shop',
      image: 'https://gilu-shop.com/assets/image/gilu-update.png',
      url: 'https://gilu-shop.com',
      type: 'website',
      locale: 'es_EC',
      siteName: 'Gilú Shop'
    });

    // Set Twitter card
    this.seoService.setTwitterCard({
      title: 'Gilú Shop - Maquillaje Original en Ecuador',
      description: 'Tu tienda de maquillaje 100% original en Otavalo Ecuador. Las mejores marcas internacionales.',
      image: 'https://gilu-shop.com/assets/image/gilu-update.png'
    });

    // Generate JSON-LD structured data
    
    // 1. Store schema
    this.seoService.setJsonLd(
      this.seoService.generateStoreSchema({
        name: 'Gilú Shop',
        description: 'Tu tienda de maquillaje 100% original en Otavalo Ecuador',
        image: 'https://gilu-shop.com/assets/image/gilu-update.png',
        url: 'https://gilu-shop.com',
        telephone: '+593-99-123-4567',
        email: 'contacto@gilu-shop.com',
        address: {
          streetAddress: 'Calle Principal',
          addressLocality: 'Otavalo',
          addressRegion: 'Imbabura',
          postalCode: '100401',
          addressCountry: 'EC'
        },
        openingHours: 'Mo-Fr 09:00-20:00, Sa 09:00-18:00',
        priceRange: '$',
        latitude: 0.2343,
        longitude: -78.2622
      })
    );

    // 2. Add WebSite schema with search action
    this.seoService.setJsonLd(
      this.seoService.generateWebSiteSchema()
    );

    // 3. Add Organization schema
    this.seoService.setJsonLd(
      this.seoService.generateOrganizationSchema()
    );
  }
}
