import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

/**
 * Single source of truth for the first-visit language prompt.
 * The header renders it; any component can dismiss it (e.g. after the user
 * chooses something that implies their preferred language). Once dismissed
 * it never comes back during the same app session.
 */
@Injectable({ providedIn: 'root' })
export class LanguagePromptService {
  private readonly visibleSubject = new BehaviorSubject<boolean>(false);
  private dismissed = false;

  readonly visible$: Observable<boolean> = this.visibleSubject.asObservable();

  show(): void {
    if (this.dismissed) return;
    this.visibleSubject.next(true);
  }

  isDismissed(): boolean {
    return this.dismissed;
  }

  dismiss(): void {
    this.dismissed = true;
    this.visibleSubject.next(false);
  }
}
