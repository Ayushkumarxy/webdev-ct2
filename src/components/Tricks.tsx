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
        Exam se 10 minute pehle sirf ye page. Tables, tricks aur memory rules — sab ek jagah. Screenshot le lo.
      </p>

      <div className="mt-4 flex gap-1 rounded-[10px] border border-rule bg-card p-1">
        {(
          [
            ["cheat", "Tables"],
            ["mnemonics", "Tricks"],
            ["science", "Memory rules"],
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
            {u === 0 ? "Sab" : UNIT_META[u].short}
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
      {hide && <p className="mt-2 rounded-[8px] bg-[#fdf7e6] p-2 text-[11.5px] text-[#8a6a1f]">Pehle trick yaad karo, phir card par tap karo.</p>}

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
                Topic padho →
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const SCIENCE = [
  { t: "Active recall", d: "Padhna nahi — bina dekhe yaad karna. Question bank ka 'Yaad karo' mode isi ke liye hai. Ye re-reading se 2–3x zyada effective hai.", how: "Har answer ke baad screen se nazar hatao aur 30 second bol ke explain karo." },
  { t: "Spaced repetition", d: "Bhoolne se pehle dohrao: 8 min → 90 min → 10 ghante → kal → 3 din. Flashcards aur CT-2 queue dono isi par chalte hain.", how: "Roz 20–30 due questions — naye 30 se zyada faayda." },
  { t: "Mnemonics", d: "Dimaag kahani aur picture yaad rakhta hai, boring facts nahi. Acronym + Hinglish line = pakka yaad.", how: "Jaise LoVe HAte = Link Visited Hover Active." },
  { t: "Chunking", d: "Dimaag ek baar mein 4–7 cheezein rakhta hai. Isliye har topic 5–7 points mein banta hai.", how: "Ek baithak mein ek section — 10 answers se zyada nahi." },
  { t: "Interleaving", d: "Ek hi cheez ghanton padhne se achha topics mix karna. Isse differences clear hote hain (flex vs grid, let vs const).", how: "Mixed quiz do — exam bhi mixed hota hai." },
  { t: "Feynman technique", d: "Kisi dost ko samjhane jaisa likho. Jahan atko, wahi tumhari kamzori hai.", how: "CT-2 ke 'Likho' mode mein simple bhasha mein answer likho." },
  { t: "Neend", d: "Sote waqt dimaag din bhar ki cheezein long-term memory mein save karta hai. Poori raat jaagna = jo yaad kiya wo bhi gaya.", how: "Raat 12:30 tak padho, 6–7 ghante soyo, subah 20 min revision." },
  { t: "Exam ke din", d: "Naya topic mat padho. Sirf cheat sheet + due questions. Paper milte hi 5 min mein poora padho, aasan answers pehle likho.", how: "Har 10-mark answer: Aim → Program → Explanation → Output → Conclusion." },
];

function Science() {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {SCIENCE.map((s) => (
        <Card key={s.t}>
          <h3 className="font-serif text-[15.5px] font-bold">{s.t}</h3>
          <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">{s.d}</p>
          <p className="mt-2 rounded-[8px] bg-[#f7f2e6] p-2 text-[11.5px] text-ink-soft">
            <b className="text-ink">Karo:</b> {s.how}
          </p>
        </Card>
      ))}
    </div>
  );
}

const CHEAT: { title: string; rows: [string, string][] }[] = [
  { title: "CSS — position", rows: [["static", "default"], ["relative", "apni jagah se offset"], ["absolute", "nearest positioned parent"], ["fixed", "viewport, scroll par bhi"], ["sticky", "scroll tak normal, phir chipke"]] },
  { title: "CSS — units", rows: [["px", "fixed"], ["%", "parent ka"], ["em", "parent font-size"], ["rem", "root (html) font-size"], ["vw / vh", "viewport 1%"]] },
  { title: "Flexbox", rows: [["justify-content", "main axis"], ["align-items", "cross axis"], ["flex-direction", "row | column"], ["flex-wrap", "nowrap | wrap"], ["gap", "items ke beech space"]] },
  { title: "Grid", rows: [["display", "grid"], ["grid-template-columns", "repeat(3, 1fr)"], ["gap", "row + column gap"], ["grid-column", "span 2"], ["fr", "fraction of space"]] },
  { title: "Specificity", rows: [["Inline", "1000"], ["ID #", "100"], ["Class . / :hover", "10"], ["Element / ::before", "1"], ["!important", "sabko harata hai"]] },
  { title: "Transition & transform", rows: [["transition", "property duration timing delay"], ["transform", "translate rotate scale skew"], ["trigger", ":hover, :focus, class change"]] },
  { title: "Bootstrap", rows: [["grid", "12 columns"], ["sm / md", "≥576 / ≥768"], ["lg / xl", "≥992 / ≥1200"], ["Tailwind", "utility-first"]] },
  { title: "var / let / const", rows: [["var", "function scope, hoisted"], ["let", "block scope, reassign"], ["const", "block scope, no reassign"]] },
  { title: "Array methods", rows: [["forEach", "loop → undefined"], ["map", "transform → new array"], ["filter", "condition → new array"], ["find", "first match → item"], ["reduce", "single value"]] },
  { title: "Add / remove", rows: [["push / pop", "end"], ["unshift / shift", "start"], ["slice", "copy (no change)"], ["splice", "changes original"]] },
  { title: "DOM", rows: [["getElementById", "1 element"], ["querySelector", "first match"], ["querySelectorAll", "all (NodeList)"], ["textContent / innerHTML", "text / HTML"], ["classList", "add remove toggle"]] },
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
