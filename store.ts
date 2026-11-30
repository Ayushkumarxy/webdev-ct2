import { useSyncExternalStore } from "react";

export interface CardState {
  box: number; // 1..5 (Leitner)
  due: number; // timestamp
}

export interface AppState {
  done: Record<string, boolean>;
  cards: Record<string, CardState>;
  wrong: string[]; // quiz ids answered wrong recently
  quizBest: number;
  quizAttempts: number;
  writer: Record<string, number>; // topicId -> best % coverage
  xp: number;
  days: string[]; // study days (YYYY-MM-DD)
  examAt: number;
  pomodoros: number;
  minutes: number;
}

const KEY = "rungta-bca-yaad-v1";

function defaultExam(): number {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(10, 0, 0, 0);
  return d.getTime();
}

const initial: AppState = {
  done: {},
  cards: {},
  wrong: [],
  quizBest: 0,
  quizAttempts: 0,
  writer: {},
  xp: 0,
  days: [],
  examAt: defaultExam(),
  pomodoros: 0,
  minutes: 0,
};

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...initial, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return initial;
}

let state: AppState = load();
const listeners = new Set<() => void>();

export function setState(fn: (s: AppState) => AppState) {
  state = fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function useStore(): AppState {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state
  );
}

const today = () => new Date().toISOString().slice(0, 10);

export function addXp(n: number) {
  setState((s) => ({
    ...s,
    xp: s.xp + n,
    days: s.days.includes(today()) ? s.days : [...s.days, today()],
  }));
}

export function toggleDone(id: string) {
  setState((s) => {
    const nowDone = !s.done[id];
    return {
      ...s,
      done: { ...s.done, [id]: nowDone },
      xp: s.xp + (nowDone ? 20 : 0),
      days: s.days.includes(today()) ? s.days : [...s.days, today()],
    };
  });
}

// Leitner intervals (minutes) – compressed for exam-tomorrow cramming
const INTERVALS = [0, 5, 30, 120, 480, 1440];

export function gradeCard(id: string, correct: boolean) {
  setState((s) => {
    const cur = s.cards[id] ?? { box: 1, due: 0 };
    const box = correct ? Math.min(5, cur.box + 1) : 1;
    const due = Date.now() + INTERVALS[correct ? box : 1] * 60_000;
    return {
      ...s,
      cards: { ...s.cards, [id]: { box, due } },
      xp: s.xp + (correct ? 3 : 1),
      days: s.days.includes(today()) ? s.days : [...s.days, today()],
    };
  });
}

export function recordQuiz(score: number, total: number, wrongIds: string[], rightIds: string[]) {
  setState((s) => {
    const pct = Math.round((score / total) * 100);
    const wrong = Array.from(new Set([...s.wrong.filter((w) => !rightIds.includes(w)), ...wrongIds]));
    return {
      ...s,
      quizBest: Math.max(s.quizBest, pct),
      quizAttempts: s.quizAttempts + 1,
      wrong,
      xp: s.xp + score * 5,
      days: s.days.includes(today()) ? s.days : [...s.days, today()],
    };
  });
}

export function recordWriter(topicId: string, pct: number) {
  setState((s) => ({
    ...s,
    writer: { ...s.writer, [topicId]: Math.max(s.writer[topicId] ?? 0, pct) },
    xp: s.xp + Math.round(pct / 5),
    days: s.days.includes(today()) ? s.days : [...s.days, today()],
  }));
}

export function addPomodoro(mins: number) {
  setState((s) => ({ ...s, pomodoros: s.pomodoros + 1, minutes: s.minutes + mins, xp: s.xp + 25 }));
}

export function setExam(ts: number) {
  setState((s) => ({ ...s, examAt: ts }));
}

export function resetAll() {
  setState(() => ({ ...initial, examAt: defaultExam() }));
}

export function levelFor(xp: number) {
  const levels = ["Beginner 🐣", "Learner 📘", "Coder 💻", "Pro 🔥", "Topper 👑"];
  const thresholds = [0, 150, 400, 800, 1400];
  let i = 0;
  thresholds.forEach((t, idx) => {
    if (xp >= t) i = idx;
  });
  const next = thresholds[i + 1];
  return { name: levels[i], next, base: thresholds[i] };
}
