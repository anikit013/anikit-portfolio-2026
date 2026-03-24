import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast" [class.show]="toast.visible()">{{ toast.message() }}</div>
  `,
  styles: [`
    .toast {
      position: fixed; bottom: 2rem; left: 50%;
      transform: translateX(-50%) translateY(80px);
      background: var(--bg3); border: 1px solid var(--border3);
      color: var(--text); padding: .7rem 1.4rem; border-radius: 10px;
      font-size: .82rem; z-index: 300; pointer-events: none;
      transition: transform .35s cubic-bezier(0.34,1.56,0.64,1);
      box-shadow: 0 8px 32px rgba(0,0,0,.4);
    }
    .toast.show { transform: translateX(-50%) translateY(0); }
  `],
})
export class ToastComponent {
  toast = inject(ToastService);
}
