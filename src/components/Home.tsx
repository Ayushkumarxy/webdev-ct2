import { useEffect, useState } from "react";
import { flashcards, quiz, topics } from "../data";
import { levelFor, resetAll, setExam, useStore } from "../store";
import { dueQuestions, inSection, packedCount } from "../utils/ct2";
import { Bar } from "./ui";
import type { Nav } from "./ui";
import { cn } from "../utils/cn";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function toLocalInput(ts: number) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function greeting(h: number) {
  if (h < 5) return "Raat ka waqt";
  if (h < 12) return "Subah";
  if (h < 17) return "Dopahar";
  if (h < 21) return "Shaam";
  return "Raat";
}

export default function Home({ go }: { go: (n: Nav) => void }) {
  const s = useStore();
  const [now, setNow] = useState(Date.now());
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);

  const diff = s.examAt - now;
  const days = Math.floor(Math.max(0, diff) / 86400000);
  const hh = Math.floor((Math.max(0, diff) % 86400000) / 3600000);
  const mm = Math.floor((Math.max(0, diff) % 3600000) / 60000);
  const ss = Math.floor((Math.max(0, diff) % 60000) / 1000);

  const due = dueQuestions(s).length;
  const started = Object.values(s.ct2).some((c) => c.seen > 0);
  const packed = packedCount(s);
  const lvl = levelFor(s.xp);
  const cardsDue = flashcards.filter((c) => !s.cards[c.id] || s.cards[c.id].due <= now).length;
  const mastered = flashcards.filter((c) => (s.cards[c.id]?.box ?? 0) >= 4).length;
  const nextSection = ([1, 4, 10] as const).find((m) => packedCount(s, inSection(m)) < 20) ?? 10;

  const plan: { t: string; d: string; nav: Nav; tag: string }[] = [
    {
      t: !started ? "1-mark answers padho" : due > 0 ? `${Math.min(due, 12)} due questions — recall` : "Naya section kholo",
      d: !started ? "Pehle 1-mark ke 10 answers padho — 10 minute mein ho jayenge." : "Bina dekhe answer bolo, phir model answer se milaao.",
      nav: due > 0 ? { tab: "ct2", ct2: { queue: true } } : { tab: "ct2", ct2: { marks: nextSection } },
      tag: "25 min",
    },
    {
      t: "Do answer likh ke check karo",
      d: "Keyword coverage se pata chalega kya chhoot raha hai.",
      nav: { tab: "ct2", ct2: { marks: 4 } },
      tag: "15 min",
    },
    {
      t: cardsDue > 0 ? `${Math.min(cardsDue, 25)} flashcards revise` : "Cheat sheet ek baar padho",
      d: cardsDue > 0 ? "Spaced repetition — jo bhool gaye wo pehle aayenge." : "Sone se pehle sirf table aur formulas.",
      nav: cardsDue > 0 ? { tab: "cards" } : { tab: "tricks" },
      tag: "10 min",
    },
  ];

  return (
    <div className="rise space-y-4">
      {/* top */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">
            {greeting(new Date(now).getHours())} · {new Date(now).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" })}
          </div>
          <h1 className="mt-1 font-serif text-[27px] font-bold leading-tight tracking-tight sm:text-[34px]">
            Aaj thoda <span className="mark">yaad</span> kar lein?
          </h1>
          <p className="mt-1 text-[13.5px] text-ink-soft">
            {started
              ? `CT-2 ke 60 questions mein se ${packed} pakke hain, ${due} abhi revise karne layak.`
              : "CT-2 ke 60 solved questions taiyaar hain — pehle 1-mark section, phir 4 aur 10."}
          </p>
        </div>

        <div className="rounded-[12px] border border-rule bg-card px-3.5 py-2.5">
          <div className="eyebrow">Exam in</div>
          {diff > 0 ? (
            <div className="font-mono text-[19px] font-bold tabular text-ink">
              {days > 0 && <span>{days}d </span>}
              {pad(hh)}:{pad(mm)}:{pad(ss)}
            </div>
          ) : (
            <div className="font-serif text-[16px] font-bold">All the best</div>
          )}
          <button onClick={() => setEditing((v) => !v)} className="text-[10.5px] text-ink-faint underline decoration-dotted">
            time badlo
          </button>
          {editing && (
            <input
              type="datetime-local"
              value={toLocalInput(s.examAt)}
              onChange={(e) => e.target.value && setExam(new Date(e.target.value).getTime())}
              className="mt-1.5 block w-full rounded border border-rule bg-[#fdfaf2] px-1.5 py-1 text-[11px]"
            />
          )}
        </div>
      </div>

      {/* primary */}
      <div className="card overflow-hidden">
        <div className="grid sm:grid-cols-[1.4fr_1fr]">
          <div className="p-4 sm:p-5">
            <div className="eyebrow">Sabse pehle</div>
            <h2 className="mt-1 font-serif text-[21px] font-bold leading-tight">
              {!started ? "Pehle 1-mark section kholo" : due > 0 ? "Revision queue shuru karo" : "Sab due clear hai — naya section kholo"}
            </h2>
            <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-ink-soft">
              Active recall: pehle khud answer socho, phir model answer kholo. Padhne se zyada faayda khud ko test karne mein hai.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={() => go({ tab: "ct2", ct2: !started ? { marks: 1 } : due > 0 ? { queue: true } : { marks: nextSection } })}
                className="rounded-[10px] bg-ink px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#2a3548] active:scale-[0.99]"
              >
                {!started ? "1-mark questions se shuru karo" : due > 0 ? `Revision shuru karo (${due})` : "Question bank kholo"} →
              </button>
              <button
                onClick={() => go({ tab: "ct2" })}
                className="rounded-[10px] border border-rule-strong bg-card px-3.5 py-2.5 text-[13px] font-semibold text-ink-soft hover:bg-[#fbf7ee]"
              >
                Poore 60 questions
              </button>
            </div>
          </div>
          <div className="border-t border-rule bg-[#fbf7ee] p-4 sm:border-l sm:border-t-0">
            <div className="eyebrow">Section wise</div>
            <div className="mt-2 space-y-2.5">
              {([1, 4, 10] as const).map((m) => {
                const list = inSection(m);
                const d = packedCount(s, list);
                return (
                  <button key={m} onClick={() => go({ tab: "ct2", ct2: { marks: m } })} className="block w-full text-left">
                    <div className="flex items-baseline justify-between text-[12px]">
                      <span className="font-semibold">
                        {m} mark <span className="font-normal text-ink-faint">({list.length})</span>
                      </span>
                      <span className="font-mono text-[11px] text-ink-faint tabular">{d}/{list.length}</span>
                    </div>
                    <Bar value={(d / list.length) * 100} className="mt-1" color={m === 1 ? "var(--color-pen)" : m === 4 ? "#0f766e" : "#b45309"} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* plan */}
      <div className="card p-4 sm:p-5">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-serif text-[18px] font-bold">Aaj ka plan</h2>
          <span className="text-[11.5px] text-ink-faint">~50 min · Pomodoro use karo</span>
        </div>
        <div className="divide-y divide-rule">
          {plan.map((p, i) => (
            <button key={i} onClick={() => go(p.nav)} className="flex w-full items-start gap-3 py-2.5 text-left group">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-rule-strong text-[10.5px] font-bold text-ink-faint">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] font-semibold leading-snug group-hover:underline">{p.t}</span>
                <span className="mt-0.5 block text-[12px] leading-snug text-ink-soft">{p.d}</span>
              </span>
              <span className="mt-0.5 shrink-0 rounded-full bg-[#f3ecdd] px-2 py-0.5 text-[10.5px] text-ink-soft">{p.tag}</span>
            </button>
          ))}
        </div>
      </div>

      {/* quick links */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { t: "Padho", d: `${topics.filter((x) => s.done[x.id]).length}/${topics.length} topics`, nav: { tab: "learn" as const } },
          { t: "Flashcards", d: `${cardsDue} due · ${mastered} pakke`, nav: { tab: "cards" as const } },
          { t: "Quiz", d: `best ${s.quizBest}% · ${quiz.length} Qs`, nav: { tab: "quiz" as const } },
          { t: "Lab", d: "haath se try karo", nav: { tab: "lab" as const } },
        ].map((a) => (
          <button key={a.t} onClick={() => go(a.nav)} className="card p-3.5 text-left transition hover:-translate-y-0.5 hover:bg-[#fbf7ee]">
            <div className="font-serif text-[15px] font-bold">{a.t}</div>
            <div className="mt-0.5 text-[11.5px] text-ink-faint">{a.d}</div>
          </button>
        ))}
      </div>

      {/* stats */}
      <div className="card grid grid-cols-2 divide-rule sm:grid-cols-4 sm:divide-x">
        {[
          [s.days.length, "study din"],
          [s.pomodoros, "pomodoro"],
          [`${s.xp}`, "XP"],
          [`${lvl.name}`, "level"],
        ].map(([v, l], i) => (
          <div key={String(l)} className={cn("px-4 py-3 text-center", i < 2 && "border-b border-rule sm:border-b-0")}>
            <div className="font-serif text-[20px] font-bold tabular">{v}</div>
            <div className="text-[11px] text-ink-faint">{l}</div>
          </div>
        ))}
      </div>

      <div className="pb-2 text-center">
        <button
          onClick={() => confirm("Saara progress delete ho jayega. Pakka?") && resetAll()}
          className="text-[11px] text-ink-faint underline decoration-dotted hover:text-ink-soft"
        >
          progress reset karo
        </button>
      </div>
    </div>
  );
}
