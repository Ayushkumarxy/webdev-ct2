import { useEffect, useState } from "react";
import { topics, topicById, UNIT_META, flashcards, quiz, type Unit } from "../data";
import { toggleDone, useStore } from "../store";
import { Card, CodeBlock, Pill } from "./ui";
import type { Nav } from "./ui";
import { cn } from "../utils/cn";

export default function Learn({ topicId, go }: { topicId?: string; go: (n: Nav) => void }) {
  if (topicId) return <TopicDetail id={topicId} go={go} />;
  return <TopicList go={go} />;
}

function TopicList({ go }: { go: (n: Nav) => void }) {
  const s = useStore();
  const [unit, setUnit] = useState<Unit | 0>(0);
  const [hotOnly, setHotOnly] = useState(false);
  const list = topics.filter((t) => (unit === 0 || t.unit === unit) && (!hotOnly || t.hot));
  const doneCount = topics.filter((t) => s.done[t.id]).length;

  return (
    <div className="fade-up">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl font-extrabold">📚 Padho — Topic by Topic</h2>
          <p className="text-sm text-slate-400">
            {doneCount}/{topics.length} topics complete · 🔥 = tumhare syllabus mein highlighted (exam mein pakka aayega)
          </p>
        </div>
        <button
          onClick={() => setHotOnly((v) => !v)}
          className={cn(
            "rounded-full border px-3 py-1.5 text-xs font-bold transition",
            hotOnly ? "border-orange-400 bg-orange-500/20 text-orange-200" : "border-white/15 text-slate-300 hover:bg-white/5"
          )}
        >
          🔥 Sirf Highlighted
        </button>
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {([0, 1, 2, 3, 4] as const).map((u) => (
          <button
            key={u}
            onClick={() => setUnit(u)}
            className={cn(
              "whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition",
              unit === u ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30" : "bg-white/5 text-slate-300 hover:bg-white/10"
            )}
          >
            {u === 0 ? "Sab" : UNIT_META[u].short}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => {
          const m = UNIT_META[t.unit];
          const w = s.writer[t.id];
          return (
            <button
              key={t.id}
              onClick={() => go({ tab: "learn", topicId: t.id })}
              className="glass group relative rounded-2xl p-4 text-left transition hover:-translate-y-1 hover:bg-white/10"
            >
              <div className={cn("absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r", m.grad)} />
              <div className="flex items-start justify-between">
                <span className="text-3xl">{t.emoji}</span>
                <div className="flex gap-1">
                  {t.hot && <Pill className="bg-orange-500/20 text-orange-300">🔥 HOT</Pill>}
                  {s.done[t.id] && <Pill className="bg-emerald-500/20 text-emerald-300">✓ Done</Pill>}
                </div>
              </div>
              <h3 className="mt-2 font-bold leading-snug">{t.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-slate-400">{t.hook}</p>
              <div className="mt-3 flex items-center justify-between text-[11px]">
                <span className={m.color}>{m.short}</span>
                {w !== undefined && <span className="text-slate-400">✍️ {w}%</span>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TopicDetail({ id, go }: { id: string; go: (n: Nav) => void }) {
  const t = topicById(id);
  const s = useStore();
  const [recall, setRecall] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [showExam, setShowExam] = useState(false);
  const idx = topics.findIndex((x) => x.id === id);
  const prev = topics[idx - 1];
  const next = topics[idx + 1];
  const m = UNIT_META[t.unit];

  useEffect(() => {
    setRevealed({});
    setRecall(false);
    setShowExam(false);
    window.scrollTo({ top: 0 });
  }, [id]);

  const cardCount = flashcards.filter((c) => c.t === id).length;
  const quizCount = quiz.filter((q) => q.t === id).length;

  return (
    <div className="fade-up mx-auto max-w-3xl">
      <button onClick={() => go({ tab: "learn" })} className="mb-3 text-sm text-slate-400 hover:text-white">
        ← Saare topics
      </button>

      <div className={cn("relative overflow-hidden rounded-3xl bg-gradient-to-br p-5 sm:p-6", m.grad)}>
        <div className="absolute -right-6 -top-6 text-[8rem] opacity-20">{t.emoji}</div>
        <div className="relative">
          <div className="flex flex-wrap gap-2">
            <Pill className="bg-black/30 text-white">{m.name}</Pill>
            {t.hot && <Pill className="bg-white text-orange-600">🔥 Syllabus Highlighted</Pill>}
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">{t.title}</h2>
          <p className="mt-2 text-white/90">💡 {t.hook}</p>
        </div>
      </div>

      {/* Step 1 - Points */}
      <Card className="mt-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-bold">① Samjho (chunk by chunk)</h3>
          <button
            onClick={() => {
              setRecall((v) => !v);
              setRevealed({});
            }}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-bold",
              recall ? "border-fuchsia-400 bg-fuchsia-500/20 text-fuchsia-200" : "border-white/15 text-slate-300"
            )}
          >
            🧠 Recall Mode {recall ? "ON" : "OFF"}
          </button>
        </div>
        {recall && (
          <p className="mb-3 rounded-lg bg-fuchsia-500/10 p-2 text-xs text-fuchsia-200">
            Pehle dimaag mein bolo ki is point mein kya hoga, phir tap karke check karo. (Active recall = sabse powerful yaad karne ka tareeka)
          </p>
        )}
        <ol className="space-y-2.5">
          {t.points.map((p, i) => {
            const hidden = recall && !revealed[i];
            return (
              <li
                key={i}
                onClick={() => recall && setRevealed((r) => ({ ...r, [i]: true }))}
                className={cn(
                  "flex gap-3 rounded-xl bg-white/[0.03] p-3 text-sm leading-relaxed transition",
                  recall && "cursor-pointer hover:bg-white/10"
                )}
              >
                <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white", m.grad)}>
                  {i + 1}
                </span>
                <span className={cn("transition", hidden && "select-none blur-md")}>{p}</span>
              </li>
            );
          })}
        </ol>
      </Card>

      {/* Step 2 - code */}
      {t.code && (
        <Card className="mt-4">
          <h3 className="mb-3 font-bold">② Code dekho (aur khud likh ke dekho)</h3>
          <CodeBlock code={t.code.src} lang={t.code.lang} />
          <button onClick={() => go({ tab: "lab" })} className="mt-3 text-xs font-bold text-indigo-300 hover:text-indigo-200">
            🧪 Lab mein khud try karo →
          </button>
        </Card>
      )}

      {/* Step 3 - mnemonic */}
      <div className="mt-4 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/15 to-pink-500/10 p-5">
        <h3 className="mb-2 font-bold text-amber-200">③ 🧠 Yaad rakhne ki Trick</h3>
        <div className="text-xs font-bold uppercase tracking-widest text-amber-300/80">{t.mnemonic.title}</div>
        <p className="mt-1 text-lg font-extrabold leading-snug text-white sm:text-xl">“{t.mnemonic.line}”</p>
        <p className="mt-2 text-sm text-amber-100/80">{t.mnemonic.decode}</p>
        <p className="mt-3 text-xs text-amber-200/70">
          Tip: is line ko 3 baar zor se bolo, aur dimaag mein uski funny picture banao. Jitna ajeeb picture, utna pakka yaad!
        </p>
      </div>

      {/* Step 4 - exam answer */}
      <Card className="mt-4">
        <h3 className="mb-2 font-bold">④ Exam mein aise likho ✍️</h3>
        <p className="text-sm font-semibold text-indigo-200">Q. {t.exam.q}</p>
        {!showExam ? (
          <button onClick={() => setShowExam(true)} className="mt-3 w-full rounded-xl border border-dashed border-white/20 py-3 text-sm text-slate-300 hover:bg-white/5">
            👀 Pehle dimaag mein answer socho, phir yahan tap karo
          </button>
        ) : (
          <ul className="pop mt-3 space-y-1.5 text-sm">
            {t.exam.answer.map((a, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-emerald-400">✔</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* Actions */}
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <button onClick={() => go({ tab: "cards", topicId: id })} className="glass rounded-xl p-3 text-sm font-semibold hover:bg-white/10">
          🃏 Flashcards ({cardCount})
        </button>
        <button onClick={() => go({ tab: "write", topicId: id })} className="glass rounded-xl p-3 text-sm font-semibold hover:bg-white/10">
          ✍️ Likh ke Check karo
        </button>
        <button onClick={() => go({ tab: "quiz", topicId: id })} className="glass rounded-xl p-3 text-sm font-semibold hover:bg-white/10">
          🎯 Quiz ({quizCount})
        </button>
      </div>

      <button
        onClick={() => toggleDone(id)}
        className={cn(
          "mt-4 w-full rounded-2xl py-3.5 text-base font-extrabold transition active:scale-[0.98]",
          s.done[id] ? "bg-emerald-500/20 text-emerald-300" : "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/20"
        )}
      >
        {s.done[id] ? "✅ Complete! (undo ke liye tap)" : "✅ Mujhe ye samajh aa gaya (+20 XP)"}
      </button>

      <div className="mt-4 flex justify-between gap-2 text-sm">
        {prev ? (
          <button onClick={() => go({ tab: "learn", topicId: prev.id })} className="glass max-w-[48%] truncate rounded-xl px-3 py-2 hover:bg-white/10">
            ← {prev.title}
          </button>
        ) : (
          <span />
        )}
        {next && (
          <button onClick={() => go({ tab: "learn", topicId: next.id })} className="glass max-w-[48%] truncate rounded-xl px-3 py-2 hover:bg-white/10">
            {next.title} →
          </button>
        )}
      </div>
    </div>
  );
}
