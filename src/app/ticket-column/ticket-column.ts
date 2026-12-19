import { Component, computed, input, output, signal } from '@angular/core';
import { TicketCard } from '../ticket-card/ticket-card';
import { COLUMNS, moveTicket, Ticket } from '../ticket';

@Component({
  selector: 'app-ticket-column',
  imports: [TicketCard],
  templateUrl: './ticket-column.html',
})
export class TicketColumn {
  readonly column = input.required<(typeof COLUMNS)[number]>();
  readonly tickets = input.required<Ticket[]>();
  readonly allTickets = input.required<Ticket[]>();
  readonly isFiltered = input(false);

  readonly ticketsChange = output<Ticket[]>();
  readonly edit = output<Ticket>();
  readonly deleteTicket = output<string>();

  readonly isDragOver = signal(false);

  readonly columnTickets = computed(() =>
    this.tickets().filter((ticket) => ticket.status === this.column().status),
  );

  onDragStart(event: DragEvent): void {
    const target = event.currentTarget as HTMLElement | null;
    if (target?.id) {
      event.dataTransfer?.setData('text/plain', target.id);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver.set(true);
  }

  onDragLeave(): void {
    this.isDragOver.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    const ticketId = event.dataTransfer?.getData('text/plain');
    if (ticketId) {
      this.ticketsChange.emit(
        moveTicket(this.allTickets(), ticketId, this.column().status),
      );
    }
    this.isDragOver.set(false);
  }
}
