# Admin

## Goal

Let the shop owner maintain the catalogue.

## Screens

Admin product list and add/edit form

## Data used

profiles.role, products and the product-images bucket in Supabase Storage

## Rules

TODO - Choose a product photo you have permission to use.
Assign your admin account in Supabase.
Check the role in database and Storage policies even when the page is hidden.
Validate image type and size before storing it.
Convert NPR to whole paisa and reject negative stock.
Hide old products by setting active to false.

## Acceptance checklist

- [ ] The product form and photo upload work at 360px and on desktop.
- [ ] An admin can create a product, upload a photo and edit stock.
- [ ] A hidden product disappears from the public grid.
- [ ] A customer cannot write products or upload photos even outside the form.
- [ ] Customers cannot make themselves admins.

## Prompt to give the AI

> Read AGENTS.md and plan admin permissions first.
> Then add the product form and image upload in small steps.
> Show how to test with both roles.
