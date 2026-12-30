# Shop skills

An agent skill is a folder with a `SKILL.md` file that teaches the AI a repeatable job.
In [Claude Code](https://code.claude.com/docs/en/skills), open the project containing `.claude/skills/` and type `/skill-name`.
For example, try `/mobile-check Check the cart`.
In Codex, Gemini CLI or Copilot, paste the same `SKILL.md` text as instructions and name the screen or feature.

## Which skill should I use?

The last column shows the included command.
One command can cover several checks.

| Group | Job | What to check | When to run | Included? |
| --- | --- | --- | --- | --- |
| Design | Design review | Colours, type and components match [STYLE.md](STYLE.md) | After styling a screen | `/design-review` |
| Design | Clean up generic AI styling | Remove gradients, glows, emoji labels and uneven gaps | When a page looks generic | `/unslop` |
| Design | Accessibility | Contrast, tap sizes, labels, focus and alt text | After changing controls or colours | `/accessibility-check` |
| Security | Secrets | No private keys in browser code or Git | Before every push | `/security-check` |
| Security | Server prices | Server reloads prices and stock and calculates totals | After checkout changes | `/security-check` |
| Security | Supabase row-level security | Every table has policies that limit who can see or edit rows | After table or role changes | `/security-check` |
| Security | Payment verification | Server confirms the payment ID, status and amount with Khalti | After payment changes | `/security-check` |
| Quality | Feature acceptance | Try each item in the feature guide | Before finishing a feature | `/feature-check` |
| Quality | Test writing | Write tests for success, errors and past bugs | With each feature or fix | No |
| Quality | Responsive layout | Navigation and content fit phones, tablets and desktops | After every screen | `/mobile-check` |
| Quality | Performance | Use Lighthouse to find slow pages and large images | Before release | No |
| Quality | SEO and link previews | Check the title, description and shared image | Before sharing a link | No |
| Shipping | Deploy | Vercel variables, build result and PWA manifest | At release | `/deploy-check` |
| Shipping | Domain and HTTPS | The address opens securely on a phone | After DNS changes | `/deploy-check` |
| Legal basics | Privacy page | Explain what data the shop collects and why | Before collecting data | No |
| Legal basics | Terms | Match the shop's actual delivery and refund rules | Before taking orders | No |
| Legal basics | Cookie notice | Compare the notice with cookies actually used | When adding tracking or sign-in | No |

## Public skill sources

Explore [Anthropic's public skills on GitHub](https://github.com/anthropics/skills), including `frontend-design`, `webapp-testing` and `skill-creator`.
Read every downloaded skill and its scripts before use because skills can run commands.

Try the `skill-creator` approach for a job you repeat.
Describe when to use it, write a short checklist, try it on one real task and improve any unclear steps.
Save it as `.claude/skills/your-skill-name/SKILL.md` using an included skill as a template.
