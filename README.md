# Web Yaad Karo 🧠

Revision app for the BCA Semester I **Web Programming** paper (Rungta International Skills University). The centre of it is the **CT-2 question bank** for Units 3 and 4.

**🔴 Live app: https://ayushkumarxy.github.io/webdev-ct2/**

## What is inside

- **CT-2 question bank** — all **60 questions** of the second class test (20 × 1 mark, 20 × 4 marks, 20 × 10 marks) with the full model answers: definitions, key points, comparison tables, complete programs and expected output.
- Three ways to revise every question:
  - **Read** — the model answer as a clean document, with numbered sections, code blocks, tables and one-tap copy or print.
  - **Recall** — a hidden answer, an optional outline of the structure, then a self-assessment (not recalled / partly / fully) that schedules the next revision.
  - **Write** — type the answer from memory; the app reports which key terms you missed and shows the model answer beside your attempt.
- **Topics** — the syllabus topic by topic (HTML, CSS, JavaScript): points, code, a memory hook and the exam answer.
- **Flashcards** — Leitner-style spaced repetition.
- **Quiz** — topic, mixed and full-set quizzes, plus a "my mistakes" mode.
- **Lab** — Flexbox, Grid, box model, units, z-index, responsive design, array methods, console and a code playground.
- **Cheat sheet** — last-minute tables, memory hooks and the rules of revision.
- Pomodoro timer, daily streak and XP.

Progress is stored in `localStorage` (key `rungta-bca-yaad-v2`).

## Stack

- React 19 + TypeScript
- Vite 7 (`vite-plugin-singlefile` produces a single `index.html`)
- Tailwind CSS 4
- State via `useSyncExternalStore` + `localStorage`

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/index.html
npm run preview
```

## Project structure

```
src/
  main.tsx, App.tsx, index.css, store.ts
  components/        # Home, Ct2, Learn, Cards, Quiz, Lab, Tricks, Pomodoro
  components/labs/   # CssLabs, JsLabs
  data/              # topics, flashcards, quiz, ct2.ts (60 model answers), ct2Types.ts
  utils/cn.ts, utils/ct2.ts
```

`src/data/ct2.ts` is generated from the question paper: each entry carries the question, marks, unit, key terms, a one-line summary and the answer as blocks (paragraph, heading, bullet, code, table).

## Deploy (GitHub Pages)

Every push to `main` deploys automatically:

`.github/workflows/deploy-pages.yml` → `npm ci` → `tsc --noEmit` → `npm run build` → upload `dist/` to Pages.

In the repository settings, **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**.
