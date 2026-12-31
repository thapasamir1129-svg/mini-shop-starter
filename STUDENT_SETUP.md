# Plan your mini shop

Today you will choose a shop idea and write three short guides.
One React app will run on both phones and desktop browsers.
Save coding for the next class activity.

## 1. Get ready

- [ ] Bring a phone and connect it and your laptop to the same Wi-Fi.
- [ ] Check Node.js LTS and Git with `node -v` and `git --version`.
- [ ] Open VS Code and sign in to GitHub.
- [ ] Check your Vercel, Cloudflare and Supabase accounts.
- [ ] Request a free subdomain using the steps in `docs/DEPLOY.md`.
- [ ] Copy the whole `mini-shop-starter` folder, including hidden files.
- [ ] Rename your copy and open it in VS Code.
- [ ] Read `AGENTS.md` and `docs/README.md` in your copy.

## 2. Plan in free Claude chat

Start a new chat and paste the prompt below.
Add the contents of the three named files from `docs/`.
Keep passwords and keys out of chat.

> Help me plan a small online shop for buyers in Nepal.
> Ask one question at a time and wait for my answer.
> Ask about my products, customers, pages, colours and limits.
> Use NPR, React, Vite, TypeScript, Tailwind CSS and shadcn/ui.
> Design for 360-412px phones first, then tablets and desktops.
> Keep Supabase, Vercel and Khalti sandbox for the later steps.
> Then fill CONTEXT.md, STYLE.md and ARCHITECTURE.md for my shop.
> Keep the templates' rules and leave unknown details as TODOs.
> Give me three short Markdown files in plain English.
> Do not write code.

## 3. Save your plan

- [ ] Read each answer and correct anything Claude guessed.
- [ ] Save the three files in `docs/` and remove the example shop.
- [ ] Pick Claude Code, Codex, Gemini CLI or Copilot for the build.

A skill gives your AI a checklist for a repeatable job (see `docs/SKILLS.md`).
Ask Claude Code to use `mobile-check` after each screen and `security-check` before each push.
In Codex, Gemini CLI or Copilot, paste the matching `SKILL.md` from `.claude/skills/` as instructions.

When you are ready to code, open `docs/features/catalog.md`.
Give its prompt to your coding tool and review the plan first.
