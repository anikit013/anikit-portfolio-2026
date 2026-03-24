import { Component, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { ThemeService } from '../../services/theme.service';
import { Lang } from '../../models/i18n.model';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
})
export class NavComponent {
  i18n = inject(I18nService);
  theme = inject(ThemeService);

  mobileOpen = signal(false);
  activeSection = signal('hero');

  langs: { code: Lang; label: string; flag: string }[] = [
    { code: 'en', label: 'EN', flag: '🇬🇧' },
    { code: 'de', label: 'DE', flag: '🇩🇪' },
    { code: 'ne', label: 'NE', flag: '🇳🇵' },
  ];

  navItems = [
    { href: '#about',      key: 'nav.about' },
    { href: '#experience', key: 'nav.experience' },
    { href: '#education',  key: 'nav.education' },
    { href: '#skills',     key: 'nav.skills' },
    { href: '#projects',   key: 'nav.projects' },
    { href: '#contact',    key: 'nav.contact' },
  ];

  setLang(lang: Lang): void { this.i18n.setLang(lang); }
  toggleTheme(): void { this.theme.toggle(); }
  toggleMobile(): void { this.mobileOpen.update(v => !v); }
  closeMobile(): void { this.mobileOpen.set(false); }

  @HostListener('window:scroll')
  onScroll(): void {
    const sections = ['hero','about','featured','experience','education','skills','projects','gallery','certifications','contact'];
    for (const id of [...sections].reverse()) {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 120) {
        this.activeSection.set(id);
        break;
      }
    }
  }

  scrollTo(href: string): void {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    this.closeMobile();
  }
}
