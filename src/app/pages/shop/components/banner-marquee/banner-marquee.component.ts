import { Component } from '@angular/core';

@Component({
  selector: 'app-banner-marquee',
  templateUrl: './banner-marquee.component.html',
  styleUrls: ['./banner-marquee.component.scss']
})
export class BannerMarqueeComponent {
  readonly marqueeCopies = [0, 1];
  readonly marqueeItems = [
    'Bases',
    'Labiales',
    'Gloss',
    'Primers',
    'Rímel',
    'Skin care',
    'Maybelline',
    'e.l.f.',
    "L'Oréal",
    'NYX',
    'Milani',
    'Beauty Creations',
    'Got 2b',
    'Medicube',
    'Skin 1004',
    'Mixsoon',
    'Purito',
    'Anua',
    'The Ordinary',
    'Too Faced',
    'Rare Beauty',
    "Victoria's Secret",
    'Huda Beauty',
    'Rhode',
    'Benefit',
    'Fenty Beauty',
    'Patrick Ta'
  ];

  isPaused = false;

  pauseMarquee(): void {
    this.isPaused = true;
  }

  resumeMarquee(): void {
    this.isPaused = false;
  }
}