import { useSyncExternalStore } from "react";

export interface CardState {
  box: number; // 1..5 (Leitner)
  due: number; // timestamp
}

/** progress on one question of the CT-2 question bank */
export interface Ct2State {
  box: number; // 0 = never opened, 1..5 = how well it is known
  due: number; // next revision timestamp
  seen: number; // how many times revised
  writePct: number; // best keyword coverage in the writing mode
}

export interface AppState {
  done: Record<string, boolean>;
  cards: Record<string, CardState>;
  ct2: Record<string, Ct2State>;
  wrong: string[]; // quiz ids answered wrong recently
  quizBest: number;
  quizAttempts: number;
  writer: Record<string, number>;
  xp: number;
  days: string[]; // study days (YYYY-MM-DD)
  examAt: number;
  pomodoros: number;
  minutes: number;
}

const KEY = "rungta-bca-yaad-v2";

function defaultExam(): number {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(10, 0, 0, 0);
  return d.getTime();
}

const initial: AppState = {
  done: {},
  cards: {},
  ct2: {},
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
    const raw = localStorage.getItem(KEY) ?? localStorage.getItem("rungta-bca-yaad-v1");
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

function touch(s: AppState, xp = 0): AppState {
  return {
    ...s,
    xp: s.xp + xp,
    days: s.days.includes(today()) ? s.days : [...s.days, today()],
  };
}

export function addXp(n: number) {
  setState((s) => touch(s, n));
}

export function toggleDone(id: string) {
  setState((s) => {
    const nowDone = !s.done[id];
    return { ...touch(s, nowDone ? 20 : 0), done: { ...s.done, [id]: nowDone } };
  });
}

// Leitner intervals (minutes) – compressed, because the exam is close.
const INTERVALS = [0, 5, 30, 120, 480, 1440];

export function gradeCard(id: string, correct: boolean) {
  setState((s) => {
    const cur = s.cards[id] ?? { box: 1, due: 0 };
    const box = correct ? Math.min(5, cur.box + 1) : 1;
    const due = Date.now() + INTERVALS[correct ? box : 1] * 60_000;
    return { ...touch(s, correct ? 3 : 1), cards: { ...s.cards, [id]: { box, due } } };
  });
}

/** CT-2 answer recall: 0 = blank, 1 = half, 2 = full */
export function gradeCt2(id: string, level: 0 | 1 | 2) {
  const MIN = 60_000;
  setState((s) => {
    const cur = s.ct2[id] ?? { box: 0, due: 0, seen: 0, writePct: 0 };
    let box: number;
    let wait: number;
    if (level === 0) {
      box = 1;
      wait = 8 * MIN;
    } else if (level === 1) {
      box = Math.min(3, Math.max(2, cur.box + 1));
      wait = 90 * MIN;
    } else {
      box = Math.min(5, Math.max(3, cur.box + 1));
      wait = [0, 60, 240, 600, 1440, 4320][box] * MIN;
    }
    return {
      ...touch(s, level === 2 ? 10 : level === 1 ? 6 : 2),
      ct2: { ...s.ct2, [id]: { ...cur, box, due: Date.now() + wait, seen: cur.seen + 1 } },
    };
  });
}

export function recordCt2Write(id: string, pct: number) {
  setState((s) => {
    const cur = s.ct2[id] ?? { box: 0, due: 0, seen: 0, writePct: 0 };
    return { ...touch(s, Math.round(pct / 8)), ct2: { ...s.ct2, [id]: { ...cur, writePct: Math.max(cur.writePct, pct) } } };
  });
}

export function recordQuiz(score: number, total: number, wrongIds: string[], rightIds: string[]) {
  setState((s) => {
    const pct = Math.round((score / total) * 100);
    const wrong = Array.from(new Set([...s.wrong.filter((w) => !rightIds.includes(w)), ...wrongIds]));
    return {
      ...touch(s, score * 5),
      quizBest: Math.max(s.quizBest, pct),
      quizAttempts: s.quizAttempts + 1,
      wrong,
    };
  });
}

export function recordWriter(topicId: string, pct: number) {
  setState((s) => ({
    ...touch(s, Math.round(pct / 5)),
    writer: { ...s.writer, [topicId]: Math.max(s.writer[topicId] ?? 0, pct) },
  }));
}

export function addPomodoro(mins: number) {
  setState((s) => ({ ...touch(s, 25), pomodoros: s.pomodoros + 1, minutes: s.minutes + mins }));
}

export function setExam(ts: number) {
  setState((s) => ({ ...s, examAt: ts }));
}

export function resetAll() {
  setState(() => ({ ...initial, examAt: defaultExam() }));
}

export function levelFor(xp: number) {
  const levels = ["Beginner", "Learner", "Coder", "Pro", "Topper"];
  const thresholds = [0, 150, 400, 800, 1400];
  let i = 0;
  thresholds.forEach((t, idx) => {
    if (xp >= t) i = idx;
  });
  return { name: levels[i], next: thresholds[i + 1], base: thresholds[i] };
}
