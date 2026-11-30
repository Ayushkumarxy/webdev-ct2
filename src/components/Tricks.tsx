import { useState } from "react";
import { topics, UNIT_META, type Unit } from "../data";
import { Card } from "./ui";
import type { Nav } from "./ui";
import { cn } from "../utils/cn";

type Sub = "mnemonics" | "science" | "cheat";

export default function Tricks({ go }: { go: (n: Nav) => void }) {
  const [sub, setSub] = useState<Sub>("mnemonics");
  return (
    <div className="fade-up">
      <h2 className="text-2xl font-extrabold">🧠 Memory Tricks</h2>
      <p className="mb-4 text-sm text-slate-400">Mnemonics, psychology ke rules aur last-minute cheat sheet.</p>
      <div className="mb-5 flex gap-2">
        {([["mnemonics", "🪄 Mnemonics"], ["science", "🔬 Science"], ["cheat", "⚡ Cheat Sheet"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setSub(k)} className={cn("rounded-full px-4 py-2 text-xs font-bold", sub === k ? "bg-indigo-500" : "bg-white/5 hover:bg-white/10")}>
            {l}
          </button>
        ))}
      </div>
      {sub === "mnemonics" && <Mnemonics go={go} />}
      {sub === "science" && <Science />}
      {sub === "cheat" && <Cheat />}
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
      <div className="mb-3 flex flex-wrap gap-2">
        {([0, 1, 2, 3, 4] as const).map((u) => (
          <button key={u} onClick={() => setUnit(u)} className={cn("rounded-full px-3 py-1.5 text-xs font-bold", unit === u ? "bg-fuchsia-500" : "bg-white/5 hover:bg-white/10")}>
            {u === 0 ? "Sab" : UNIT_META[u].short}
          </button>
        ))}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="🔎 search…"
          className="min-w-0 flex-1 rounded-full border border-white/10 bg-black/30 px-4 py-1.5 text-xs outline-none focus:border-indigo-400"
        />
        <button onClick={() => { setHide((v) => !v); setOpen({}); }} className={cn("rounded-full px-3 py-1.5 text-xs font-bold", hide ? "bg-amber-500 text-black" : "bg-white/5")}>
          🙈 Self-test {hide ? "ON" : "OFF"}
        </button>
      </div>
      {hide && <p className="mb-3 rounded-lg bg-amber-500/10 p-2 text-xs text-amber-200">Sirf trick ka title dikh raha hai. Pehle yaad karo trick kya thi, phir card par tap karo.</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((t) => {
          const shown = !hide || open[t.id];
          return (
            <div key={t.id} className="glass rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <span className={cn("text-[11px] font-bold", UNIT_META[t.unit].color)}>
                  {t.emoji} {t.title}
                </span>
                {t.hot && <span className="text-[10px]">🔥</span>}
              </div>
              <div className="mt-2 text-xs font-bold uppercase tracking-wider text-amber-300">{t.mnemonic.title}</div>
              <div
                onClick={() => hide && setOpen((o) => ({ ...o, [t.id]: true }))}
                className={cn("mt-1 transition", hide && !shown && "cursor-pointer select-none blur-md")}
              >
                <p className="font-bold leading-snug">“{t.mnemonic.line}”</p>
                <p className="mt-1 text-xs text-slate-400">{t.mnemonic.decode}</p>
              </div>
              <button onClick={() => go({ tab: "learn", topicId: t.id })} className="mt-3 text-xs font-bold text-indigo-300 hover:text-indigo-200">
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
  { e: "🧠", t: "Active Recall", d: "Padhna nahi — bina dekhe yaad karna. Flashcards, Quiz aur 'Likh ke Check' isi ke liye hain. Ye re-reading se 2–3x zyada effective hai.", how: "Har topic ke baad kitab/screen band karo aur 1 minute bol ke explain karo." },
  { e: "⏰", t: "Spaced Repetition", d: "Bhoolne ke curve (Ebbinghaus) se bachne ke liye cheez ko badhte gaps par dohrao: 5 min → 30 min → 2 ghante → kal subah.", how: "Flashcards Leitner boxes isi se chalte hain — bhoolne wale cards baar-baar aate hain." },
  { e: "🪄", t: "Mnemonics (Yaad karne ki Tricks)", d: "Dimaag kahani aur funny pictures yaad rakhta hai, boring facts nahi. Acronym + Hindi/Hinglish line = pakka yaad.", how: "Jaise 'LoVe HAte' = Link Visited Hover Active. Trick ke saath ek ajeeb picture socho." },
  { e: "🧩", t: "Chunking", d: "Dimaag ek baar mein 4–7 cheezein rakh pata hai. Bade topic ko chhote tukdon mein baanto — isliye har topic 5–7 points mein hai.", how: "Ek baar mein sirf 1 topic. Khatam hone par hi next." },
  { e: "🔀", t: "Interleaving", d: "Ek hi topic ghanton padhne se achha hai topics mix karna. Isse dimaag differences pehchanna seekhta hai (flex vs grid, let vs const).", how: "Mixed Quiz zaroor do — exam bhi to mixed hota hai!" },
  { e: "🧑‍🏫", t: "Feynman Technique", d: "Kisi dost ko samjhane jaisa likho. Jahan atko, wahi tumhari kamzori hai.", how: "'Likh ke Yaad Karo' mein simple bhasha mein answer likho." },
  { e: "🖐️", t: "Karke Seekho (Dual Coding + Practice)", d: "Visual + haath se coding = do raaste se yaad. Lab mein sliders hilao, code tod ke dekho.", how: "Har CSS property Lab mein ek baar zaroor chalao." },
  { e: "🍅", t: "Pomodoro", d: "25 min deep focus + 5 min break. Phone dur. Break mein pani piyo, phone nahi!", how: "Home page par Pomodoro timer hai." },
  { e: "😴", t: "Neend = Memory ka Save Button", d: "Sote waqt dimaag din bhar ki cheezein long-term memory mein save karta hai. Poori raat jaagna = jo yaad kiya wo bhi gaya.", how: "Raat ko max 12:30 tak padho, 6–7 ghante soyo, subah 20 min sirf revision." },
  { e: "💪", t: "Exam se pehle: Subah ka plan", d: "Naya topic mat padho. Sirf mnemonics + flashcards + cheat sheet. Pani piyo, halka khana, 15 min pehle pahunchna.", how: "Question paper milte hi 5 min mein poora padho, aasan answers pehle likho." },
];

function Science() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {SCIENCE.map((s) => (
        <Card key={s.t}>
          <div className="text-3xl">{s.e}</div>
          <h3 className="mt-1 font-bold">{s.t}</h3>
          <p className="mt-1 text-sm text-slate-300">{s.d}</p>
          <p className="mt-2 rounded-lg bg-indigo-500/10 p-2 text-xs text-indigo-200">👉 {s.how}</p>
        </Card>
      ))}
    </div>
  );
}

const CHEAT: { title: string; rows: [string, string][] }[] = [
  { title: "CSS: position", rows: [["static", "default"], ["relative", "apni jagah se offset"], ["absolute", "nearest positioned parent"], ["fixed", "viewport, scroll par bhi"], ["sticky", "scroll tak normal, phir chipke"]] },
  { title: "CSS: units", rows: [["px", "fixed"], ["%", "parent ka"], ["em", "parent font-size"], ["rem", "root (html) font-size"], ["vw / vh", "viewport 1%"]] },
  { title: "Flexbox", rows: [["justify-content", "MAIN axis"], ["align-items", "CROSS axis"], ["flex-direction", "row | column"], ["flex-wrap", "nowrap | wrap"], ["gap", "items ke beech space"]] },
  { title: "Grid", rows: [["display", "grid"], ["grid-template-columns", "repeat(3, 1fr)"], ["gap", "row + column gap"], ["grid-column", "span 2"], ["fr", "fraction of space"]] },
  { title: "Specificity", rows: [["Inline", "1000"], ["ID #", "100"], ["Class . / :hover", "10"], ["Element / ::before", "1"], ["!important", "sabko harata hai"]] },
  { title: "Transition & Transform", rows: [["transition", "property duration timing delay"], ["transform", "translate rotate scale skew"], ["timing", "ease linear ease-in ease-out ease-in-out"]] },
  { title: "Bootstrap breakpoints", rows: [["sm", "≥576px"], ["md", "≥768px"], ["lg", "≥992px"], ["xl", "≥1200px"], ["xxl", "≥1400px"]] },
  { title: "var / let / const", rows: [["var", "function scope, hoisted, redeclare"], ["let", "block scope, reassign"], ["const", "block scope, no reassign"]] },
  { title: "Array methods", rows: [["forEach", "loop → undefined"], ["map", "transform → new array"], ["filter", "condition → new array"], ["find", "first match → item"], ["reduce", "single value"]] },
  { title: "Array add/remove", rows: [["push / pop", "end"], ["unshift / shift", "start"], ["slice", "copy part (no change)"], ["splice", "add/remove (changes)"]] },
  { title: "DOM", rows: [["getElementById", "1 element"], ["querySelector", "first match"], ["querySelectorAll", "all (NodeList)"], ["textContent / innerHTML", "text / HTML"], ["classList", "add remove toggle"]] },
  { title: "JSON & fetch", rows: [["JSON.stringify", "object → string"], ["JSON.parse", "string → object"], ["GET POST PUT DELETE", "Read Create Update Delete"], ["200 / 404 / 500", "OK / Not found / Server error"]] },
];

function Cheat() {
  return (
    <div>
      <p className="mb-3 text-sm text-slate-400">Exam se 10 minute pehle sirf ye page scroll kar lena. 📸 Screenshot bhi le sakte ho!</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CHEAT.map((c) => (
          <Card key={c.title} className="p-3">
            <h3 className="mb-2 text-sm font-extrabold text-amber-300">{c.title}</h3>
            <table className="w-full text-xs">
              <tbody>
                {c.rows.map(([a, b]) => (
                  <tr key={a} className="border-t border-white/5">
                    <td className="py-1 pr-2 font-mono font-bold text-sky-200">{a}</td>
                    <td className="py-1 text-slate-300">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        ))}
      </div>
    </div>
  );
}
