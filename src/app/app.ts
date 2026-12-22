import { Component, computed, effect, OnDestroy, signal } from '@angular/core';
import { FilterBar, StatusFilter } from './filter-bar/filter-bar';
import { Header } from './header/header';
import { loadTickets, saveTickets } from './storage';
import {
  COLUMNS,
  deleteTicket,
  filterTickets,
  Ticket,
  updateTicket,
} from './ticket';
import { TicketColumn } from './ticket-column/ticket-column';
import { TicketForm } from './ticket-form/ticket-form';
import { UndoToast } from './undo-toast/undo-toast';

@Component({
  selector: 'app-root',
  imports: [Header, FilterBar, TicketColumn, TicketForm, UndoToast],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnDestroy {
  readonly columns = COLUMNS;

  readonly tickets = signal<Ticket[]>(loadTickets());
  readonly search = signal('');
  readonly statusFilter = signal<StatusFilter>('All');
  readonly isAddingTicket = signal(false);
  readonly editingTicket = signal<Ticket | null>(null);
  readonly deletedTicket = signal<Ticket | null>(null);

  readonly visibleTickets = computed(() =>
    filterTickets(this.tickets(), this.search(), this.statusFilter()),
  );

  readonly isFiltered = computed(
    () => this.search().trim() !== '' || this.statusFilter() !== 'All',
  );

  private undoTimeoutId: number | null = null;

  constructor() {
    effect(() => {
      saveTickets(this.tickets());
    });

    effect(() => {
      const deleted = this.deletedTicket();
      if (this.undoTimeoutId !== null) {
        window.clearTimeout(this.undoTimeoutId);
        this.undoTimeoutId = null;
      }
      if (!deleted) {
        return;
      }
      this.undoTimeoutId = window.setTimeout(() => {
        this.deletedTicket.set(null);
        this.undoTimeoutId = null;
      }, 5000);
    });
  }

  ngOnDestroy(): void {
    if (this.undoTimeoutId !== null) {
      window.clearTimeout(this.undoTimeoutId);
    }
  }

  onAddTicket(): void {
    this.isAddingTicket.set(true);
  }

  onSearchChange(value: string): void {
    this.search.set(value);
  }

  onStatusFilterChange(value: StatusFilter): void {
    this.statusFilter.set(value);
  }

  onTicketsChange(tickets: Ticket[]): void {
    this.tickets.set(tickets);
  }

  onEdit(ticket: Ticket): void {
    this.editingTicket.set(ticket);
  }

  onDelete(ticketId: string): void {
    const ticket = this.tickets().find((item) => item.id === ticketId);
    if (!ticket) {
      return;
    }
    if (!window.confirm(`Delete "${ticket.name}"?`)) {
      return;
    }
    this.deletedTicket.set(ticket);
    this.tickets.set(deleteTicket(this.tickets(), ticketId));
  }

  onAddSave(ticket: Ticket): void {
    this.tickets.set([...this.tickets(), ticket]);
  }

  onEditSave(ticket: Ticket): void {
    this.tickets.set(
      updateTicket(this.tickets(), ticket.id, {
        name: ticket.name,
        description: ticket.description,
        status: ticket.status,
        priority: ticket.priority,
      }),
    );
  }

  onUndoDelete(): void {
    const deleted = this.deletedTicket();
    if (!deleted) {
      return;
    }
    this.tickets.set([...this.tickets(), deleted]);
    this.deletedTicket.set(null);
  }

  deletedMessage(ticket: Ticket): string {
    return `Deleted "${ticket.name}"`;
  }
}
