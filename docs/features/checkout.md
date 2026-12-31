# Test checkout

## Goal

Pay for a cart with Khalti sandbox and confirm the result safely.

## Screens

Review, payment return and pending or failed payment

## Data used

Signed-in user, products, product_variants, orders, order_items and Khalti sandbox lookup

## Rules

TODO - Choose the return page path.
Use one Vercel function at /api/payment with start and verify actions.

1. Verify the Supabase session on both actions and use its user ID.
2. For start, accept variant IDs, positive whole quantities, delivery details and an optional gift note.
3. Combine duplicates and reload active products and variants, stock and prices on the server.
4. Add the delivery fee, calculate the total in paisa and ask for review if the quote changed.
5. Save a pending order and its item snapshots together.
6. Start a sandbox payment for that order and amount from the server.
   Use fixed Khalti endpoints and build the return URL from SHOP_URL.
7. Save Khalti's payment ID (pidx) before sending the buyer to pay.
8. On return, verify order ownership and look up the saved pidx with Khalti.
   Never trust the browser's success message.
9. Require Completed, matching pidx, exact amount and a unique transaction ID.
10. In one database transaction, mark a pending order paid and reduce stock once.
    Recheck stock under lock and flag any paid stock conflict for manual review.
    Keep uncertain results pending and mark only confirmed failures failed.

## Acceptance checklist

- [ ] Review and payment return screens work at 360px and on desktop.
- [ ] Changing a browser price cannot lower the payment amount.
- [ ] A cancelled or mismatched payment never shows paid.
- [ ] A successful sandbox payment shows one paid receipt.
- [ ] Refreshing the return page does not deduct stock twice.

## Prompt to give the AI

> Read AGENTS.md and plan the server checks before the payment screen.
> Use Khalti sandbox only and show how to test duplicate returns.
