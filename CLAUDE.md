# CLAUDE.md — AI Sales Agent for E-Commerce (Interactive Presentation)

## Project Purpose

An interactive, browser-based presentation/demo (not a real .pptx file) that explains
and demonstrates the concept of an "AI Sales Agent for E-Commerce" — a chatbot-style
assistant that talks to online customers, recommends products, and handles objections.

Goal: combine a compelling business narrative with genuinely interactive, working
demos (not just slides with bullet points).

## Owner / Learning Context

Built by Zeeshan (BS Computer Science student) as a hands-on learning project.
This is a teaching project — favor clarity and simplicity over cleverness. When in
doubt, choose the simpler implementation and explain the trade-off.

## Tech Stack

- **React** (via Vite) — component-based UI, needed because many pieces of this
  presentation are interactive and share state (e.g. a budget slider changing
  which products are recommended).
- **Vite** — dev server + build tool.
- **ESLint** — linting (chosen over Oxlint for wider community/tutorial support).
- **Plain JavaScript** (not TypeScript) — kept simple for now; can be revisited later.
- **No backend, no database, no external APIs.** All "AI" behavior and product data
  is mocked/hardcoded in JavaScript. This is intentional — do not introduce a
  backend, server, or real AI API calls unless explicitly asked.

## Project Structure

Standard Vite + React layout:
```
ai-sales-agent/
├── CLAUDE.md
├── README.md
├── package.json
├── .gitignore
├── index.html
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── components/   (to be added as we build sections)
│   ├── data/          (to be added — mock product data)
│   └── ...
```

## Coding Conventions

- Functional React components with hooks (no class components).
- Keep components small and focused (one section/feature per component).
- Comment non-obvious logic, especially recommendation/matching logic.
- No unnecessary dependencies — check with Zeeshan before adding new npm packages.

## Git Conventions

- Commit at meaningful milestones, not every tiny change.
- Commit messages describe *what* changed, e.g.
  `"Add budget slider with live product filtering"`.
- `node_modules/` is gitignored — never track it.

## Roadmap / Milestones

1. ✅ Environment ready (Node, npm, Git, Claude Code all confirmed working)
2. ✅ Project scaffolded (Vite + React + ESLint), first commit made
3. ✅ Basic presentation skeleton — navigation + "Problem" section
4. ✅ AI conversation simulation (clickable customer choices)
5. ✅ Recommendation engine + budget slider
6. ⬜ Objection handling demo
7. ⬜ Sales funnel + business impact charts
8. ⬜ Visual polish / design system
9. ⬜ Testing, GitHub push, deployment

## Key Decisions Made So Far

- Web-based interactive app instead of real PowerPoint, because PowerPoint can't
  run the custom logic (sliders driving live recommendations, etc.) this project needs.
- React + Vite chosen over plain HTML/CSS/JS for maintainability as interactive
  pieces multiply.
- No backend/API integration in this phase — everything is mock data. A real
  backend or AI API is a possible *future* phase, not part of the current scope.

## Autonomy & Approval Rules

Once a phase/task is described, Claude Code may create/edit project files and run
standard dev commands (`npm run dev`, `npm run lint`, `git add`, `git commit`)
without asking for per-step confirmation.

However, Claude Code MUST stop and ask before:
- Installing any new npm package or dependency not already in `package.json`
- Installing or downloading any browser automation tool (Playwright, Puppeteer,
  Chromium binaries, etc.) — UI verification is done manually by the human in
  the browser, not via automated testing tools
- Deleting any file or folder outside of `node_modules` or temp/scratch directories
- Running `git push` or touching any GitHub/remote configuration
- Any action that installs software, costs money, or is hard to reverse

## Notes for Future Sessions

- Zeeshan is learning Git/CLI/React from the ground up — explain new tools/commands
  before using them, one step at a time, and confirm results before moving on.
- Keep explanations proportional to the current task; don't front-load theory.
