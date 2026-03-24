import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../directives/reveal.directive';

export interface GalleryItem {
  icon: string;
  labelKey: string;
  captionKey: string;
  imgSrc?: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  i18n = inject(I18nService);

  items: GalleryItem[] = [
    { icon: '🏢', labelKey: 'gph1', captionKey: 'gcap1' },
    { icon: '🎓', labelKey: 'gph2', captionKey: 'gcap2' },
    { icon: '🏆', labelKey: 'gph3', captionKey: 'gcap3' },
    { icon: '🇩🇪', labelKey: 'gph4', captionKey: 'gcap4' },
    { icon: '💻', labelKey: 'gph5', captionKey: 'gcap5' },
  ];
}
