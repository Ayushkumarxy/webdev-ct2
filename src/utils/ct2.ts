import { ct2Questions } from "../data/ct2";
import type { CT2Q } from "../data/ct2Types";
import type { AppState } from "../store";

export const ALL_CT2 = ct2Questions;

export function inSection(marks: 1 | 4 | 10): CT2Q[] {
  return ct2Questions.filter((q) => q.marks === marks);
}

export function statusOf(box: number): "new" | "half" | "solid" {
  if (!box) return "new";
  return box >= 3 ? "solid" : "half";
}

export const STATUS_TEXT: Record<"new" | "half" | "solid", string> = {
  new: "New",
  half: "In progress",
  solid: "Mastered",
};

export function dueQuestions(s: AppState, list: CT2Q[] = ct2Questions, now = Date.now()): CT2Q[] {
  return list
    .filter((q) => {
      const st = s.ct2[q.id];
      return !st || st.box === 0 || st.due <= now;
    })
    .sort((a, b) => {
      const ba = s.ct2[a.id]?.box ?? 0;
      const bb = s.ct2[b.id]?.box ?? 0;
      if (ba !== bb) return ba - bb;
      return (s.ct2[a.id]?.due ?? 0) - (s.ct2[b.id]?.due ?? 0);
    });
}

export function packedCount(s: AppState, list: CT2Q[] = ct2Questions): number {
  return list.filter((q) => (s.ct2[q.id]?.box ?? 0) >= 3).length;
}

export function keyHits(text: string, keys: string[]): { hit: string[]; miss: string[] } {
  const low = text.toLowerCase();
  const hit: string[] = [];
  const miss: string[] = [];
  keys.forEach((k) => (low.includes(k.toLowerCase()) ? hit : miss).push(k));
  return { hit, miss };
}

export function readingMinutes(q: CT2Q): number {
  const words = q.blocks.reduce((n, b) => n + ("s" in b ? b.s.split(/\s+/).length : 4), 0);
  return Math.max(1, Math.round(words / 190));
}
