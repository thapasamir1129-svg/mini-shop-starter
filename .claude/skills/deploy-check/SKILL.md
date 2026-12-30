---
name: deploy-check
description: Check Vercel settings, build results, HTTPS and the installed shop at release time.
---

Read AGENTS.md, docs/DEPLOY.md and docs/features/mobile.md.
Identify the deployment and environment under review.
Use existing build results and inspect the live site without changing settings or deploying.

- [ ] Vercel has each required variable in the right environment.
      Compare names with docs/DEPLOY.md without revealing values.
- [ ] The latest commit passed npm run build and Vercel served dist.
- [ ] Vercel verified the domain and the shop opens over HTTPS without warnings on a phone.
- [ ] SHOP_URL and the allowed return URLs match the live site.
- [ ] Refresh a product page and check sign-in with a test account.
- [ ] From step 9, check the PWA manifest name, icons and theme colour in browser developer tools.
- [ ] Check the service worker is active and the installed shop opens offline with checkout disabled.

Report pass, fail or untested for each item, with the next step for any gap.
