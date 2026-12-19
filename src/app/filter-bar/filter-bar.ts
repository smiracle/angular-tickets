import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { COLUMNS, TicketStatus } from '../ticket';

export type StatusFilter = TicketStatus | 'All';

@Component({
  selector: 'app-filter-bar',
  imports: [FormsModule],
  templateUrl: './filter-bar.html',
})
export class FilterBar {
  readonly columns = COLUMNS;

  readonly search = input.required<string>();
  readonly statusFilter = input.required<StatusFilter>();

  readonly searchChange = output<string>();
  readonly statusFilterChange = output<StatusFilter>();

  onSearchInput(value: string): void {
    this.searchChange.emit(value);
  }

  onStatusChange(value: string): void {
    this.statusFilterChange.emit(value as StatusFilter);
  }
}
