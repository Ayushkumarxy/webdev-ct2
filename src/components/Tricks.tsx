import { useState } from "react";
import { topics, UNIT_META, type Unit } from "../data";
import { Card } from "./ui";
import type { Nav } from "./ui";
import { cn } from "../utils/cn";

type Sub = "cheat" | "mnemonics" | "science";

export default function Tricks({ go }: { go: (n: Nav) => void }) {
  const [sub, setSub] = useState<Sub>("cheat");
  return (
    <div className="rise">
      <div className="eyebrow">Last-minute revision</div>
      <h2 className="font-serif text-[26px] font-bold leading-tight">Cheat sheet</h2>
      <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink-soft">
        One page for the last ten minutes before the paper: comparison tables, memory hooks and the rules of revision.
      </p>

      <div className="mt-4 flex gap-1 rounded-[10px] border border-rule bg-card p-1">
        {(
          [
            ["cheat", "Tables"],
            ["mnemonics", "Hooks"],
            ["science", "Method"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setSub(k)}
            className={cn("flex-1 rounded-[8px] px-2 py-1.5 text-[12.5px] font-semibold transition", sub === k ? "bg-ink text-white" : "text-ink-soft hover:bg-[#f3ede0]")}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="mt-3">
        {sub === "cheat" && <Cheat />}
        {sub === "mnemonics" && <Mnemonics go={go} />}
        {sub === "science" && <Science />}
      </div>
    </div>
  );
}

function Mnemonics({ go }: { go: (n: Nav) => void }) {
  const [unit, setUnit] = useState<Unit | 0>(0);
  const [q, setQ] = useState("");
  const [hide, setHide] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const list = topics.filter((t) => (unit === 0 || t.unit === unit) && (q === "" || (t.title + t.mnemonic.line + t.mnemonic.title).toLowerCase().includes(q.toLowerCase())));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5">
        {([0, 1, 2, 3, 4] as const).map((u) => (
          <button
            key={u}
            onClick={() => setUnit(u)}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition",
              unit === u ? "border-ink bg-ink text-white" : "border-rule bg-card text-ink-soft hover:bg-[#fbf7ee]"
            )}
          >
            {u === 0 ? "All" : UNIT_META[u].short}
          </button>
        ))}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="search…"
          className="min-w-[120px] flex-1 rounded-full border border-rule bg-card px-3 py-1 text-[11.5px] outline-none focus:border-rule-strong"
        />
        <button
          onClick={() => {
            setHide((v) => !v);
            setOpen({});
          }}
          className={cn(
            "rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition",
            hide ? "border-[#e6d3a3] bg-[#fdf7e6] text-[#8a6a1f]" : "border-rule bg-card text-ink-soft"
          )}
        >
          Self-test {hide ? "on" : "off"}
        </button>
      </div>
      {hide && <p className="mt-2 rounded-[8px] bg-[#fdf7e6] p-2 text-[11.5px] text-[#8a6a1f]">Recall the hook first, then tap the card to check it.</p>}

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {list.map((t) => {
          const shown = !hide || open[t.id];
          return (
            <div key={t.id} className="card p-3.5">
              <div className="text-[10.5px] font-semibold uppercase tracking-wider text-ink-faint">{t.title}</div>
              <div className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8a6a1f]">{t.mnemonic.title}</div>
              <div onClick={() => hide && setOpen((o) => ({ ...o, [t.id]: true }))} className={cn("mt-1 transition", hide && !shown && "cursor-pointer select-none blur-[5px]")}>
                <p className="font-serif text-[15px] font-bold leading-snug">“{t.mnemonic.line}”</p>
                <p className="mt-1 text-[11.5px] leading-snug text-ink-soft">{t.mnemonic.decode}</p>
              </div>
              <button onClick={() => go({ tab: "learn", topicId: t.id })} className="mt-2 text-[11.5px] font-semibold text-pen hover:underline">
                Open the topic →
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const SCIENCE = [
  { t: "Active recall", d: "Reading feels productive but recall is what builds memory. The Recall mode in the question bank exists for exactly this reason; it is two to three times more effective than re-reading.", how: "After each answer, look away and explain it out loud for thirty seconds." },
  { t: "Spaced repetition", d: "Revise just before you would forget: 8 minutes, 90 minutes, 10 hours, one day, three days. Both the flashcards and the CT-2 queue run on this schedule.", how: "Work through 20–30 due questions a day rather than 30 new ones." },
  { t: "Mnemonics", d: "The brain stores stories and images far better than bare facts. An acronym plus one picture turns a list into a memory.", how: "LoVe HAte = Link, Visited, Hover, Active — the four pseudo-classes, in order." },
  { t: "Chunking", d: "Working memory holds four to seven items at a time, which is why every topic here is written as five to seven points.", how: "One section per sitting — never more than ten answers." },
  { t: "Interleaving", d: "Mixing topics beats studying one thing for hours, because the differences become obvious: flex against grid, let against const.", how: "Take the mixed quiz; the real paper is mixed too." },
  { t: "Feynman technique", d: "Explain the idea as if to a friend who has never coded. Every place you stall is a gap in your own understanding.", how: "Use the Write mode in CT-2 and answer in plain language." },
  { t: "Sleep", d: "Sleep is when the day's material is consolidated into long-term memory. Skipping a night can undo the revision itself.", how: "Stop by 12:30, sleep six to seven hours, revise for twenty minutes in the morning." },
  { t: "On exam day", d: "Do not start a new topic. Read the cheat sheet and clear the due questions; then spend the first five minutes reading the whole paper and answer the easy questions first.", how: "Every 10-mark answer: Aim → Program → Explanation → Output → Conclusion." },
];

function Science() {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {SCIENCE.map((s) => (
        <Card key={s.t}>
          <h3 className="font-serif text-[15.5px] font-bold">{s.t}</h3>
          <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">{s.d}</p>
          <p className="mt-2 rounded-[8px] bg-[#f7f2e6] p-2 text-[11.5px] text-ink-soft">
            <b className="text-ink">Do this:</b> {s.how}
          </p>
        </Card>
      ))}
    </div>
  );
}

const CHEAT: { title: string; rows: [string, string][] }[] = [
  { title: "CSS — position", rows: [["static", "default flow, no offset"], ["relative", "offset from its own position"], ["absolute", "nearest positioned ancestor"], ["fixed", "viewport, stays on scroll"], ["sticky", "normal until the scroll threshold"]] },
  { title: "CSS — units", rows: [["px", "fixed, absolute"], ["%", "of the parent"], ["em", "parent font-size"], ["rem", "root (html) font-size"], ["vw / vh", "1% of viewport"]] },
  { title: "Flexbox", rows: [["justify-content", "main axis"], ["align-items", "cross axis"], ["flex-direction", "row | column"], ["flex-wrap", "nowrap | wrap"], ["gap", "space between items"]] },
  { title: "Grid", rows: [["display", "grid"], ["grid-template-columns", "repeat(3, 1fr)"], ["gap", "row and column gap"], ["grid-column", "span 2"], ["fr", "fraction of free space"]] },
  { title: "Specificity", rows: [["Inline style", "1000"], ["ID #", "100"], ["Class . / :hover", "10"], ["Element / ::before", "1"], ["!important", "overrides everything"]] },
  { title: "Transition & transform", rows: [["transition", "property duration timing delay"], ["transform", "translate rotate scale skew"], ["trigger", ":hover, :focus, class change"]] },
  { title: "Bootstrap", rows: [["grid", "12 columns"], ["sm / md", "≥576 / ≥768"], ["lg / xl", "≥992 / ≥1200"], ["Tailwind", "utility-first"]] },
  { title: "var / let / const", rows: [["var", "function scope, hoisted"], ["let", "block scope, reassignable"], ["const", "block scope, no reassignment"]] },
  { title: "Array methods", rows: [["forEach", "loops, returns undefined"], ["map", "transforms, returns new array"], ["filter", "keeps matches, new array"], ["find", "returns the first match"], ["reduce", "returns one value"]] },
  { title: "Add / remove", rows: [["push / pop", "end of array"], ["unshift / shift", "start of array"], ["slice", "copy, original unchanged"], ["splice", "modifies the original"]] },
  { title: "DOM", rows: [["getElementById", "one element"], ["querySelector", "first match"], ["querySelectorAll", "all matches (NodeList)"], ["textContent / innerHTML", "text / HTML"], ["classList", "add, remove, toggle"]] },
  { title: "JSON & fetch", rows: [["JSON.stringify", "object → string"], ["JSON.parse", "string → object"], ["GET POST PUT DELETE", "Read Create Update Delete"], ["200 / 404 / 500", "OK / not found / server error"]] },
];

function Cheat() {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {CHEAT.map((c) => (
        <Card key={c.title} className="p-3.5">
          <h3 className="mb-1.5 font-serif text-[14.5px] font-bold">{c.title}</h3>
          <table className="w-full text-[11.5px]">
            <tbody>
              {c.rows.map(([a, b]) => (
                <tr key={a} className="border-t border-rule">
                  <td className="py-1 pr-2 font-mono font-semibold text-pen">{a}</td>
                  <td className="py-1 text-ink-soft">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ))}
    </div>
  );
}
