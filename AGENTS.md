# Agent Workflow Guidelines

All AI coding agents working in this repository must follow these automated rules at the end of every task that modifies code, assets, or configuration.

## 1. Documentation Sync (Required After Every Change)
Before finishing any task, update all relevant files inside `docs/`:
- **`docs/about-project.md`**: Keep architecture, folder structure, tech stack, and solution details accurate if new modules, routes, or technologies are added or changed.
- **`docs/Backlog.md`**: Check off (`[x]`) newly completed features and add any newly planned or deferred tasks as unchecked (`[ ]`) items under the appropriate sprint.
- **`docs/changelog.md`**: Record every notable addition, update, or bug fix under the latest version or date heading.

## 2. Verification Before Pushing
- Run `npm run build` after code changes to verify TypeScript types and production compilation succeed cleanly before committing.
- Do **not** run automated browser QA tests or leave background dev servers running on large tasks — the repository owner prefers to test directly on live Vercel deployments and provide feedback.

## 3. Git Commit & Push Rules
After updating documentation and verifying the build, automatically stage, commit, and push all changes to GitHub (`origin main`):
- Write a **clear, natural, meaningful commit message of 2 to 6 words**.
- **Do NOT use conventional-commit prefixes or AI footprints**: never start with `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, or include colons (`:`).
- Good examples:
  - `Add project docs and agent rules`
  - `Update WhatsApp number and address`
  - `Refine 3D collar zoom lighting`
  - `Add Thawani checkout payment flow`
- Avoid examples like:
  - `feat: add project docs`
  - `fix: cart drawer z-index issue`
  - `chore: update backlog and changelog`
