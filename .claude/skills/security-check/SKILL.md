---
name: security-check
description: Review secrets, permissions and checkout before every Git push.
---

Read AGENTS.md, docs/ARCHITECTURE.md and docs/features/checkout.md.
Review the files and commits about to be pushed.
Report file names and variable names only, never secret values.
Use test accounts and Khalti sandbox only.

- [ ] .gitignore covers .env and .env.local, Git tracks neither and .env.example has empty values.
- [ ] No private keys or tokens appear in Git, browser code or VITE_ variables.
      Only the Supabase URL and publishable key belong in the browser (see docs/DEPLOY.md).
- [ ] The server checks whole positive quantities, combines duplicates and reloads prices and stock by product ID.
- [ ] The server calculates the total itself and rechecks stock before deducting it once.
- [ ] Every Supabase table has row-level security (RLS) enabled.
      Check with two customers that neither can read or edit the other's orders.
- [ ] Every admin route checks the signed-in user's admin role on the server.
      Try it as a customer and expect access denied.
- [ ] Before marking paid, the server checks ownership and asks Khalti about the saved payment ID.
      Require Completed, a matching ID and amount, and a unique transaction ID.
- [ ] A browser success message alone cannot mark an order paid.

Report pass, fail or untested for each item and explain any gaps.
Flag exposed secrets for rotation and removal before pushing.
