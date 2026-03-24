import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  i18n = inject(I18nService);

  year = new Date().getFullYear();

  socials = [
    { icon: '💼', href: 'https://linkedin.com/in/anikit013',       title: 'LinkedIn'   },
    { icon: '🐙', href: 'https://github.com/anikit013',             title: 'GitHub'     },
    { icon: '✉️', href: 'mailto:anikit781@gmail.com',               title: 'Email'      },
    { icon: '📸', href: 'https://instagram.com/aniikiit',           title: 'Instagram'  },
  ];
}
