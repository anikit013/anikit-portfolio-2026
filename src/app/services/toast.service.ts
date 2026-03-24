import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {
  visible = signal(false);
  message = signal('✓ Copied to clipboard');

  show(msg?: string): void {
    if (msg) this.message.set(msg);
    this.visible.set(true);
    setTimeout(() => this.visible.set(false), 2200);
  }
}
