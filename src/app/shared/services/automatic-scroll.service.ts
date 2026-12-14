import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AutomaticScrollService {
  private readonly document = inject(DOCUMENT);
  private release: (() => void) | null = null;
  active = false;

  scrollTo(element: HTMLElement, options: ScrollIntoViewOptions): Promise<void> {
    this.stop();
    const view = this.document.defaultView;
    if (!view) return Promise.resolve();

    // Instant jumps need no animation work.
    if (options.behavior !== 'smooth') {
      element.scrollIntoView(options);
      return Promise.resolve();
    }

    return new Promise<void>(resolve => {
      this.active = true;
      const inputEvents = ['touchstart', 'pointerdown', 'wheel', 'keydown'];
      let frame = 0;
      let settled = false;

      const startY = view.scrollY;
      const root = this.document.documentElement;
      const margin = parseFloat(view.getComputedStyle(element).scrollMarginTop) || 0;
      const maxY = Math.max(0, root.scrollHeight - view.innerHeight);
      const targetY = Math.min(maxY, Math.max(0, element.getBoundingClientRect().top + startY - margin));
      const distance = targetY - startY;
      // Keep the scroll short and consistent regardless of how far down the target is.
      const duration = Math.min(360, Math.max(200, Math.abs(distance) * 0.35));

      const finish = () => {
        if (settled) return;
        settled = true;
        if (frame) view.cancelAnimationFrame(frame);
        inputEvents.forEach(event => view.removeEventListener(event, finish));
        this.active = false;
        if (this.release === finish) this.release = null;
        resolve();
      };

      this.release = finish;
      // Any direct interaction hands control back to the user immediately.
      inputEvents.forEach(event => view.addEventListener(event, finish, { passive: true }));

      if (Math.abs(distance) < 1) {
        finish();
        return;
      }

      const startTime = view.performance?.now() ?? Date.now();
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
      const step = (now: number) => {
        if (settled) return;
        const progress = Math.min(1, Math.max(0, (now - startTime) / duration));
        view.scrollTo(0, startY + distance * easeOutCubic(progress));
        if (progress < 1) {
          frame = view.requestAnimationFrame(step);
        } else {
          finish();
        }
      };
      frame = view.requestAnimationFrame(step);
    });
  }

  stop(): void {
    this.release?.();
  }
}
