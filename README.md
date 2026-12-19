# The Workflow Ticket App (Angular)

A small Angular + TypeScript kanban board. Add, edit, search, and drag tickets across **Todo**, **In Progress**, and **Done**. Ticket data persists in `localStorage` (no backend).

This app mirrors the functionality of the React `reacttickets` frontend so the two can be reviewed side by side.

## What it does

- Create tickets with a required title, description, and starting column
- Edit tickets (click the title or **Edit**)
- Move tickets with arrow buttons or drag and drop
- Search by title/description and filter by status
- Confirm before delete, with a short **Undo** toast
- Persist the board in the browser across refreshes
- Basic keyboard/a11y: Escape closes dialogs, labeled icon buttons, focusable cards

## Stack

| Layer | Technology |
| --- | --- |
| UI | Angular 22 (standalone components + signals) |
| Language | TypeScript |
| Tooling | Angular CLI |
| Persistence | `localStorage` |
| Tests | Vitest via Angular unit-test builder |

## How to run locally

```bash
npm install
npm start
```

Opens the Angular dev server (typically `http://localhost:4200`).

### Tests

```bash
npm test
```

### Production build

```bash
npm run build
```

## Project layout

- `src/app/app.ts` — board state, filters, undo
- `src/app/ticket.ts` — ticket type and helpers
- `src/app/storage.ts` — load/save `localStorage`
- `src/app/ticket-form/` — shared add/edit dialog
- `src/app/ticket-column/` / `ticket-card/` — columns, cards, drag/drop
- `src/app/filter-bar/` — search + status filter
- `src/app/ticket.spec.ts` / `app.spec.ts` — core behavior tests
