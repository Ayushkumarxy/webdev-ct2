# Web Yaad Karo 🧠

BCA (Rungta University) ke liye **HTML, CSS aur JavaScript** exam prep app — padho, flashcards se yaad karo, quiz do, code lab me practice karo aur Pomodoro timer se focus rakho.

**🔴 Live app: https://ayushkumarxy.github.io/webdev-ct2/**

## Stack

- React 19 + TypeScript
- Vite 7 (`vite-plugin-singlefile` se build ek hi `index.html` me aata hai)
- Tailwind CSS 4
- State `useSyncExternalStore` + `localStorage` me save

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
  components/        # tabs: Home, Learn, Cards, Quiz, Lab, Writer, Tricks, Pomodoro
  components/labs/   # CssLabs, JsLabs
  data/              # topics + question banks
  utils/cn.ts
```

## Deploy (GitHub Pages)

Har push par `main` branch se automatic deploy hota hai:

`.github/workflows/deploy-pages.yml` → `npm ci` → `tsc --noEmit` → `npm run build` → Pages par `dist/` upload.

Repo settings me **Settings → Pages → Build and deployment → Source: GitHub Actions** hona chahiye.
