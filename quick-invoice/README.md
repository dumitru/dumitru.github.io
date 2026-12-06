# Quick Invoice

A simple invoicing app: manage your products, clients and the
organizations you invoice from, then build invoices from them and
export them as a PDF.

This is currently a **static front-end prototype** — plain HTML, CSS
and vanilla JavaScript, no build step and no backend. All data (products,
clients, invoices) is placeholder sample data defined directly in each
page's `<script>`; nothing is persisted beyond the current page load.

## Features

- **Dashboard** — at-a-glance stats for pending, overdue and paid
  invoices, with a month / year / all-time filter on paid totals.
- **Products** — list of the products/services you bill for (name,
  unit price, tax rate, unit).
- **Clients** — list of the people/companies you invoice; clicking one
  opens a detail page with its full profile, its own pending/overdue/paid
  stats, and its invoice history.
- **Organizations** — you can manage multiple organizations (the
  businesses you invoice *from*). Each one has its own profile, any
  number of **bank accounts**, and a **team** of users (name + email,
  with an Owner / Write / Read-only role) with access to it. Products
  and clients belong to an organization too.
- **Header** — a switcher for the active organization (only shows as a
  dropdown once you actually have more than one) and a user menu
  (Settings, Log out).
- **Settings** — currently just a language preference; the start of a
  page meant to grow.
- **Invoices**
  - List with filtering by status (Pending / Paid / Overdue / Cancelled)
    and a search box.
  - Create/edit an invoice by picking a client and building line items
    from the product list (price and tax auto-fill from the chosen
    product), with live subtotal/tax/total calculation.
  - Status workflow: an invoice can be **marked as paid** or
    **cancelled** (with confirmation) directly from the list; a
    cancelled invoice reopens as pending if you edit it.
  - **Paid invoices are read-only** — view and export only, no edit or
    delete.
  - **Export to PDF** via the browser's print dialog (builds a clean,
    print-only layout of the invoice).

## Structure

```
src/                        the app — open src/index.html to run it
├── index.html              dashboard
├── products.html           product/service list
├── clients.html            client list
├── client-view.html        a client's profile, stats and invoice history
├── organizations.html      organizations you manage (list)
├── organization-view.html  an organization's profile, bank accounts and team
├── invoices.html           invoice list, filtering, status actions
├── invoice-add.html        create / edit / view an invoice
├── settings.html           user/app settings (language, more to come)
├── favicon.ico
└── assets/
    ├── css/core.min.css          template styles (Bootstrap-based)
    └── js/
        ├── core.min.js           template behavior (sidebar, dropdowns, jQuery bundled in)
        └── vendor_bundle.min.js  Bootstrap JS bundle

template/                third-party source template this UI is built from
                          (not tracked in git — see .gitignore)
```

Each HTML page is self-contained (shared header/sidebar/footer markup
is duplicated per page, not templated) and pulls in the same
`assets/` folder.

## Running locally

No build step — just serve `src/` as static files, e.g.:

```powershell
python -m http.server 8743 --directory src
```

then open `http://localhost:8743`. (`.claude/launch.json` already
defines this as a launch config for editors/tools that support it.)

## Status

Prototype stage. Not yet wired to a backend — adding one (to persist
products, clients, invoices, organizations and their bank
accounts/team for real, plus actual user accounts and access control)
is the natural next step.
