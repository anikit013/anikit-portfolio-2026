import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../directives/reveal.directive';

export interface SkillGroup {
  icon: string;
  nameKey: string;
  chips: { label: string; featured: boolean }[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  i18n = inject(I18nService);

  groups: SkillGroup[] = [
    {
      icon: '⚡', nameKey: 'sk.lang',
      chips: [
        { label: 'Java', featured: true },
        { label: 'TypeScript', featured: true },
        { label: 'JavaScript (ES6+)', featured: true },
        { label: 'SQL', featured: true },
        { label: 'Python', featured: false },
      ],
    },
    {
      icon: '🔧', nameKey: 'sk.be',
      chips: [
        { label: 'Spring Boot', featured: true },
        { label: 'Node.js', featured: true },
        { label: 'REST APIs', featured: true },
        { label: 'Microservices', featured: true },
        { label: 'OAuth2', featured: false },
        { label: 'JWT', featured: false },
        { label: 'JUnit 5', featured: false },
      ],
    },
    {
      icon: '🎨', nameKey: 'sk.fe',
      chips: [
        { label: 'Angular 12', featured: true },
        { label: 'React', featured: false },
        { label: 'HTML5', featured: false },
        { label: 'CSS3', featured: false },
        { label: 'HighCharts.js', featured: false },
      ],
    },
    {
      icon: '🗄️', nameKey: 'sk.db',
      chips: [
        { label: 'PostgreSQL', featured: true },
        { label: 'Oracle', featured: false },
        { label: 'Query Optimisation', featured: true },
        { label: 'Indexing', featured: false },
        { label: 'Stored Procedures', featured: false },
      ],
    },
    {
      icon: '☁️', nameKey: 'sk.cloud',
      chips: [
        { label: 'Docker', featured: true },
        { label: 'Jenkins', featured: true },
        { label: 'GitHub Actions', featured: true },
        { label: 'CI/CD', featured: true },
        { label: 'AWS EC2', featured: false },
        { label: 'AWS S3', featured: false },
        { label: 'AWS Lambda', featured: false },
      ],
    },
    {
      icon: '🏗️', nameKey: 'sk.arch',
      chips: [
        { label: 'Distributed Systems', featured: true },
        { label: 'Scalability', featured: true },
        { label: 'Redis Caching', featured: true },
        { label: 'Fault Tolerance', featured: false },
        { label: 'Agile/Scrum', featured: false },
        { label: 'Clean Code', featured: false },
      ],
    },
    {
      icon: '🛠️', nameKey: 'sk.tools',
      chips: [
        { label: 'Git', featured: false },
        { label: 'Linux', featured: false },
        { label: 'IntelliJ IDEA', featured: false },
        { label: 'VS Code', featured: false },
        { label: 'Postman', featured: false },
        { label: 'Eclipse', featured: false },
      ],
    },
  ];
}
