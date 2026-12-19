import { Component, input, output } from '@angular/core';
import { TicketCardButton } from '../ticket-card-button/ticket-card-button';
import {
  moveTicketLeft,
  moveTicketRight,
  moveTicketToTop,
  Ticket,
} from '../ticket';

@Component({
  selector: 'app-ticket-card',
  imports: [TicketCardButton],
  templateUrl: './ticket-card.html',
})
export class TicketCard {
  readonly ticket = input.required<Ticket>();
  readonly tickets = input.required<Ticket[]>();

  readonly ticketsChange = output<Ticket[]>();
  readonly edit = output<Ticket>();
  readonly deleteTicket = output<string>();
  readonly dragStart = output<DragEvent>();

  readonly arrowTop = '/svg/arrow_top.svg';
  readonly arrowLeft = '/svg/arrow_left.svg';
  readonly arrowRight = '/svg/arrow_right.svg';
  readonly trash = '/svg/trash.svg';

  onMoveToTop(): void {
    this.ticketsChange.emit(moveTicketToTop(this.tickets(), this.ticket().id));
  }

  onMoveLeft(): void {
    this.ticketsChange.emit(moveTicketLeft(this.tickets(), this.ticket().id));
  }

  onMoveRight(): void {
    this.ticketsChange.emit(moveTicketRight(this.tickets(), this.ticket().id));
  }

  onDragStart(event: DragEvent): void {
    event.dataTransfer?.setData('text/plain', this.ticket().id);
    this.dragStart.emit(event);
  }
}
