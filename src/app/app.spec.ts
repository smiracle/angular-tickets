import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the board header and sample tickets across columns', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      "Steven's Tickets",
    );
    expect(compiled.textContent).toContain('Design onboarding flow');
    expect(compiled.textContent).toContain('Build drag-and-drop columns');
    expect(compiled.textContent).toContain('Persist board to localStorage');
  });

  it('adds a ticket from the form', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const addButtons = Array.from(
      compiled.querySelectorAll('button'),
    ).filter((button) => button.textContent?.trim() === 'Add Ticket');
    addButtons[0].click();
    fixture.detectChanges();
    await fixture.whenStable();

    const dialog = compiled.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog).toBeTruthy();

    const title = dialog.querySelector('#ticket-title') as HTMLInputElement;
    const description = dialog.querySelector(
      '#ticket-description',
    ) as HTMLTextAreaElement;
    title.value = 'Interview prep';
    title.dispatchEvent(new Event('input'));
    description.value = 'Review notes';
    description.dispatchEvent(new Event('input'));

    const submit = Array.from(dialog.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'Add Ticket',
    ) as HTMLButtonElement;
    submit.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.textContent).toContain('Interview prep');
    expect(compiled.textContent).toContain('Review notes');
  });

  it('moves a ticket right into In Progress', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const firstCard = compiled.querySelector(
      '[aria-label="Ticket: Design onboarding flow"]',
    ) as HTMLElement;
    const moveRight = firstCard.querySelector(
      'button[aria-label="Move right"]',
    ) as HTMLButtonElement;
    moveRight.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const inProgress = compiled.querySelector(
      '[aria-label="In Progress column"]',
    );
    expect(inProgress?.textContent).toContain('Design onboarding flow');
  });

  it('deletes a ticket after confirmation and supports undo', async () => {
    window.confirm = () => true;
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const firstCard = compiled.querySelector(
      '[aria-label="Ticket: Design onboarding flow"]',
    ) as HTMLElement;
    const deleteButton = firstCard.querySelector(
      'button[aria-label="Delete ticket"]',
    ) as HTMLButtonElement;
    deleteButton.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(
      compiled.querySelector('[aria-label="Ticket: Design onboarding flow"]'),
    ).toBeNull();
    expect(compiled.textContent).toContain('Deleted "Design onboarding flow"');

    const undo = Array.from(compiled.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'Undo',
    ) as HTMLButtonElement;
    undo.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(
      compiled.querySelector('[aria-label="Ticket: Design onboarding flow"]'),
    ).toBeTruthy();
  });
});
