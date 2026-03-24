import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../directives/reveal.directive';

export interface Cert {
  icon: string;
  nameKey: string;
  issuer: string;
  status: 'done' | 'wip';
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss',
})
export class CertificationsComponent {
  i18n = inject(I18nService);

  certs: Cert[] = [
    { icon: '☁️',  nameKey: 'c1', issuer: 'Amazon Web Services', status: 'wip'  },
    { icon: '🔐',  nameKey: 'c2', issuer: 'Cisco',               status: 'done' },
    { icon: '📜',  nameKey: 'c3', issuer: 'Microsoft',           status: 'done' },
    { icon: '💼',  nameKey: 'c4', issuer: 'J.P. Morgan & Microsoft', status: 'done' },
  ];

  languages = [
    { nameKey: 'ln1', levelKey: 'll1', filled: 5 },
    { name: 'English', levelKey: 'll2', filled: 4 },
    { name: 'Deutsch', levelKey: 'll3', filled: 2 },
  ];

  range(n: number): number[] { return Array.from({ length: n }, (_, i) => i); }
}
