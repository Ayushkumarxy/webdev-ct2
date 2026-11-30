import { useEffect, useState } from "react";
import { topics, flashcards, quiz, UNIT_META, type Unit } from "../data";
import { levelFor, resetAll, setExam, useStore } from "../store";
import { Bar, Card, Ring } from "./ui";
import type { Nav } from "./ui";
import { cn } from "../utils/cn";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function toLocalInput(ts: number) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function useReadiness() {
  const s = useStore();
  const doneP = topics.filter((t) => s.done[t.id]).length / topics.length;
  const mastered = flashcards.filter((c) => (s.cards[c.id]?.box ?? 0) >= 3).length / flashcards.length;
  const writerVals = topics.map((t) => s.writer[t.id] ?? 0);
  const writerP = writerVals.reduce((a, b) => a + b, 0) / topics.length / 100;
  const quizP = s.quizBest / 100;
  return Math.round((doneP * 0.4 + mastered * 0.3 + writerP * 0.15 + quizP * 0.15) * 100);
}

const MOTIVATION = [
  "Ek-ek topic karo, poora syllabus apne aap ho jayega. 💪",
  "Dar ko mehnat se haraao — tum kar sakte ho! 🔥",
  "Aaj ki raat ki mehnat, kal ke marks. 🎯",
  "Bhoolna normal hai — dobara yaad karna hi seekhna hai. 🧠",
  "Rungta ka topper tum bhi ban sakte ho! 👑",
];

export default function Home({ go }: { go: (n: Nav) => void }) {
  const s = useStore();
  const [now, setNow] = useState(Date.now());
  const [plan, setPlan] = useState<Record<number, boolean>>({});
  const [editing, setEditing] = useState(false);
  const ready = useReadiness();
  const lvl = levelFor(s.xp);

  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);

  const diff = s.examAt - now;
  const hh = Math.floor(Math.max(0, diff) / 3600000);
  const mm = Math.floor((Math.max(0, diff) % 3600000) / 60000);
  const ss = Math.floor((Math.max(0, diff) % 60000) / 1000);

  const hotLeft = topics.filter((t) => t.hot && !s.done[t.id]);
  const mastered = flashcards.filter((c) => (s.cards[c.id]?.box ?? 0) >= 4).length;
  const dueNow = flashcards.filter((c) => !s.cards[c.id] || s.cards[c.id].due <= now).length;

  const PLAN: { t: string; sub: string; mins: string; nav: Nav; emoji: string }[] = [
    { emoji: "⚡", t: "JS 🔥 topics padho", sub: "let/const · ES6 · array methods · events · JSON · fetch", mins: "25 min", nav: { tab: "learn" } },
    { emoji: "🎨", t: "CSS 🔥 topics padho", sub: "units · z-index · flex · grid · variables · transition · mobile-first · Bootstrap", mins: "25 min", nav: { tab: "learn" } },
    { emoji: "🧪", t: "Lab mein khud try karo", sub: "Flexbox, Grid, Array methods — haath se karo", mins: "15 min", nav: { tab: "lab" } },
    { emoji: "🃏", t: "Flashcards: sab cards ek round", sub: "Bhoolne wale cards ko baar-baar dekho", mins: "20 min", nav: { tab: "cards" } },
    { emoji: "🎯", t: "Mixed Quiz × 2", sub: "Galtiyan note karo, weak topics dobara padho", mins: "20 min", nav: { tab: "quiz" } },
    { emoji: "✍️", t: "5 topics likh ke practice", sub: "Definition + points + example code", mins: "30 min", nav: { tab: "write" } },
    { emoji: "⚡", t: "Cheat Sheet + Mnemonics fatafat", sub: "Sone se pehle ek baar", mins: "10 min", nav: { tab: "tricks" } },
    { emoji: "😴", t: "SO JAO — 6-7 ghante", sub: "Neend = memory save. Subah sirf 20 min revision.", mins: "💤", nav: { tab: "tricks" } },
  ];

  const unitStats = ([1, 2, 3, 4] as Unit[]).map((u) => {
    const list = topics.filter((t) => t.unit === u);
    const d = list.filter((t) => s.done[t.id]).length;
    return { u, d, n: list.length, pct: (d / list.length) * 100 };
  });

  return (
    <div className="fade-up space-y-5">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-5 shadow-2xl shadow-indigo-900/40 sm:p-7">
        <div className="absolute -right-10 -top-10 text-[10rem] opacity-10">🎓</div>
        <div className="relative grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/70">BCA Sem-1 · Rungta University</p>
            <h1 className="mt-1 text-2xl font-extrabold leading-tight sm:text-4xl">HTML · CSS · JavaScript — Yaad Kar Lo! 🚀</h1>
            <p className="mt-2 text-sm text-white/85">{MOTIVATION[Math.floor(now / 60000) % MOTIVATION.length]}</p>

            <div className="mt-4 inline-block rounded-2xl bg-black/25 px-4 py-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/70">⏳ Exam mein bacha hai</div>
              {diff > 0 ? (
                <div className="font-mono text-3xl font-extrabold tabular-nums sm:text-4xl">
                  {pad(hh)}:{pad(mm)}:{pad(ss)}
                </div>
              ) : (
                <div className="text-xl font-extrabold">All the best! 🍀</div>
              )}
              <button onClick={() => setEditing((v) => !v)} className="mt-1 text-[11px] text-white/70 underline">
                exam ka time badlo
              </button>
              {editing && (
                <input
                  type="datetime-local"
                  value={toLocalInput(s.examAt)}
                  onChange={(e) => e.target.value && setExam(new Date(e.target.value).getTime())}
                  className="mt-2 block rounded-lg bg-black/40 px-2 py-1 text-xs"
                />
              )}
            </div>
          </div>
          <div className="flex items-center gap-4 sm:flex-col">
            <Ring value={ready} size={110} label={<span className="text-xl">{ready}%</span>} color="#fde047" />
            <div className="text-center text-xs font-bold text-white/80">Exam Readiness</div>
          </div>
        </div>
      </div>

      {/* XP */}
      <Card>
        <div className="flex items-center justify-between text-sm">
          <b>{lvl.name}</b>
          <span className="text-slate-400">
            {s.xp} XP {lvl.next ? `· next level ${lvl.next} XP` : "· MAX 👑"}
          </span>
        </div>
        <Bar className="mt-2" value={lvl.next ? ((s.xp - lvl.base) / (lvl.next - lvl.base)) * 100 : 100} color="from-amber-400 to-pink-500" />
        <div className="mt-3 grid grid-cols-4 gap-2 text-center text-xs">
          {[
            ["🔥", s.days.length, "study din"],
            ["🍅", s.pomodoros, "pomodoro"],
            ["🃏", mastered, "cards pakke"],
            ["🎯", `${s.quizBest}%`, "best quiz"],
          ].map(([e, v, l]) => (
            <div key={String(l)} className="rounded-xl bg-white/5 py-2">
              <div className="text-lg font-extrabold">
                {e} {v}
              </div>
              <div className="text-slate-400">{l}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Units */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {unitStats.map(({ u, d, n, pct }) => (
          <button key={u} onClick={() => go({ tab: "learn" })} className="glass rounded-2xl p-4 text-left transition hover:-translate-y-1 hover:bg-white/10">
            <div className="flex items-center justify-between">
              <Ring value={pct} size={54} label={`${d}/${n}`} color={u === 1 ? "#fb923c" : u === 2 ? "#fbbf24" : u === 3 ? "#38bdf8" : "#facc15"} />
            </div>
            <div className={cn("mt-2 text-sm font-bold", UNIT_META[u].color)}>{UNIT_META[u].name}</div>
          </button>
        ))}
      </div>

      {/* Hot topics */}
      <Card>
        <h3 className="font-extrabold">🔥 Pehle ye padho — syllabus mein highlighted ({hotLeft.length} baaki)</h3>
        <p className="mb-3 text-xs text-slate-400">Tumhare syllabus mein ye yellow-highlight hain, matlab exam mein sabse zyada aane ke chance.</p>
        <div className="flex flex-wrap gap-2">
          {hotLeft.length === 0 && <span className="text-sm text-emerald-300">Wah! Saare highlighted topics complete ✅</span>}
          {hotLeft.map((t) => (
            <button key={t.id} onClick={() => go({ tab: "learn", topicId: t.id })} className="rounded-full bg-orange-500/15 px-3 py-1.5 text-xs font-semibold text-orange-200 hover:bg-orange-500/30">
              {t.emoji} {t.title.split(":")[0].split("&")[0].trim()}
            </button>
          ))}
        </div>
      </Card>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { e: "🃏", t: "Flashcards", s: `${dueNow} due`, n: "cards" as const, c: "from-indigo-500 to-violet-500" },
          { e: "🎯", t: "Quiz", s: `${quiz.length} questions`, n: "quiz" as const, c: "from-fuchsia-500 to-pink-500" },
          { e: "✍️", t: "Likh ke Yaad Karo", s: "keyword check", n: "write" as const, c: "from-emerald-500 to-teal-500" },
          { e: "🧪", t: "Lab", s: "karke seekho", n: "lab" as const, c: "from-amber-500 to-orange-500" },
        ].map((a) => (
          <button key={a.t} onClick={() => go({ tab: a.n })} className={cn("rounded-2xl bg-gradient-to-br p-4 text-left shadow-lg transition hover:-translate-y-1 active:scale-95", a.c)}>
            <div className="text-3xl">{a.e}</div>
            <div className="mt-1 font-extrabold">{a.t}</div>
            <div className="text-xs text-white/80">{a.s}</div>
          </button>
        ))}
      </div>

      {/* Battle plan */}
      <Card>
        <h3 className="font-extrabold">🗓️ Aaj raat ka Battle Plan</h3>
        <p className="mb-3 text-xs text-slate-400">Har step ke baad tick karo. Beech mein 5 min break (Pomodoro 🍅 upar header mein hai).</p>
        <div className="space-y-2">
          {PLAN.map((p, i) => (
            <div key={i} className={cn("flex items-center gap-3 rounded-xl p-3 transition", plan[i] ? "bg-emerald-500/10" : "bg-white/[0.04]")}>
              <button
                onClick={() => setPlan((o) => ({ ...o, [i]: !o[i] }))}
                className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold", plan[i] ? "border-emerald-400 bg-emerald-500 text-white" : "border-white/30")}
              >
                {plan[i] ? "✓" : ""}
              </button>
              <button onClick={() => go(p.nav)} className="min-w-0 flex-1 text-left">
                <div className={cn("text-sm font-bold", plan[i] && "line-through opacity-60")}>
                  {p.emoji} {p.t}
                </div>
                <div className="truncate text-xs text-slate-400">{p.sub}</div>
              </button>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px]">{p.mins}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="text-center">
        <button
          onClick={() => confirm("Saara progress delete ho jayega. Pakka?") && resetAll()}
          className="text-[11px] text-slate-600 hover:text-slate-400"
        >
          progress reset karo
        </button>
      </div>
    </div>
  );
}
