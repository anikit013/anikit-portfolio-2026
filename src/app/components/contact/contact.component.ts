import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../directives/reveal.directive';
import { ToastService } from '../../services/toast.service';

export interface ContactLink {
  icon: string;
  label: string;
  valueKey: string;
  value: string;
  href: string;
  copyable?: boolean;
  external?: boolean;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  i18n = inject(I18nService);
  toast = inject(ToastService);

  links: ContactLink[] = [
    {
      icon: '✉️', label: 'Email',
      valueKey: 'con.email', value: 'anikit781@gmail.com',
      href: 'mailto:anikit781@gmail.com', copyable: true,
    },
    {
      icon: '💼', label: 'LinkedIn',
      valueKey: '', value: 'linkedin.com/in/anikit013',
      href: 'https://linkedin.com/in/anikit013', external: true,
    },
    {
      icon: '🐙', label: 'GitHub',
      valueKey: '', value: 'github.com/anikit013',
      href: 'https://github.com/anikit013', external: true,
    },
    {
      icon: '📸', label: 'Instagram',
      valueKey: '', value: '@aniikiit',
      href: 'https://instagram.com/aniikiit', external: true,
    },
    {
      icon: '📞', label: 'Phone',
      valueKey: 'con.phone', value: '(+49) 155 6576 2881',
      href: 'tel:+4915565762881',
    },
  ];

  copy(text: string, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    navigator.clipboard.writeText(text).then(() => this.toast.show('✓ Copied to clipboard'));
  }
}
