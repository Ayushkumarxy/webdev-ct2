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
  /** one-paragraph definition, used for the quick recap */
  gist: string;
  /** important terms that should appear in a written answer */
  keys: string[];
  blocks: CT2Block[];
}

export const SECTION_META: Record<1 | 4 | 10, { label: string; hint: string; time: string }> = {
  1: { label: "1 mark", hint: "A definition and one example · about a minute to write", time: "1 min" },
  4: { label: "4 marks", hint: "Definition, four or five points, an example or a comparison table", time: "6 min" },
  10: { label: "10 marks", hint: "Aim, program, explanation of the code, expected output and a conclusion", time: "18 min" },
};

export function outlineOf(q: CT2Q): string[] {
  return q.blocks.filter((b) => b.t === "h").map((b) => (b as { s: string }).s);
}

export function plainAnswer(q: CT2Q): string {
  return q.blocks
    .map((b) => (b.t === "table" ? b.rows.map((r) => r.join(" · ")).join("\n") : b.s))
    .join("\n\n");
}
