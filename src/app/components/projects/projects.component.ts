import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../directives/reveal.directive';

export interface Project {
  num: string;
  typeKey: string;
  titleKey: string;
  descKey: string;
  chips: string[];
  link?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  i18n = inject(I18nService);

  projects: Project[] = [
    {
      num: '01',
      typeKey: 'p1.type',
      titleKey: 'p1.title',
      descKey: 'p1.desc',
      chips: ['Spring Boot', 'Docker', 'Jenkins', 'AWS'],
    },
    {
      num: '02',
      typeKey: 'p2.type',
      titleKey: 'p2.title',
      descKey: 'p2.desc',
      chips: ['OAuth2', 'JWT', 'Spring Security', 'RBAC'],
    },
    {
      num: '03',
      typeKey: 'p3.type',
      titleKey: 'p3.title',
      descKey: 'p3.desc',
      chips: ['Python', 'Machine Learning', 'Sensor Data'],
      link: 'https://github.com/anikit013/Air-Quality-Index-Machine-Learning',
    },
  ];

  onCardMouseMove(event: MouseEvent, card: HTMLElement): void {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((event.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    card.style.setProperty('--my', ((event.clientY - r.top)  / r.height * 100).toFixed(1) + '%');
  }
}
