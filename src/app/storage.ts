import { createTicket, Ticket, TicketPriority } from './ticket';

const STORAGE_KEY = 'angular-tickets';

function isValidPriority(value: unknown): value is TicketPriority {
  return value === 'Low' || value === 'Medium' || value === 'High';
}

function sampleTickets(): Ticket[] {
  return [
    createTicket(
      'Design onboarding flow',
      'Sketch welcome screen and empty-state tips for new users.',
      'Todo',
      'High',
    ),
    createTicket(
      'Add keyboard shortcuts',
      'Support N to open the new ticket dialog and / to focus search.',
      'Todo',
      'Low',
    ),
    createTicket(
      'Build drag-and-drop columns',
      'Allow dragging cards between Todo, In Progress, and Done.',
      'InProgress',
      'Medium',
    ),
    createTicket(
      'Persist board to localStorage',
      'Save tickets automatically so changes survive page refreshes.',
      'Done',
      'Medium',
    ),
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

    return parsed
      .filter(
        (ticket) =>
          ticket &&
          typeof ticket.id === 'string' &&
          typeof ticket.name === 'string' &&
          typeof ticket.description === 'string' &&
          (ticket.status === 'Todo' ||
            ticket.status === 'InProgress' ||
            ticket.status === 'Done'),
      )
      .map((ticket) => ({
        ...ticket,
        priority: isValidPriority(ticket.priority) ? ticket.priority : 'Medium',
      }));
  } catch {
    return sampleTickets();
  }
}

export function saveTickets(tickets: Ticket[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}
