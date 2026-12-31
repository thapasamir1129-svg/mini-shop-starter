# Build one React shop for web and mobile

Use the [skills guide](SKILLS.md) for your coding tool.
Ask Claude to use `mobile-check` after every screen (360px, 412px, tablet, desktop).
Ask Claude to use `security-check` before every push and `feature-check` for each finished feature.
From step 2 onward, repeat every milestone's checks on a real phone too.

1. **[Catalogue](features/catalog.md)** - Follow [Architecture](ARCHITECTURE.md) to start Vite.
   Turn your products into reusable React cards.
2. **[See it on your phone](features/mobile.md)** - Open Vite over Wi-Fi or use Cloudflare Tunnel.
3. **[Cart](features/cart.md)** - Keep quantities in React and update totals.
4. **Database** - Create the five Supabase tables and restrict access.
   Repeat the [catalogue checks](features/catalog.md) with saved products.
5. **[Login](features/auth.md)** - Let Supabase remember the signed-in customer.
6. **[Admin](features/admin.md)** - Protect edits with roles and upload product photos.
7. **[Test payments](features/checkout.md)** - Verify Khalti payments on Vercel.
   Test [order history](features/orders.md) with two accounts.
8. **[Deploy on your own domain](DEPLOY.md)** - Point DNS to Vercel and test HTTPS.
9. **[Install it like an app (PWA)](features/mobile.md)** - Save the shop to your Home Screen and browse offline.
10. **[Real app store app with Capacitor](features/mobile.md)** (optional) - Wrap the same build for Android or iOS.

## Checks by step

- **1** - Ask Claude to use `design-review` on the catalogue, then `unslop` if it looks generic.
- **2-3** - Repeat `mobile-check` on your phone and use `accessibility-check` on cart controls.
- **4-6** - Ask Claude to use `security-check` after each change to tables, login or admin access.
- **7** - Ask Claude to use `security-check` on checkout and `feature-check` separately for payments and orders.
- **8-9** - Ask Claude to use `deploy-check` on the live domain and repeat it after adding the PWA.
- **10** - Repeat `mobile-check` and `accessibility-check` in the installed app.

TODO - Write down one thing you learned after each step.
