export type Unit = 1 | 2 | 3 | 4;

export interface Topic {
  id: string;
  unit: Unit;
  title: string;
  emoji: string;
  /** highlighted (high priority) in syllabus */
  hot?: boolean;
  /** one-line summary */
  hook: string;
  points: string[];
  code?: { lang: string; src: string };
  mnemonic: { title: string; line: string; decode: string };
  exam: { q: string; answer: string[]; keys: string[] };
}

export interface Flashcard {
  id: string;
  t: string; // topic id
  q: string;
  a: string;
}

export interface QuizQ {
  id: string;
  t: string;
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export const UNIT_META: Record<Unit, { name: string; short: string; color: string; grad: string }> = {
  1: { name: "Unit 1 · HTML Basics", short: "HTML-1", color: "text-orange-300", grad: "from-orange-500 to-rose-500" },
  2: { name: "Unit 2 · HTML Forms, Tables & Media", short: "HTML-2", color: "text-amber-300", grad: "from-amber-500 to-orange-500" },
  3: { name: "Unit 3 · CSS", short: "CSS", color: "text-sky-300", grad: "from-sky-500 to-indigo-500" },
  4: { name: "Unit 4 · JavaScript", short: "JS", color: "text-yellow-300", grad: "from-yellow-400 to-amber-500" },
};
