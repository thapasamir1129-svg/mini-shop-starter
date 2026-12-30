# Catalogue

## Goal

Help buyers find an item and see its price.

## Screens

Product grid and product details

## Data used

Start with your own local list, then use the products table in step 4.

## Rules

TODO - Choose three products and write a short description for each.
Use ProductCard and PriceTag.
Show stock in words and hide inactive items.
Keep the same layout when switching to Supabase.

## Acceptance checklist

- [ ] The grid and product details fit without sideways scrolling at 360px and on desktop.
- [ ] Each card shows the name, photo and NPR price.
- [ ] Opening a card shows the matching description.
- [ ] An empty list shows a helpful message.
- [ ] At step 4, a change in Supabase appears after refresh.
- [ ] A failed request offers a retry.

## Prompt to give the AI

> Read AGENTS.md and plan step 1 using my products and the setup guide.
> Show a catalogue and details without a cart yet.

At step 4, use this separate prompt.

> Read AGENTS.md and plan the four tables and access rules in ARCHITECTURE.md.
> Connect only the catalogue and test public reads and blocked writes.
