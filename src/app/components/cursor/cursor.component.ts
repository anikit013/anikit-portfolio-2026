import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cursor',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cursor-dot" [style.left.px]="dotX" [style.top.px]="dotY"></div>
    <div class="cursor-ring" [class.hover]="hovered" [style.left.px]="ringX" [style.top.px]="ringY"></div>
  `,
  styles: [`
    .cursor-dot {
      position: fixed; width: 6px; height: 6px;
      background: var(--gold); border-radius: 50%;
      pointer-events: none; z-index: 9999;
      transform: translate(-50%, -50%);
      transition: background .3s;
    }
    .cursor-ring {
      position: fixed; width: 36px; height: 36px;
      border: 1px solid rgba(200,168,75,.5); border-radius: 50%;
      pointer-events: none; z-index: 9998;
      transform: translate(-50%, -50%);
      transition: width .3s, height .3s, border-color .3s;
    }
    .cursor-ring.hover { width: 52px; height: 52px; border-color: rgba(200,168,75,.9); }
    @media (hover: none) { .cursor-dot, .cursor-ring { display: none; } }
  `],
})
export class CursorComponent implements OnInit, OnDestroy {
  dotX = 0; dotY = 0;
  ringX = 0; ringY = 0;
  hovered = false;
  private mx = 0; private my = 0;
  private rafId = 0;

  ngOnInit(): void {
    this.animate();
  }

  @HostListener('document:mousemove', ['$event'])
  onMove(e: MouseEvent): void {
    this.mx = e.clientX;
    this.my = e.clientY;
    this.dotX = e.clientX;
    this.dotY = e.clientY;
    const t = e.target as HTMLElement;
    this.hovered = !!t.closest('a, button, .tl-card, .proj-card, .edu-card, .sg, .lc, .cl, .cert-card, .a-card');
  }

  private animate(): void {
    this.ringX += (this.mx - this.ringX) * 0.14;
    this.ringY += (this.my - this.ringY) * 0.14;
    this.rafId = requestAnimationFrame(() => this.animate());
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.rafId);
  }
}
