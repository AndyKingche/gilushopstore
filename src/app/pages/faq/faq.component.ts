import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';

interface FaqItem {
  id: 'payment' | 'plans' | 'boxes' | 'specific' | 'combo';
  /** Question text; the highlighted part goes in `highlight`. */
  before: string;
  highlight: string;
  after: string;
}

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent implements OnInit {
  activeIndex: number | null = null;

  readonly faqs: FaqItem[] = [
    { id: 'payment', before: '¿Cuáles son las ', highlight: 'formas de pago y envíos', after: '?' },
    { id: 'plans', before: '¿Qué son los ', highlight: 'planes acumulativos', after: '?' },
    // { id: 'boxes', before: '¿Qué son las ', highlight: 'cajitas emprendedoras', after: '?' },
    { id: 'specific', before: '¿Puedo hacer un ', highlight: 'pedido específico', after: ' de un producto?' },
    { id: 'combo', before: '¿Puedo ', highlight: 'armar mi propio combo', after: '?' },
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit(): void {
    this.seoService.updateMetaTags({
      title: 'Preguntas Frecuentes | Gilú Shop',
      description: 'Respuestas a las preguntas más frecuentes sobre envíos, pagos, productos originales, devoluciones y más en Gilú Shop.',
      keywords: 'FAQ, preguntas frecuentes, envíos Ecuador, pagos Gilú Shop,devoluciones, contacto Gilú Shop',
      image: 'https://gilu-shop.com/assets/image/gilu-update.png',
      url: 'https://gilu-shop.com/faq',
      type: 'website',
      siteName: 'Gilú Shop'
    });
  }

  toggleCollapse(index: number): void {
    this.activeIndex = this.activeIndex === index ? null : index;
  }

  isActive(index: number): boolean {
    return this.activeIndex === index;
  }
}