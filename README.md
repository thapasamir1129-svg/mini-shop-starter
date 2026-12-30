# Mini Shop Starter

Build a small online shop for buyers in Nepal with an AI coding assistant.
Choose three products, show prices in Nepali rupees (NPR) and take a test order on your phone.

**Start with the [student checklist](STUDENT_SETUP.md).**
This template contains planning guides, checklists and folders for your code.
There is no runnable app yet.
Plan your shop first and set up Vite in milestone 1.

You will use React, Vite and TypeScript to build the shop.
Tailwind CSS and shadcn/ui provide styles and reusable controls.
Supabase handles data, photos and login.
Vercel hosts the site and the server code that checks Khalti sandbox payments.

The same React screens work in desktop and phone browsers.
Later you will install the shop on your phone as a progressive web app (PWA).
An optional final step uses Capacitor to package it for Android or iOS.

[Plan your shop](#plan-your-shop-with-free-claude-chat) · [See the milestones](#milestones) · [Run it](#run-it) · [Troubleshoot](#troubleshooting)

## What you will learn

- Turn a product list into cards, a cart and customer receipts.
- Store products and orders in a database and let customers sign in.
- Give admins permission to change stock and upload photos.
- Verify a test payment on the server before marking an order paid.
- Keep secret keys out of the browser and your repository.
- Deploy to Vercel and connect your own domain.
- Design for a small phone first and adapt the layout for larger screens.
- Build a PWA that can show a saved catalogue offline.

## Before you start

### Prepare your laptop and phone

- [ ] Install the LTS (long-term support) version of [Node.js](https://nodejs.org/), which includes npm.
- [ ] Install [Git](https://git-scm.com/).
- [ ] Install [VS Code](https://code.visualstudio.com/).
- [ ] Bring a phone and connect both devices to the same trusted Wi-Fi.

In VS Code, choose **Terminal → New Terminal**.

```sh
node -v
npm -v
git --version
```

Each command should print a version number.

### Set up your accounts

- [ ] Sign in to [GitHub](https://github.com/) in your browser and VS Code.
- [ ] Open [Claude](https://claude.ai/) for the free planning chat.
- [ ] Create a [Vercel](https://vercel.com/) account for hosting.
- [ ] Create a [Cloudflare](https://www.cloudflare.com/) account for DNS or a temporary phone test link.
- [ ] Create a [Supabase](https://supabase.com/) account for data and login.
- [ ] Read the rules for [is-a.dev](https://is-a.dev/) or [EU.org](https://eu.org/) and request a free subdomain if eligible.

Start the domain request early because approval can take time.
Check the [domain instructions](docs/DEPLOY.md) first.
You can use your Vercel address while you wait.

## Get your copy

1. On the starter's GitHub page, choose **Use this template → Create a new repository**.
2. Choose your account, name your shop repository and select **Create repository**.
3. In your new repository, choose **Code → HTTPS** and copy the URL.
4. Open a terminal in the folder where you keep class projects.

Replace the URL below with the one you copied.
The last word on the first line names the new folder on your laptop.

```sh
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git my-shop
cd my-shop
code .
```

If the `code` command is unavailable, choose **File → Open Folder** in VS Code and select `my-shop`.
If your teacher gave you a folder instead, copy the whole folder, including hidden files, and rename your copy.

## Plan your shop with free Claude chat

Start a new chat in [Claude](https://claude.ai/).
Paste this prompt from [STUDENT_SETUP.md](STUDENT_SETUP.md) and the contents of the three templates it names.
Keep keys and passwords out of chat.

```text
Help me plan a small online shop for buyers in Nepal.
Ask one question at a time and wait for my answer.
Ask about my products, customers, pages, colours and limits.
Use NPR, React, Vite, TypeScript, Tailwind CSS and shadcn/ui.
Design for 360-412px phones first, then tablets and desktops.
Keep Supabase, Vercel and Khalti sandbox for the later steps.
Then fill CONTEXT.md, STYLE.md and ARCHITECTURE.md for my shop.
Keep the templates' rules and leave unknown details as TODOs.
Give me three short Markdown files in plain English.
Do not write code.
```

Review the answers and correct any guesses before saving them in your copy.

- [ ] Fill [CONTEXT.md](docs/CONTEXT.md) with your shop name, three products, prices, buyer and limits.
- [ ] Choose colours and fonts in [STYLE.md](docs/STYLE.md) and keep the phone layout rules.
- [ ] List your pages and extra product fields in [ARCHITECTURE.md](docs/ARCHITECTURE.md).
- [ ] Remove the example shop and leave undecided details as TODOs.

You can also create `docs/CONTENT.md` for product descriptions, button labels and messages such as what buyers see in an empty cart.
The starter has no template for this fourth file.
Use the TODOs in the [feature guides](docs/features/) to decide what to write.

## How the project is organised

Folders that start with a dot may be hidden in your file manager.

```text
my-shop/
├── README.md                        Start here
├── STUDENT_SETUP.md                 First class activity
├── AGENTS.md                        Rules for every coding assistant
├── CLAUDE.md                        Points Claude Code to AGENTS.md
├── GEMINI.md                        Points Gemini CLI to AGENTS.md
├── .github/copilot-instructions.md  Points Copilot to AGENTS.md
├── .env.example                     Variable names with empty values
├── .gitignore                       Keeps local settings and build files out of Git
├── docs/                            Shop plan, style, setup and milestones
│   └── features/                    A guide and checklist for each feature
├── .claude/skills/                  Review instructions for your assistant
├── src/                             React app code goes here
│   ├── features/                    Screens and data helpers grouped by task
│   │   ├── catalog/                 Product grid and details
│   │   ├── cart/                    Quantities and cart panel
│   │   ├── auth/                    Sign-up and login
│   │   ├── admin/                   Product editing and photos
│   │   ├── checkout/                Order review and payment return
│   │   └── orders/                  Customer receipts
│   ├── components/ui/               Shared shadcn/ui controls
│   └── lib/                         Shared Supabase and money helpers
└── api/                             Server functions hosted on Vercel
```

See [Components](docs/COMPONENTS.md) for controls to reuse and [Architecture](docs/ARCHITECTURE.md) for the planned tables.

## Working with your AI assistant

Choose one tool for coding.
Open the whole shop folder so your tool can read the [project rules](AGENTS.md).

| Tool | Instruction file |
| --- | --- |
| Claude Code | [CLAUDE.md](CLAUDE.md) points to AGENTS.md |
| Codex CLI | [AGENTS.md](AGENTS.md) directly |
| Gemini CLI | [GEMINI.md](GEMINI.md) points to AGENTS.md |
| GitHub Copilot | [.github/copilot-instructions.md](.github/copilot-instructions.md) points to AGENTS.md |

### The golden loop

1. **Read** the [docs index](docs/README.md), your plan and the current feature guide.
2. **Plan** one small change and review the assistant's plan.
3. **Build** only that step and ask the assistant to get permission before installing packages.
4. **Test** on your laptop at 360px, 412px, 768px and 1024px, in that order.
   From milestone 2, repeat every change on a real phone too.
5. **Run the skills** below and fix any failed checks.
   Ask what changed, what you should see and which checks remain untested.
6. **Commit** the files you reviewed to save a checkpoint.
   Run `/security-check` before every push to GitHub.

### Prompts to try one at a time

Start with the [catalogue guide](docs/features/catalog.md).

> Read AGENTS.md and plan step 1 using my products and the setup guide.
> Show a catalogue and details without a cart yet.

After reviewing the plan, ask for the first small change.

> Set up Vite using the separate folder in docs/ARCHITECTURE.md.
> Ask before installing anything.
> Show me how to run the app and what I should see.

When the catalogue works, try the [phone guide](docs/features/mobile.md).

> Guide me through milestone 2 only.
> Show me which address to open and how to check the last card on my phone.

## Skills

A skill is a checklist your assistant can follow.
In Claude Code, type a command such as `/mobile-check Check the catalogue`.
In Codex, Gemini CLI or Copilot, open the linked file and paste its contents as instructions.
Name the screen or feature you want checked.

| Skill | When to run it |
| --- | --- |
| [`/design-review`](.claude/skills/design-review/SKILL.md) | After styling a screen, compare it with your style guide in both themes. |
| [`/feature-check`](.claude/skills/feature-check/SKILL.md) | Before finishing a feature, try each item in its checklist. |
| [`/security-check`](.claude/skills/security-check/SKILL.md) | Before every push and after changes to permissions, login or payments. |
| [`/accessibility-check`](.claude/skills/accessibility-check/SKILL.md) | After changing controls or colours, check labels, contrast, keyboard use and tap sizes. |
| [`/mobile-check`](.claude/skills/mobile-check/SKILL.md) | After every new or changed screen, test from phone to desktop. |
| [`/deploy-check`](.claude/skills/deploy-check/SKILL.md) | After publishing, changing DNS or adding the PWA, check the live site. |
| [`/unslop`](.claude/skills/unslop/SKILL.md) | When a page looks generic, simplify its styling and compare before and after. |

See [docs/SKILLS.md](docs/SKILLS.md) for more examples and checks you can add.

## Milestones

Follow [docs/MILESTONES.md](docs/MILESTONES.md) in order.
Write down one thing you learned after each milestone.

| Step | What you will learn | Skills to focus on |
| --- | --- | --- |
| 1. [Catalogue](docs/features/catalog.md) | Set up Vite and reuse cards to show your three products. | `/design-review`, then `/unslop` if needed |
| 2. [Phone preview](docs/features/mobile.md) | Open the shop over Wi-Fi and tap through a product. | `/mobile-check` |
| 3. [Cart](docs/features/cart.md) | Use React state to change quantities and totals. | `/mobile-check`, `/accessibility-check` |
| 4. [Database](docs/ARCHITECTURE.md) | Create four Supabase tables, restrict access and load saved products. | `/security-check`, repeat catalogue checks |
| 5. [Login](docs/features/auth.md) | Keep a customer signed in after refreshing the page. | `/security-check` |
| 6. [Admin](docs/features/admin.md) | Restrict product edits and photo uploads by role. | `/security-check` |
| 7. [Test payments](docs/features/checkout.md) and [orders](docs/features/orders.md) | Verify Khalti payments on Vercel and test receipts with two accounts. | `/security-check`, then `/feature-check` separately for payments and orders |
| 8. [Your domain](docs/DEPLOY.md) | Point DNS to Vercel and test HTTPS on your phone. | `/deploy-check` |
| 9. [PWA](docs/features/mobile.md) | Install the shop on your Home Screen and reopen the catalogue offline. | Repeat `/deploy-check` |
| 10. [Capacitor](docs/features/mobile.md) (optional) | Package the same build for Android or iOS and test navigation. | `/mobile-check`, `/accessibility-check` |

## Run it

### Milestone 1 - Set up Vite once

Ask your assistant to follow [Run later](docs/ARCHITECTURE.md#run-later).
Scaffolding means creating the first app files.
Review the setup tool and packages before approving them.

If your assistant already created the app files, skip the creation command.
Otherwise, from the **parent folder beside your shop**, use a fresh folder name for Vite.
Skip automatic installation and startup if offered.

```sh
npm create vite@latest shop-scaffold -- --template react-ts
```

Ask the assistant to bring the generated app files, including `package.json`, into your shop.
Keep your README, guides, hidden files, `.gitignore` and existing `src/` folders.
Have the assistant configure Tailwind CSS and shadcn/ui using [STYLE.md](docs/STYLE.md).

Open a terminal **inside your shop**, where you can see both `package.json` and `AGENTS.md`.
Install the approved packages and start the development server.

```sh
npm install
npm run dev
```

Open the **Local** address printed by Vite.
Leave the terminal running while you test.
Press Ctrl+C to stop it.
For later sessions, start with `npm run dev`.

### Milestone 2 - Open the shop on your phone

Stop the first server and connect both devices to the same trusted Wi-Fi.
Run this in your shop folder.

```sh
npm run dev -- --host
```

Open the **Network** address on your phone, including the port number.
On a phone, `localhost` points to the phone itself.
Tap a product, read its NPR price and go back.
Check that the bottom navigation leaves the last card visible.

### Milestones 4 and 7 - Add settings as you need them

At step 4, copy [.env.example](.env.example) to `.env.local` beside `package.json` using VS Code.
Fill in the two public Supabase values first.
At step 7, add the server settings for checkout.

| Variable | Who can read it | What to enter |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Public browser code | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Public browser code | Supabase publishable key |
| `SUPABASE_SECRET_KEY` | Server only | Supabase secret key |
| `KHALTI_SECRET_KEY` | Server only | Khalti sandbox secret key |
| `SHOP_URL` | Server setting | Exact public HTTPS address of the shop, without a page path |

Treat every `VITE_` value as public.
**Never commit `.env` or `.env.local`.**
Keep only empty names in `.env.example`.
Restart the server after changing local settings.

For step 7, use the Vercel CLI to run the app and the payment API together.

```sh
vercel dev
```

Use a stable public HTTPS address for Khalti's return page.
See the [checkout guide](docs/features/checkout.md) for the start and verification steps.

## Deploy and connect your domain

Follow [docs/DEPLOY.md](docs/DEPLOY.md) for the full checklist.

1. Check that local secrets are excluded, run `/security-check` and push your work to GitHub.
2. Import the repository into Vercel and choose the folder containing `package.json` and `api/`.
3. Select Vite, use `npm run build` as the build command and publish `dist`.
4. Set the variables in Vercel for each environment you use and deploy.
5. Add your hostname in Vercel Domains and copy its CNAME target into your DNS settings or is-a.dev request.
6. Once verified, update `SHOP_URL` and the allowed return URLs in Supabase and Khalti, then redeploy.
7. Open the HTTPS link on your phone, refresh a product page, sign in and complete a sandbox order.

After step 9, add the shop to your Home Screen and open it online once.
Disconnect and reopen it to check that the saved catalogue works and checkout stays disabled.

## Safety rules (non-negotiable)

- [ ] Use test accounts, test data and Khalti sandbox only in class.
- [ ] Keep secrets out of front-end code, Git, chat, logs and all `VITE_` variables.
- [ ] Enable Supabase row-level security (RLS) on every table and test with two customers.
- [ ] Check the signed-in user and admin role on the server before allowing admin actions.
- [ ] Have the server reload prices and stock using product IDs and positive whole quantities.
- [ ] Calculate totals on the server in whole paisa (100 paisa = NPR 1).
- [ ] Verify order ownership and ask Khalti about the saved payment ID on the server.
- [ ] Require `Completed`, a matching ID and amount, and a unique transaction ID before marking an order paid.
- [ ] Recheck stock and deduct it only once, even if the buyer refreshes the return page.
- [ ] Never save private accounts, orders or payments in the PWA's offline cache.

## Troubleshooting

### Why does the terminal say node is missing?

Install Node.js LTS, close and reopen VS Code, then try `node -v` again.

### Why does npm say it cannot find package.json?

Check that your terminal is in the shop folder.
If the file is missing there, finish the Vite setup in milestone 1.

### What if the port is busy?

Stop your earlier server with Ctrl+C or use the new port Vite prints.
Copy the updated address to your phone too.

### Why can't my phone open the laptop's address?

Check the Wi-Fi, restart with `npm run dev -- --host` and use the **Network** address.
If the network blocks devices from reaching each other, follow the [Cloudflare Tunnel instructions](docs/features/mobile.md).
The temporary link is public, so use test data and stop the tunnel afterwards.

### Why is an environment variable undefined?

Check the spelling and location of `.env.local`, then restart the server.
Browser code can read the two public settings through `import.meta.env`.
Keep private values on the server even if the browser reports them as missing.

### Why does the Vercel build fail?

Read the first error in the build log.
Check the project folder, build command, output folder and variable names against [DEPLOY.md](docs/DEPLOY.md).
Redeploy after correcting the settings.

### Why does the Vercel link work but my domain does not?

Check that the domain request was approved and the CNAME matches Vercel's target.
DNS changes can take time to reach everyone.
Use the Vercel link while you wait for verification.

### Why does Supabase say permission denied?

Check which user is signed in and whether the table's RLS policy allows that action.
A customer trying to edit stock should be blocked.
Keep RLS enabled and compare the policy with [Architecture](docs/ARCHITECTURE.md).

### What if my AI assistant ignores the rules?

Open the whole shop folder and start a fresh conversation.

> Read AGENTS.md, docs/README.md and the current feature guide.
> Summarise the rules and show a plan before changing files.

## Glossary

| Term | Meaning in this shop |
| --- | --- |
| Component | A reusable piece of a screen, such as a product card. |
| State | Information React remembers while you use the app, such as cart quantities. |
| API | A set of requests one program can make to another, such as asking the server to start payment. |
| Serverless function | Code that a host such as Vercel runs when a request arrives. |
| Environment variable | A named setting supplied to the app or server, such as `SHOP_URL`. |
| Database table | A collection of rows and columns, such as one row per product. |
| RLS | Row-level security, which controls which rows each user can read or change. |
| PWA | A progressive web app that can open from a Home Screen icon and use saved files offline. |
| DNS | The Domain Name System, which helps browsers find the server for a name. |
| CNAME | A DNS record that points one hostname to another. |
| HTTPS | A secure connection that encrypts traffic between the browser and website. |
| Sandbox | A test environment where you can practise payments without spending real money. |
| Webhook | A message one server sends to another when an event happens. |
| Commit | A saved snapshot of selected changes in Git. |
| Deploy | Publish a version of the shop so people can open it online. |
