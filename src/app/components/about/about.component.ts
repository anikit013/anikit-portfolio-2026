import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../directives/reveal.directive';
import { TiltDirective } from '../../directives/tilt.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RevealDirective, TiltDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  i18n = inject(I18nService);

  cards = [
    { icon: '⚙️', titleKey: 'ac1.t', textKey: 'ac1.d' },
    { icon: '🗄️', titleKey: 'ac2.t', textKey: 'ac2.d' },
    { icon: '☁️', titleKey: 'ac3.t', textKey: 'ac3.d' },
    { icon: '🤖', titleKey: 'ac4.t', textKey: 'ac4.d' },
  ];
}
