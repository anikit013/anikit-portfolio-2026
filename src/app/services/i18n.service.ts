import { Injectable, signal, computed } from '@angular/core';
import { Lang, TRANSLATIONS, Translations } from '../models/i18n.model';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private _lang = signal<Lang>((localStorage.getItem('lang') as Lang) || 'en');

  lang = this._lang.asReadonly();

  translations = computed<Translations>(() => TRANSLATIONS[this._lang()]);

  t(key: string): string {
    return this.translations()[key] ?? key;
  }

  setLang(lang: Lang): void {
    this._lang.set(lang);
    localStorage.setItem('lang', lang);
  }
}
