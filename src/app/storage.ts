import { Ticket, createTicket } from './ticket';

const STORAGE_KEY = 'angular-tickets';

function sampleTickets(): Ticket[] {
  return [
    createTicket('Sample ticket name', 'Sample ticket description', 'Todo'),
  ];
}

export function loadTickets(): Ticket[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return sampleTickets();
    }

    const parsed = JSON.parse(raw) as Ticket[];
    if (!Array.isArray(parsed)) {
      return sampleTickets();
    }

    return parsed.filter(
      (ticket) =>
        ticket &&
        typeof ticket.id === 'string' &&
        typeof ticket.name === 'string' &&
        typeof ticket.description === 'string' &&
        (ticket.status === 'Todo' ||
          ticket.status === 'InProgress' ||
          ticket.status === 'Done'),
    );
  } catch {
    return sampleTickets();
  }
}

export function saveTickets(tickets: Ticket[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}
