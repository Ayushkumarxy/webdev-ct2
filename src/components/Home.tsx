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
  const packed = packedCount(s);
  const studied = Object.values(s.ct2).filter((c) => c.seen > 0).length;
  const lvl = levelFor(s.xp);
  const cardsDue = flashcards.filter((c) => !s.cards[c.id] || s.cards[c.id].due <= now).length;
  const mastered = flashcards.filter((c) => (s.cards[c.id]?.box ?? 0) >= 4).length;
  const nextSection = ([1, 4, 10] as const).find((m) => packedCount(s, inSection(m)) < 20) ?? 10;

  const plan: { t: string; d: string; nav: Nav; tag: string }[] = [
    {
      t: studied === 0 ? "Read the one-mark answers" : due > 0 ? `Recall ${Math.min(due, 12)} due questions` : "Open the next section",
      d: studied === 0 ? "Ten answers take about ten minutes and cover the whole section." : "Answer from memory first, then compare with the model answer.",
      nav: studied === 0 ? { tab: "ct2", ct2: { marks: 1 } } : due > 0 ? { tab: "ct2", ct2: { queue: true } } : { tab: "ct2", ct2: { marks: nextSection } },
      tag: "25 min",
    },
    {
      t: "Write two answers from memory",
      d: "Key-term coverage shows exactly what you left out.",
      nav: { tab: "ct2", ct2: { marks: 4 } },
      tag: "15 min",
    },
    {
      t: cardsDue > 0 ? `Revise ${Math.min(cardsDue, 25)} flashcards` : "Read the cheat sheet once",
      d: cardsDue > 0 ? "Spaced repetition keeps old topics from slipping." : "Tables and definitions, right before you sleep.",
      nav: cardsDue > 0 ? { tab: "cards" } : { tab: "tricks" },
      tag: "10 min",
    },
  ];

  return (
    <div className="rise space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">
            {new Date(now).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} · BCA Semester I
          </div>
          <h1 className="mt-1 font-serif text-[28px] font-bold leading-tight tracking-tight sm:text-[34px]">Today&apos;s revision</h1>
          <p className="mt-1 max-w-xl text-[13.5px] leading-relaxed text-ink-soft">
            {studied === 0
              ? "60 solved CT-2 questions across Units 3 and 4 — start with the one-mark section and build up."
              : `${studied} of 60 questions studied, ${packed} mastered. ${due} are due for revision today.`}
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
            change time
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

      <div className="card overflow-hidden">
        <div className="grid sm:grid-cols-[1.4fr_1fr]">
          <div className="p-4 sm:p-5">
            <div className="eyebrow">Next up</div>
            <h2 className="mt-1 font-serif text-[21px] font-bold leading-tight">
              {studied === 0 ? "Begin with section I" : due > 0 ? "Continue the revision queue" : "Nothing is due — open a new section"}
            </h2>
            <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-ink-soft">
              Active recall beats re-reading: answer the question from memory, then compare. The queue always puts the weakest answers first.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={() => go({ tab: "ct2", ct2: studied === 0 ? { marks: 1 } : due > 0 ? { queue: true } : { marks: nextSection } })}
                className="rounded-[10px] bg-ink px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#2a3548] active:scale-[0.99]"
              >
                {studied === 0 ? "Open the question bank" : due > 0 ? `Start revision (${due})` : "Open next section"} →
              </button>
              <button
                onClick={() => go({ tab: "ct2" })}
                className="rounded-[10px] border border-rule-strong bg-card px-3.5 py-2.5 text-[13px] font-semibold text-ink-soft hover:bg-[#fbf7ee]"
              >
                All 60 questions
              </button>
            </div>
          </div>
          <div className="border-t border-rule bg-[#fbf7ee] p-4 sm:border-l sm:border-t-0">
            <div className="eyebrow">By section</div>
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
                      <span className="font-mono text-[11px] text-ink-faint tabular">
                        {d}/{list.length}
                      </span>
                    </div>
                    <Bar value={(d / list.length) * 100} className="mt-1" color={m === 1 ? "var(--color-pen)" : m === 4 ? "#0f766e" : "#b45309"} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="card p-4 sm:p-5">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-serif text-[18px] font-bold">Today&apos;s plan</h2>
          <span className="text-[11.5px] text-ink-faint">about 50 minutes</span>
        </div>
        <div className="divide-y divide-rule">
          {plan.map((p, i) => (
            <button key={i} onClick={() => go(p.nav)} className="group flex w-full items-start gap-3 py-2.5 text-left">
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

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { t: "Topics", d: `${topics.filter((x) => s.done[x.id]).length}/${topics.length} studied`, nav: { tab: "learn" as const } },
          { t: "Flashcards", d: `${cardsDue} due · ${mastered} mastered`, nav: { tab: "cards" as const } },
          { t: "Quiz", d: `best ${s.quizBest}% · ${quiz.length} questions`, nav: { tab: "quiz" as const } },
          { t: "Lab", d: "interactive examples", nav: { tab: "lab" as const } },
        ].map((a) => (
          <button key={a.t} onClick={() => go(a.nav)} className="card p-3.5 text-left transition hover:-translate-y-0.5 hover:bg-[#fbf7ee]">
            <div className="font-serif text-[15px] font-bold">{a.t}</div>
            <div className="mt-0.5 text-[11.5px] text-ink-faint">{a.d}</div>
          </button>
        ))}
      </div>

      <div className="card grid grid-cols-2 divide-rule sm:grid-cols-4 sm:divide-x">
        {[
          [s.days.length, "study days"],
          [s.pomodoros, "pomodoros"],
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
          onClick={() => confirm("This deletes all saved progress. Continue?") && resetAll()}
          className="text-[11px] text-ink-faint underline decoration-dotted hover:text-ink-soft"
        >
          reset progress
        </button>
      </div>
    </div>
  );
}
