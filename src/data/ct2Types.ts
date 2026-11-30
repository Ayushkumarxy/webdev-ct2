export type CT2Block =
  | { t: "p"; s: string }
  | { t: "h"; s: string }
  | { t: "li"; s: string }
  | { t: "code"; s: string }
  | { t: "table"; rows: string[][] };

export interface CT2Q {
  id: string;
  no: number;
  marks: 1 | 4 | 10;
  unit: 3 | 4;
  /** question, as printed in the question bank */
  q: string;
  /** important terms that should appear in a written answer */
  keys: string[];
  blocks: CT2Block[];
}

export const SECTION_META: Record<1 | 4 | 10, { label: string; hint: string; time: string }> = {
  1: { label: "1 mark", hint: "1–2 lines + ek example", time: "1 min" },
  4: { label: "4 marks", hint: "Definition → 4–5 points → example → table", time: "6 min" },
  10: { label: "10 marks", hint: "Aim → Program → Explanation → Output → Conclusion", time: "18 min" },
};

export function outlineOf(q: CT2Q): string[] {
  return q.blocks.filter((b) => b.t === "h").map((b) => (b as { s: string }).s);
}

export function plainAnswer(q: CT2Q): string {
  return q.blocks
    .map((b) => (b.t === "table" ? b.rows.map((r) => r.join(" · ")).join("\n") : b.s))
    .join("\n\n");
}
