import { ApplicationRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { InformationComponent } from './information.component';
import { AutomaticScrollService } from '../../shared/services/automatic-scroll.service';
import { LanguagePromptService } from '../../shared/services/language-prompt.service';

describe('InformationComponent', () => {
  let fixture: ComponentFixture<InformationComponent>;
  let component: InformationComponent;
  let params: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    params = new BehaviorSubject(convertToParamMap({ section: 'courthouse' }));
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    router.navigate.and.resolveTo(true);
    await TestBed.configureTestingModule({
      imports: [InformationComponent],
      providers: [
        { provide: ActivatedRoute, useValue: { queryParamMap: params.asObservable() } },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(InformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('opens one court detail panel at a time and lets it close', () => {
    const buttons: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('.court-title'));
    buttons[0].click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.court-drawer:not([hidden])').length).toBe(1);
    buttons[2].click();
    fixture.detectChanges();
    expect(buttons[0].getAttribute('aria-expanded')).toBe('false');
    expect(buttons[2].getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelector('.court-drawer:not([hidden])').textContent).toContain('County Court #2');
    buttons[2].click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.court-drawer:not([hidden])').length).toBe(0);
  });

  it('supports direct jail links and displays only the published weekend time slot', () => {
    params.next(convertToParamMap({ section: 'jail' }));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('#jail-view')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('#courthouse-view')).toBeFalsy();
    const day: HTMLSelectElement = fixture.nativeElement.querySelector('select');
    day.value = '5';
    day.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.slot').length).toBe(1);
    expect(fixture.nativeElement.querySelector('.slot').textContent).toContain('8:00 AM – 2:00 PM');
    expect(fixture.nativeElement.querySelector('.slot').textContent).toContain('Delta Section');
    day.value = '6';
    day.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.slot').length).toBe(1);
    expect(fixture.nativeElement.querySelector('.slot').textContent).toContain('3:00 PM – 9:00 PM');
  });

  it('retains staff extensions when generating call links', () => {
    expect(component.phoneLink('956-292-7036 Ext. 6662')).toBe('tel:+19562927036;ext=6662');
    expect(component.phoneLink('Ext. 6653', '956-292-7042')).toBe('tel:+19562927042;ext=6653');
  });

  it('updates the shareable section when choosing jail information', () => {
    fixture.nativeElement.querySelectorAll('.choice')[1].click();
    fixture.detectChanges();
    expect(component.section).toBe('jail');
    expect(component.contentVisible).toBeTrue();
    expect(router.navigate).toHaveBeenCalledWith([], jasmine.objectContaining({ queryParams: { section: 'jail' } }));
  });

  it('dismisses the first-visit language prompt when a section is chosen', () => {
    const prompt = TestBed.inject(LanguagePromptService);
    const dismissSpy = spyOn(prompt, 'dismiss').and.callThrough();
    prompt.show();
    expect(prompt.isDismissed()).toBeFalse();

    fixture.nativeElement.querySelectorAll('.choice')[1].click();
    fixture.detectChanges();

    expect(dismissSpy).toHaveBeenCalled();
    expect(prompt.isDismissed()).toBeTrue();
  });

  it('scrolls to the matching card on mobile when a selector is chosen', async () => {
    const scroll = TestBed.inject(AutomaticScrollService);
    const scrollSpy = spyOn(scroll, 'scrollTo').and.callFake(() => Promise.resolve());
    spyOn(window, 'matchMedia').and.callFake((query: string) => ({
      matches: query.includes('740px'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false
    } as MediaQueryList));
    const flushRender = () => new Promise(resolve => setTimeout(resolve, 50));

    // Attach the fixture view like a real app so afterNextRender runs after the
    // section panel is rendered, matching production timing.
    TestBed.inject(ApplicationRef).attachView(fixture.componentRef.hostView);

    const buttons: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('.choice'));
    buttons[1].click();
    // On mobile the slide-in waits for the scroll to finish.
    expect(component.scrollRevealPending).toBeTrue();
    expect(component.sectionEnter).toBeNull();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.section-panel--awaiting-scroll')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.section-panel--from-right')).toBeFalsy();

    await flushRender();
    fixture.detectChanges();
    expect(scrollSpy).toHaveBeenCalled();
    expect((scrollSpy.calls.mostRecent().args[0] as HTMLElement).id).toBe('visits-section');
    expect(component.scrollRevealPending).toBeFalse();
    expect(component.sectionEnter).toBe('right');
    expect(fixture.nativeElement.querySelector('.section-panel--from-right')).toBeTruthy();

    buttons[0].click();
    await flushRender();
    fixture.detectChanges();
    expect((scrollSpy.calls.mostRecent().args[0] as HTMLElement).id).toBe('directory-section');
    expect(component.sectionEnter).toBe('left');
  });
});
