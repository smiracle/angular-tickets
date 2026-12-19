import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-ticket-card-button',
  templateUrl: './ticket-card-button.html',
})
export class TicketCardButton {
  readonly iconSrc = input.required<string>();
  readonly alt = input.required<string>();
  readonly pressed = output<void>();
}
