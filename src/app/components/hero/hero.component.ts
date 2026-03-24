import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  i18n = inject(I18nService);

  metrics = [
    { num: '3.5+', key: 'm.yrs' },
    { num: '↓80%', key: 'm.lat' },
    { num: '5M+',  key: 'm.sub' },
    { num: '40%',  key: 'm.sql' },
  ];

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
