import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../directives/reveal.directive';
import { TiltDirective } from '../../directives/tilt.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, RevealDirective, TiltDirective],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
})
export class EducationComponent {
  i18n = inject(I18nService);

  items = [
    {
      period: 'Oct 2025 — Oct 2027',
      currentKey: 'edu.current',
      degreeKey: 'edu1.deg',
      institution: 'Hochschule Schmalkalden',
      location: '🇩🇪 Schmalkalden, Germany',
      gpa: null,
      icon: '🎓',
    },
    {
      period: 'Sep 2017 — Jun 2021',
      currentKey: null,
      degreeKey: 'edu2.deg',
      institution: 'KNS Institute of Technology, VTU',
      location: '🇮🇳 Bengaluru, India',
      gpa: 'GPA 7.82 / 10',
      icon: '🏛️',
    },
    {
      period: '2014 — 2016',
      currentKey: null,
      degreeKey: 'edu3.deg',
      institution: 'Hetauda School of Management & Social Science',
      location: '🇳🇵 Hetauda, Nepal',
      gpa: null,
      icon: '📚',
    },
  ];
}
