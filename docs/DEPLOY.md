# Publish with Vercel

## Today | Request a free address

TODO - Choose a short name you can spell aloud.
Check the provider's rules before submitting.
Freenom no longer works for this class.

- For is-a.dev, fork the is-a-dev/register repository on GitHub.
- Follow its template to add a file in domains/ for your name.
- Use a permitted developer project or portfolio and its working address.
- Open a pull request (a request for the maintainers to accept your change).
- If the shop does not qualify, try a free subdomain through EU.org.
- For EU.org, set up DNS hosting first and submit the assigned nameservers.

Approval can take time.
Use your Vercel address while waiting.
Cloudflare can manage DNS if your domain supports delegation.

## Later | Publish the app

1. Check that Git excludes .env.local and push your project to GitHub.
2. Import the repository in Vercel and select the folder containing package.json and api/.
3. Choose Vite, build with `npm run build` and publish `dist`.
4. Set the variables below in Vercel Project Settings for each environment you use.
5. Deploy and open the generated HTTPS address.
6. Use a stable public address for the Khalti sandbox return page.

| Variable | Value |
| --- | --- |
| VITE_SUPABASE_URL | Supabase project URL |
| VITE_SUPABASE_PUBLISHABLE_KEY | Public browser key |
| SUPABASE_SECRET_KEY | Server-only Supabase key |
| KHALTI_SECRET_KEY | Server-only sandbox key |
| SHOP_URL | Exact HTTPS origin of this deployment |

Only the first two belong in the browser.
Redeploy after changing variables.

## Connect your name

1. Add your chosen hostname under Vercel Domains.
2. Copy the CNAME target Vercel shows for the hostname.
3. Set that CNAME in your DNS dashboard or update your is-a.dev file by pull request.
4. Use a subdomain such as www if your DNS host needs one for a CNAME.
5. Complete any ownership check and wait for Vercel to verify the name.
6. Update SHOP_URL and allowed return URLs in Supabase and Khalti, then redeploy.
7. Open the HTTPS link on a phone and check for certificate warnings.
8. Refresh a product page, sign in and complete one sandbox order.

## Step 9 | Check the PWA on your live domain

- [ ] Redeploy after adding the [PWA](features/mobile.md) and open the live HTTPS domain.
- [ ] In browser developer tools, check the manifest name, icons, theme colour and active service worker.
- [ ] Add the shop to your phone's Home Screen and open it online once.
- [ ] Turn off Wi-Fi and mobile data, close the app and reopen it from its icon.
- [ ] The saved catalogue opens, checkout is disabled and reconnecting refreshes prices.
