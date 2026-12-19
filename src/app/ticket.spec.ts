import {
  createTicket,
  deleteTicket,
  filterTickets,
  moveTicket,
  moveTicketLeft,
  moveTicketRight,
  updateTicket,
} from './ticket';

describe('ticket helpers', () => {
  const starter = [
    createTicket('Write docs', 'README polish', 'Todo'),
    createTicket('Ship feature', 'Deploy demo', 'InProgress'),
  ];

  it('createTicket sets fields', () => {
    const ticket = createTicket('New', 'Desc', 'Done');
    expect(ticket.name).toBe('New');
    expect(ticket.description).toBe('Desc');
    expect(ticket.status).toBe('Done');
    expect(ticket.id).toBeTruthy();
  });

  it('moveTicket changes status and sends ticket to end', () => {
    const moved = moveTicket(starter, starter[0].id, 'Done');
    expect(moved[moved.length - 1].id).toBe(starter[0].id);
    expect(moved[moved.length - 1].status).toBe('Done');
  });

  it('moveTicketLeft and moveTicketRight step between columns', () => {
    const right = moveTicketRight(starter, starter[0].id);
    expect(right.find((ticket) => ticket.id === starter[0].id)?.status).toBe(
      'InProgress',
    );

    const left = moveTicketLeft(right, starter[0].id);
    expect(left.find((ticket) => ticket.id === starter[0].id)?.status).toBe(
      'Todo',
    );
  });

  it('updateTicket and deleteTicket', () => {
    const updated = updateTicket(starter, starter[1].id, {
      name: 'Ship feature now',
    });
    expect(updated[1].name).toBe('Ship feature now');

    const remaining = deleteTicket(updated, starter[1].id);
    expect(remaining).toHaveLength(1);
    expect(remaining[0].id).toBe(starter[0].id);
  });

  it('filterTickets by search and status', () => {
    const bySearch = filterTickets(starter, 'docs', 'All');
    expect(bySearch).toHaveLength(1);
    expect(bySearch[0].name).toBe('Write docs');

    const byStatus = filterTickets(starter, '', 'InProgress');
    expect(byStatus).toHaveLength(1);
    expect(byStatus[0].name).toBe('Ship feature');
  });
});
