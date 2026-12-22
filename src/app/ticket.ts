export type TicketStatus = 'Todo' | 'InProgress' | 'Done';

export type TicketPriority = 'Low' | 'Medium' | 'High';

export const PRIORITIES: TicketPriority[] = ['Low', 'Medium', 'High'];

export type Ticket = {
  id: string;
  name: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
};

export const COLUMNS: { status: TicketStatus; label: string }[] = [
  { status: 'Todo', label: 'Todo' },
  { status: 'InProgress', label: 'In Progress' },
  { status: 'Done', label: 'Done' },
];

const NEXT_STATUS: Record<TicketStatus, TicketStatus> = {
  Todo: 'InProgress',
  InProgress: 'Done',
  Done: 'Done',
};

const PREV_STATUS: Record<TicketStatus, TicketStatus> = {
  Todo: 'Todo',
  InProgress: 'Todo',
  Done: 'InProgress',
};

export function createTicket(
  name: string,
  description: string,
  status: TicketStatus,
  priority: TicketPriority = 'Medium',
): Ticket {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    description,
    status,
    priority,
  };
}

export function moveTicket(
  tickets: Ticket[],
  ticketId: string,
  status: TicketStatus,
): Ticket[] {
  const ticket = tickets.find((item) => item.id === ticketId);
  if (!ticket) {
    return tickets;
  }

  const others = tickets.filter((item) => item.id !== ticketId);
  return [...others, { ...ticket, status }];
}

export function moveTicketLeft(tickets: Ticket[], ticketId: string): Ticket[] {
  const ticket = tickets.find((item) => item.id === ticketId);
  if (!ticket) {
    return tickets;
  }
  return moveTicket(tickets, ticketId, PREV_STATUS[ticket.status]);
}

export function moveTicketRight(tickets: Ticket[], ticketId: string): Ticket[] {
  const ticket = tickets.find((item) => item.id === ticketId);
  if (!ticket) {
    return tickets;
  }
  return moveTicket(tickets, ticketId, NEXT_STATUS[ticket.status]);
}

export function moveTicketToTop(tickets: Ticket[], ticketId: string): Ticket[] {
  const ticket = tickets.find((item) => item.id === ticketId);
  if (!ticket) {
    return tickets;
  }
  return [ticket, ...tickets.filter((item) => item.id !== ticketId)];
}

export function deleteTicket(tickets: Ticket[], ticketId: string): Ticket[] {
  return tickets.filter((item) => item.id !== ticketId);
}

export function updateTicket(
  tickets: Ticket[],
  ticketId: string,
  changes: Partial<Pick<Ticket, 'name' | 'description' | 'status' | 'priority'>>,
): Ticket[] {
  return tickets.map((ticket) =>
    ticket.id === ticketId ? { ...ticket, ...changes } : ticket,
  );
}

export function filterTickets(
  tickets: Ticket[],
  search: string,
  statusFilter: TicketStatus | 'All',
): Ticket[] {
  const query = search.trim().toLowerCase();

  return tickets.filter((ticket) => {
    const matchesStatus =
      statusFilter === 'All' || ticket.status === statusFilter;
    const matchesSearch =
      !query ||
      ticket.name.toLowerCase().includes(query) ||
      ticket.description.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });
}
