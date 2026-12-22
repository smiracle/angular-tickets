import {
  afterNextRender,
  Component,
  ElementRef,
  input,
  OnDestroy,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  COLUMNS,
  createTicket,
  PRIORITIES,
  Ticket,
  TicketPriority,
  TicketStatus,
} from '../ticket';

@Component({
  selector: 'app-ticket-form',
  imports: [FormsModule],
  templateUrl: './ticket-form.html',
})
export class TicketForm implements OnDestroy {
  readonly columns = COLUMNS;
  readonly priorities = PRIORITIES;

  readonly mode = input.required<'add' | 'edit'>();
  readonly initialTicket = input<Ticket | undefined>(undefined);

  readonly save = output<Ticket>();
  readonly close = output<void>();

  readonly name = signal('');
  readonly description = signal('');
  readonly status = signal<TicketStatus>('Todo');
  readonly priority = signal<TicketPriority>('Medium');
  readonly error = signal('');

  private readonly titleInput =
    viewChild<ElementRef<HTMLInputElement>>('titleInput');
  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      this.close.emit();
    }
  };

  constructor() {
    afterNextRender(() => {
      const initial = this.initialTicket();
      this.name.set(initial?.name ?? '');
      this.description.set(initial?.description ?? '');
      this.status.set(initial?.status ?? 'Todo');
      this.priority.set(initial?.priority ?? 'Medium');
      this.titleInput()?.nativeElement.focus();
    });

    window.addEventListener('keydown', this.onKeyDown);
  }

  ngOnDestroy(): void {
    window.removeEventListener('keydown', this.onKeyDown);
  }

  onNameChange(value: string): void {
    this.name.set(value);
    if (this.error()) {
      this.error.set('');
    }
  }

  onStatusChange(value: string): void {
    this.status.set(value as TicketStatus);
  }

  onPriorityChange(value: string): void {
    this.priority.set(value as TicketPriority);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    const title = this.name().trim();
    if (!title) {
      this.error.set('Title is required.');
      this.titleInput()?.nativeElement.focus();
      return;
    }

    const initial = this.initialTicket();
    if (this.mode() === 'edit' && initial) {
      this.save.emit({
        ...initial,
        name: title,
        description: this.description().trim(),
        status: this.status(),
        priority: this.priority(),
      });
    } else {
      this.save.emit(
        createTicket(
          title,
          this.description().trim(),
          this.status(),
          this.priority(),
        ),
      );
    }
    this.close.emit();
  }

  onBackdropClick(): void {
    this.close.emit();
  }

  stopPropagation(event: Event): void {
    event.stopPropagation();
  }
}
