import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private _dark = signal<boolean>(localStorage.getItem('theme') !== 'light');

  dark = this._dark.asReadonly();

  toggle(): void {
    this._dark.update(v => !v);
    localStorage.setItem('theme', this._dark() ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', this._dark() ? 'dark' : 'light');
  }

  apply(): void {
    document.documentElement.setAttribute('data-theme', this._dark() ? 'dark' : 'light');
  }
}
