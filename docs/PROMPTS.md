# Mini Shop prompt book

## What makes a good prompt

Write in your own words. Replace each `<placeholder>` with your details. Remove the brackets. Use the [workflow](WORKFLOW.md) for sign-in and the order of work.

- **Goal** — What should your buyer be able to do?
- **Context** — Give the issue number, file names and feature guide.
- **Limits** — One small step, phone first. Ask before adding packages.
- **Done when** — Say what you will see or test.
- **Plan first** — Ask to see the plan and commands. Make Claude wait for your yes.

**Bad example**

> For issue #2, make `<shop name>` better. Show me the plan and commands first and wait for my yes.

What should change? How will you test it? The next prompt answers both questions.

**Good example**

> For issue #2, use docs/features/catalog.md and my products in docs/CONTEXT.md. Show the NPR price on each `<product>` card. At 360 px I should see the whole price without scrolling sideways. Do only this step, phone first. Ask before adding packages. Show me the plan and commands first and wait for my yes.

GitHub gives each issue a number. In steps 1 and 2 the numbers are guesses. Use the numbers Claude reports from GitHub after creation. A pull request (PR) has its own number. Never share passwords, keys or private files.

## 1. Set up the board and first issues

Give your shop a list of tasks you can test.

> Set up a Mini Shop board for `<shop name>` in `<owner/repo>`. My buyers are `<buyers>`. I sell `<three products and NPR prices>`. My special feature is `<feature>`. Start with planning (maybe issue #1), then catalogue, phone, cart and my feature. Draft five issues with Done when tests. Assign them to me, put them in Todo and show the real numbers. Show me the plan and commands first and wait for my yes.

**Claude should** check for existing work, link the board and show the five cards.

**YOU check before saying yes** that the account, repo, prices and tests are yours. Look for Todo, In Progress, Review and Done.

**Make it your own** by saying who buys your product and why.

## 2. Add a new task

Use this only when your idea has no issue yet.

> Add a task for `<shop name>` so `<buyer>` can `<action>`. It might be issue #6. Check for duplicates first. Include a Done when test for `<expected result>`. Assign it to me, add it to Todo and tell me the actual number. Show me the plan and commands first and wait for my yes.

**Claude should** search open and closed issues, then draft one task and return its link.

**YOU check before saying yes** that this is new and you can repeat the test.

**Make it your own** by giving a price limit, such as tea under NPR 500.

## 3. Start a task

Keep each task on its own branch so your changes stay together.

> Start issue #1 for `<shop name>`. Read its checklist and `<guide>`. Start or reuse its task branch and move the card to In Progress. Plan just the first small step. Name the files and one test. Do not edit yet. Show me the plan and commands first and wait for my yes.

**Claude should** check for unsaved work, confirm the branch and draft a progress report.

**YOU check before saying yes** that the title matches the number and the branch starts with task/1- for issue #1.

**Make it your own** by using STUDENT_SETUP.md for planning or docs/features/catalog.md for the catalogue.

## 4. Build one small step

Make one change you can check straight away.

> For issue #2, read docs/features/catalog.md and docs/CONTEXT.md. Build only `<one small change>` for `<product>`, phone first. At 360 px I should see `<result>`. Ask before installing packages. Show me the plan and commands first and wait for my yes. Then show what changed and how to test it.

**Claude should** change only agreed files and show the test result or say what is still untested.

**YOU check before saying yes** that the change fits one checklist item. Test at 360, 412, 768 and 1024 px and on your phone. Save screenshots.

**Make it your own** by trying one product card before the whole grid.

## 5. Fix a bug you saw

Give Claude enough detail to repeat the problem.

> In issue #2, on `<phone model>` at `<width>` px, I `<steps I took>` with `<product>`. I expected `<result>`, but `<what happened>`. Repeat the bug, suggest one small fix and run the same test again. Show me the plan and commands first and wait for my yes.

**Claude should** explain the likely cause, change one thing and compare before and after.

**YOU check before saying yes** that Claude understood your steps. Repeat them on the same phone and check the other widths too.

**Make it your own** by quoting the exact wrong price or button text.

## 6. Finish a task

Ask a classmate to check your work in a pull request.

> Finish issue #2 for `<shop name>`. Check each Done when test against `<evidence>`. Build if there is an app. Run the security check before committing and before pushing. Commit only my task files, push the branch, open or update the PR with Closes #2, request review from `<username>` and move the card to Review. Show me the plan and commands first and wait for my yes.

**Claude should** flag missing proof, stop on failures and show the PR link and review report.

**YOU check before saying yes** that the files, commit message, evidence, issue number and reviewer are right. Keep secrets out.

**Make it your own** by linking your screenshots or naming the plan files you checked.

## 7. Review a classmate's PR

Work in your copy of your classmate's repository. Test the change yourself.

> Help me review PR #7 for issue #2 in `<owner/repo>`. Compare the files with `<guide>` and the issue tests. Help me test this version and draft comments only. Show me the plan and commands first and wait for my yes.

**Claude should** check the author and version, look for unsafe changes and guide your tests.

**YOU check before saying yes** that it is your classmate's PR and your own work is saved. Submit your own review on GitHub. Request fixes if needed. Only the human reviewer approves and merges the version they tested.

**Make it your own** by including what you tapped and what you saw.

## 8. After merge

As the author, leave a record of what reached main.

> For `<shop name>`, check that PR #7 for issue #2 was merged into main. Update my local main. Draft a DONE comment with the full merge commit ID, `<evidence>` and the PR link. Post it once, check the issue is closed and move its card to Done. Show me the plan and commands first and wait for my yes.

**Claude should** verify the merge ID, show the report and return the issue and board links.

**YOU check before saying yes** that the ID matches the merged PR, the report says done and the tests are true.

**Make it your own** by naming the phone you tested on.

## 9. Explain something you do not understand

Pause at any point to learn before continuing.

> In issue #2 for `<shop name>`, explain `<line or term>` in `<file>` using `<product>` as an example. Use plain English and ask me one question to check my understanding. Change nothing. Show me the plan and commands first and wait for my yes.

**Claude should** explain what happens with your example without changing files.

**YOU check before saying yes** that Claude will only read. Try explaining it back.

**Make it your own** by saying which part you already understand.

## 10. Go back to the last commit safely

Undo a local edit while keeping a way to recover it.

> On issue #2 for `<shop name>`, I want `<file>` back as it was at the last commit. Show my unsaved changes. Back up my edits first and explain how to recover them. Restore only that file. Leave other work and GitHub alone. Show me the plan and commands first and wait for my yes.

**Claude should** check the branch, show what would change, verify the backup and stop if anything is unclear.

**YOU check before saying yes** that the file and commit are right. Check the backup before allowing the restore. Test again afterwards.

**Make it your own** by naming any edits you want to keep. If you want only part undone, ask for a smaller fix.
