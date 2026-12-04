import {
  AfterViewInit, ChangeDetectorRef, Component, ElementRef, Inject, NgZone, OnDestroy, OnInit,
  PLATFORM_ID, QueryList, ViewChild, ViewChildren
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { LEGAL_DOCS, LEGAL_OWNER, LegalDoc, LegalDocKey } from './legal-content';

@Component({
  selector: 'app-legal',
  templateUrl: './legal.component.html',
  styleUrls: ['./legal.component.scss']
})
export class LegalComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('progressBar') progressBar?: ElementRef<HTMLElement>;
  @ViewChild('article') article?: ElementRef<HTMLElement>;
  @ViewChildren('sectionEl') sectionEls?: QueryList<ElementRef<HTMLElement>>;

  doc!: LegalDoc;
  readonly owner = LEGAL_OWNER;
  readonly docs = [LEGAL_DOCS.privacy, LEGAL_DOCS.terms];

  activeId = '';
  /** Set when arriving from the other document, so the switch pill slides over */
  switchedFrom: LegalDocKey | null = null;

  private observer?: IntersectionObserver;
  private onScroll?: () => void;
  private frame = 0;

  constructor(
    private route: ActivatedRoute,
    private seoService: SeoService,
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    const key = (this.route.snapshot.data['legalDoc'] as LegalDocKey) || 'privacy';
    this.doc = LEGAL_DOCS[key] || LEGAL_DOCS.privacy;
    this.activeId = this.doc.sections[0]?.id || '';

    if (this.isBrowser) {
      const from = history.state?.legalFrom as LegalDocKey | undefined;
      this.switchedFrom = from && from !== key ? from : null;
    }

    this.seoService.updateMetaTags({
      title: this.doc.seo.title,
      description: this.doc.seo.description,
      url: `${this.owner.site}${this.doc.path}`,
      type: 'website',
      siteName: 'Gilú Shop'
    });
    this.seoService.setCanonicalUrl(`${this.owner.site}${this.doc.path}`);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }
    this.watchSections();
    this.watchProgress();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.onScroll) {
      window.removeEventListener('scroll', this.onScroll);
      window.removeEventListener('resize', this.onScroll);
    }
    cancelAnimationFrame(this.frame);
  }

  get otherDoc(): LegalDoc {
    return this.doc.key === 'privacy' ? LEGAL_DOCS.terms : LEGAL_DOCS.privacy;
  }

  get activeIndex(): number {
    return Math.max(0, this.doc.sections.findIndex(s => s.id === this.activeId));
  }

  sectionNumber(index: number): string {
    return String(index + 1).padStart(2, '0');
  }

  scrollTo(id: string, event?: Event): void {
    event?.preventDefault();
    if (!this.isBrowser) {
      return;
    }
    const target = document.getElementById(id);
    if (!target) {
      return;
    }
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    this.activeId = id;
    // Close the mobile index after choosing a section
    const details = (event?.target as HTMLElement | null)?.closest('details');
    details?.removeAttribute('open');
  }

  trackById(_index: number, item: { id: string }): string {
    return item.id;
  }

  // Highlights the section being read in the index
  private watchSections(): void {
    if (!('IntersectionObserver' in window) || !this.sectionEls) {
      return;
    }
    this.observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        const id = (visible[0].target as HTMLElement).id;
        if (id !== this.activeId) {
          this.zone.run(() => {
            this.activeId = id;
            this.cdr.markForCheck();
          });
        }
      }
    }, { rootMargin: '-25% 0px -65% 0px' });

    this.sectionEls.forEach(el => this.observer?.observe(el.nativeElement));
  }

  // Thin reading-progress bar: transform only, outside change detection
  private watchProgress(): void {
    this.zone.runOutsideAngular(() => {
      const update = () => {
        this.frame = 0;
        const bar = this.progressBar?.nativeElement;
        const article = this.article?.nativeElement;
        if (!bar || !article) {
          return;
        }
        const rect = article.getBoundingClientRect();
        const total = rect.height - window.innerHeight * 0.6;
        const read = Math.min(Math.max(-rect.top + window.innerHeight * 0.3, 0), Math.max(total, 1));
        bar.style.transform = `scaleX(${(read / Math.max(total, 1)).toFixed(4)})`;

        // Short closing sections never reach the observer band: at the
        // bottom of the page, the last one is the one being read
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        const lastId = this.doc.sections[this.doc.sections.length - 1]?.id;
        if (atBottom && lastId && this.activeId !== lastId) {
          this.zone.run(() => {
            this.activeId = lastId;
            this.cdr.markForCheck();
          });
        }
      };
      this.onScroll = () => {
        if (!this.frame) {
          this.frame = requestAnimationFrame(update);
        }
      };
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
      update();
    });
  }

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }
}
