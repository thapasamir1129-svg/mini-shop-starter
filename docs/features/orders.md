# My orders

## Goal

Help a customer check a payment and read a receipt.

## Screens

My orders list and order details

## Data used

The customer’s orders and matching order_items

## Rules

Show newest orders first.
Use OrderStatusBadge for pending, paid and failed.
Display saved item names and prices even if the catalogue changes.
Use Supabase policies to protect both tables.
TODO - Write a message for customers with no orders.

## Acceptance checklist

- [ ] Order totals and receipts fit without sideways scrolling at 360px and on desktop.
- [ ] An empty account sees the message.
- [ ] A receipt shows quantities, NPR prices and the correct total.
- [ ] Editing a product leaves old receipts unchanged.
- [ ] A second customer cannot open the first customer’s receipt by URL or read its items.

## Prompt to give the AI

> Read AGENTS.md and plan read-only order history.
> Use saved prices and show me how to check privacy with two customers.
