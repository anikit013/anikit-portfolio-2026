import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../directives/reveal.directive';
import { TiltDirective } from '../../directives/tilt.directive';

export interface ImpactBadge {
  label: string;
  style: 'blue' | 'gold' | 'green';
}

export interface ExperienceItem {
  year: string;
  dateRange: string;
  company: string;
  roleKey: string;
  durKey: string;
  type: string;
  badges: ImpactBadge[];
  bulletKeys: string[];
  tags: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, RevealDirective, TiltDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  i18n = inject(I18nService);

  items: ExperienceItem[] = [
    {
      year: '2023',
      dateRange: 'Aug 2023 — Jul 2025',
      company: 'Pelatro Solutions · Bengaluru, India',
      roleKey: 'e1.role',
      durKey: 'e1.dur',
      type: 'Full-time · Telecom',
      badges: [
        { label: '↓ 80% API latency', style: 'green' },
        { label: '5M+ subscribers',   style: 'gold'  },
        { label: '↓ 30% failures',    style: 'blue'  },
        { label: '↓ 25% release cycle', style: 'blue' },
      ],
      bulletKeys: ['e1.b1','e1.b2','e1.b3','e1.b4','e1.b5','e1.b6'],
      tags: ['Java 11','Spring Boot','PostgreSQL','Redis','Docker','Jenkins','OAuth2','Angular 12','AWS'],
    },
    {
      year: '2022',
      dateRange: 'Aug 2022 — Jul 2023',
      company: 'Pelatro Solutions · Bengaluru, India',
      roleKey: 'e2.role',
      durKey: 'e2.dur',
      type: 'Full-time · Telecom',
      badges: [
        { label: '↓ 40% SQL exec time',         style: 'gold'  },
        { label: 'Independent features in 3mo', style: 'green' },
      ],
      bulletKeys: ['e2.b1','e2.b2','e2.b3'],
      tags: ['Spring Boot','Docker','JUnit 5','SQL','Microservices'],
    },
    {
      year: '2021',
      dateRange: 'Oct 2021 — Jul 2022',
      company: 'UNISYS Global Services · Bengaluru, India',
      roleKey: 'e3.role',
      durKey: 'e3.dur',
      type: 'Full-time · Logistics',
      badges: [
        { label: '↓ 25% incident resolution', style: 'blue' },
        { label: 'High-volume financial systems', style: 'gold' },
      ],
      bulletKeys: ['e3.b1','e3.b2','e3.b3'],
      tags: ['Java','Spring Boot','SQL','Jenkins','REST APIs'],
    },
    {
      year: '2021',
      dateRange: 'Apr 2021 — Sep 2021',
      company: 'QSpiders Software Testing Institute · Bengaluru, India',
      roleKey: 'e4.role',
      durKey: 'e4.dur',
      type: 'Internship',
      badges: [],
      bulletKeys: ['e4.b1'],
      tags: ['Java','JavaScript','SQL','HTML/CSS'],
    },
  ];
}
