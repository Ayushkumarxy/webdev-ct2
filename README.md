# Web Yaad Karo 🧠

BCA (Rungta University) **Web Programming** exam prep — ab **CT-2 question bank** ke saath.

**🔴 Live app: https://ayushkumarxy.github.io/webdev-ct2/**

## Kya hai isme

- **CT-2 question bank** — Units 3 & 4 ke **60 questions** (20 × 1 mark, 20 × 4 mark, 20 × 10 mark) poore model answers ke saath: definitions, points, comparison tables, runnable programs aur expected output.
- Har question ke teen modes:
  - **Padho** — model answer, saaf typography mein (tables + code blocks).
  - **Yaad karo** — pehle bina dekhe socho, phir answer kholo aur apne aap ko grade karo (yaad nahi / aadha / pura). Spaced revision queue isi se banti hai.
  - **Likho** — bina dekhe answer likho, app keyword coverage batata hai aur model answer se milaata hai.
- **Padho** — syllabus topics (HTML, CSS, JS) points, code, mnemonic aur exam answer ke saath.
- **Flashcards** — Leitner spaced repetition.
- **Quiz** — topic/mixed/marathon quizzes + "meri galtiyan" mode.
- **Lab** — Flexbox, Grid, box model, units, z-index, responsive, array methods, console aur code playground.
- **Cheat sheet** — last-minute tables, tricks aur memory rules.
- Pomodoro timer, streak aur XP.

Progress `localStorage` mein rehta hai (key: `rungta-bca-yaad-v2`).

## Stack

- React 19 + TypeScript
- Vite 7 (`vite-plugin-singlefile` se build ek hi `index.html` me aata hai)
- Tailwind CSS 4
- State `useSyncExternalStore` + `localStorage`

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
  components/        # tabs: Home, Ct2, Learn, Cards, Quiz, Lab, Tricks, Pomodoro
  components/labs/   # CssLabs, JsLabs
  data/              # topics, question banks, ct2.ts (60 model answers), ct2Types.ts
  utils/cn.ts, utils/ct2.ts
```

`src/data/ct2.ts` CT-2 answer key se generate kiya gaya hai (question, marks, unit, key terms aur answer blocks — paragraph, heading, bullet, code, table).

## Deploy (GitHub Pages)

Har push par `main` branch se automatic deploy hota hai:

`.github/workflows/deploy-pages.yml` → `npm ci` → `tsc --noEmit` → `npm run build` → Pages par `dist/` upload.

Repo settings me **Settings → Pages → Build and deployment → Source: GitHub Actions** hona chahiye.
