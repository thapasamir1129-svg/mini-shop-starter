# How the shop fits together

Mato & Dhago needs these additions to the starter plan.

- A product_variants table, so each colour or cover has its own stock.
- Delivery details, a delivery fee and a gift note on each order.
- Admin access to read orders, so they can be packed and delivered.

## Pages and addresses

| Page | Address | Who can open it |
| --- | --- | --- |
| Shop | / | Everyone |
| Product details | /products/:slug | Everyone |
| Cart | Side panel, no address | Everyone |
| Sign up and login | /login | Everyone |
| Checkout | /checkout | Signed-in customers |
| Payment result | /payment/return | The customer who placed the order |
| My orders | /orders and /orders/:id | The customer who placed the order |
| Admin | /admin | Admins only |

These addresses are proposals. Separate addresses need a routing package, so ask before installing one.

## Planned folders

```text
src/
  features/
    catalog/     Product list and details
    cart/        Cart state and side panel
    auth/        Sign-up and login
    admin/       Products, choices, images and orders to pack
    checkout/    Delivery details, gift note, review and payment return
    orders/      Customer receipts
  components/ui/ Shared shadcn controls
  lib/           Supabase client and money helpers
api/
  payment.ts     One Vercel function for starting and verifying payment
```

Keep each feature's screens, components and data helpers together.

## One React app for web and mobile

- Step 9 uses `vite-plugin-pwa` in `vite.config.ts` and icons in `public/icons/`.
  The plugin generates `dist/manifest.webmanifest` and the service worker `dist/sw.js`.
- Optional step 10 adds `capacitor.config.ts` and native project folders `android/` and `ios/`.
  Capacitor copies the React build from `dist/`.
  Keep the API on Vercel and call its HTTPS address from the native app.

## Supabase tables

Use UUIDs for IDs and timestamps for created_at.
Store money as whole paisa (100 paisa = NPR 1).

| Table | Columns |
| --- | --- |
| products | id, slug (unique), name, description, price_paisa, choice_name (optional), sort_order, active |
| product_variants | id, product_id, label, stock, image_path (optional), image_alt (optional), sort_order, active |
| profiles | id (Auth user ID), role (customer or admin) |
| orders | id, user_id, delivery_name, delivery_phone, delivery_area, delivery_landmark, gift_note (optional), delivery_fee_paisa, total_paisa, status, needs_review, pidx (unique), transaction_id (unique), created_at |
| order_items | id, order_id, product_id, variant_id, product_name, variant_label, unit_price_paisa, quantity |

Link orders.user_id to profiles.id.
Link product_variants to products by product_id.
Link order_items to orders, products and product_variants by their IDs.
Save the name, choice and price at purchase so receipts stay accurate.

- Stock lives only in product_variants. The coasters get one variant called Standard, and the page hides the chooser.
- Every choice of a product costs the same, so the price stays in products.
- total_paisa is the items plus delivery_fee_paisa.
- Limit gift_note to 200 characters in the database as well as the form.
- Use needs_review for a paid order that no longer has enough stock.
- TODO - Set the delivery fee before milestone 7.

Require positive prices and quantities, and nonnegative stock.
Leave payment IDs empty until Khalti supplies them.

Enable Row Level Security (RLS) on every table.
These rules decide which rows a user can read or change.

- Everyone can read active products and their active variants.
- Only admins can edit products and variants and upload to the product-images bucket.
- Allow public reads of shop photos only.
- Create customer profiles automatically on signup with a database trigger.
- Users can read their own profile but cannot change roles.
- Only the project owner assigns admins in Supabase.
- Customers can read only their orders and those orders' items.
- Admins can read all orders and items, but cannot edit them from the browser.
- Only trusted server code can write orders and items.

## Browser and server

React displays data, keeps the cart and uses Supabase Auth.
Supabase stores rows and images and enforces access rules.
The Vercel function checks the user, prices, stock and Khalti result.
The browser sends only variant IDs, quantities, delivery details and the gift note.
The server looks up prices and stock, adds the delivery fee and checks the text lengths.
Show the gift note as plain text, never as HTML.
See [Checkout](features/checkout.md) for the payment sequence.

## Run later

1. Ask the coding tool to set up a React + TypeScript Vite app in a separate empty folder.
2. Bring the app files into your copy without replacing guides, .gitignore or src/features/.
3. Approve needed packages first, then run `npm install` in the shop folder.
4. Configure Tailwind CSS and shadcn/ui using [Style](STYLE.md).
5. Run `npm run dev` and open the local address printed in the terminal.
6. At milestone 4, copy .env.example to .env.local and add the public Supabase values.
7. Restart after changing variables.
8. At milestone 7, use `vercel dev` with the Vercel CLI to run both the app and API.
9. Follow [Deployment](DEPLOY.md) for a public test URL and your domain.
