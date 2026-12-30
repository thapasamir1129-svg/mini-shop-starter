# Rules for every coding tool

Read [docs/README.md](docs/README.md) first.
This file is the single source of project rules.

## Work in small steps

- Read the student's plan and the current feature guide.
- Show a short plan before coding.
- Work on one feature at a time.
- Ask before installing any package, including through a setup tool.
- After each step, say what changed, how to test it and what to expect.
- Report any checks you could not run.

## Protect the phone layout

- Run [mobile-check](.claude/skills/mobile-check/SKILL.md) after every new or changed screen.
- Use the same React screens for phones and desktop.
- Always check phone width first (360px, then 412px), then tablet and desktop.
- Never break the phone layout to fit a wider screen.
- From milestone 2 onward, test every change on a real phone too.

## Keep the project easy to follow

- Put screens, data access and shop components in src/features/<feature>/.
- Keep shared helpers in src/lib/ and server code in api/.
- Use shadcn/ui controls from src/components/ui/.
- Use only the design tokens in docs/STYLE.md.
- Never hardcode colours in components.

## Protect customers

- Run [security-check](.claude/skills/security-check/SKILL.md) before every push.
- Keep secrets in .env.local locally and in Vercel environment variables online.
- Never put secrets in browser code, VITE_ variables, logs, chat or Git.
- Commit only empty variable names in .env.example.
- Enforce permissions in Supabase and check the signed-in user on the server.
- Always recheck prices and stock on the server using product IDs and quantities.
- Use NPR and test payments only.
- Mark orders paid only after server verification with the payment provider.
