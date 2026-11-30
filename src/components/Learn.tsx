import { useEffect, useState } from "react";
import { topics, topicById, UNIT_META, flashcards, quiz, type Unit } from "../data";
import { toggleDone, useStore } from "../store";
import { Card, CodeBlock } from "./ui";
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
    <div className="rise">
      <div className="eyebrow">Syllabus, topic by topic</div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="font-serif text-[26px] font-bold leading-tight">Topics</h2>
        <span className="text-[12px] text-ink-faint">
          {doneCount}/{topics.length} topics studied
        </span>
      </div>
      <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink-soft">
        Every topic is written as five to seven points: understand it, read the code, remember the hook, then rehearse the exam answer. Full model answers are in the question bank.
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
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
        <button
          onClick={() => setHotOnly((v) => !v)}
          className={cn(
            "rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition",
            hotOnly ? "border-[#e0b1ab] bg-[#fdf1ef] text-stamp" : "border-rule bg-card text-ink-soft hover:bg-[#fbf7ee]"
          )}
        >
          Highlighted only
        </button>
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {list.map((t) => {
          const m = UNIT_META[t.unit];
          const w = s.writer[t.id];
          return (
            <button key={t.id} onClick={() => go({ tab: "learn", topicId: t.id })} className="card group p-3.5 text-left transition hover:-translate-y-0.5 hover:bg-[#fbf7ee]">
              <div className="flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-wider text-ink-faint">
                <span>{m.short}</span>
                <span className="flex items-center gap-1.5">
                  {t.hot && <span className="rounded bg-[#fdf1ef] px-1.5 py-0.5 normal-case text-stamp">highlighted</span>}
                  {s.done[t.id] && <span className="rounded bg-[#eef8f2] px-1.5 py-0.5 normal-case text-leaf">done</span>}
                </span>
              </div>
              <h3 className="mt-1.5 font-serif text-[15.5px] font-bold leading-snug">{t.title}</h3>
              <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-ink-soft">{t.hook}</p>
              {w !== undefined && <div className="mt-2 text-[11px] text-ink-faint">written: {w}%</div>}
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
    <div className="rise">
      <button onClick={() => go({ tab: "learn" })} className="mb-3 text-[12.5px] font-semibold text-ink-soft hover:text-ink">
        ← All topics
      </button>

      <div className="card card-rule p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-faint">
          <span>{m.name}</span>
          {t.hot && <span className="rounded bg-[#fdf1ef] px-1.5 py-0.5 font-semibold text-stamp">highlighted in the syllabus</span>}
        </div>
        <h1 className="mt-1.5 font-serif text-[23px] font-bold leading-tight sm:text-[27px]">{t.title}</h1>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">{t.hook}</p>
      </div>

      <Card className="mt-3">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h3 className="font-serif text-[16px] font-bold">1. Understand</h3>
          <button
            onClick={() => {
              setRecall((v) => !v);
              setRevealed({});
            }}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition",
              recall ? "border-ink bg-ink text-white" : "border-rule bg-card text-ink-soft hover:bg-[#fbf7ee]"
            )}
          >
            Recall mode {recall ? "on" : "off"}
          </button>
        </div>
        {recall && (
          <p className="mb-2.5 rounded-[8px] bg-[#f7f2e6] p-2 text-[11.5px] text-ink-soft">
            Say the point out loud before you tap it. Reading it again is not recall — producing it is.
          </p>
        )}
        <ol className="space-y-1.5">
          {t.points.map((p, i) => {
            const hidden = recall && !revealed[i];
            return (
              <li
                key={i}
                onClick={() => recall && setRevealed((r) => ({ ...r, [i]: true }))}
                className={cn("flex gap-2.5 rounded-[9px] bg-[#fdfaf2] p-2.5 text-[13px] leading-relaxed", recall && "cursor-pointer hover:bg-[#f7f2e6]")}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-rule-strong font-mono text-[10.5px] font-bold text-ink-soft">
                  {i + 1}
                </span>
                <span className={cn("transition", hidden && "select-none blur-[5px]")}>{p}</span>
              </li>
            );
          })}
        </ol>
      </Card>

      {t.code && (
        <Card className="mt-3">
          <h3 className="mb-2 font-serif text-[16px] font-bold">2. Read the code</h3>
          <CodeBlock code={t.code.src} lang={t.code.lang} />
          <button onClick={() => go({ tab: "lab" })} className="mt-2.5 text-[12.5px] font-semibold text-pen hover:underline">
            Open it in the lab →
          </button>
        </Card>
      )}

      <div className="mt-3 rounded-[14px] border border-[#e6d3a3] bg-[#fdf7e6] p-4">
        <h3 className="font-serif text-[16px] font-bold text-[#6b4a00]">3. Memory hook</h3>
        <div className="mt-1.5 text-[10.5px] font-bold uppercase tracking-[0.13em] text-[#8a6a1f]">{t.mnemonic.title}</div>
        <p className="mt-1 font-serif text-[17px] font-bold leading-snug text-ink">“{t.mnemonic.line}”</p>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6b5a30]">{t.mnemonic.decode}</p>
        <p className="mt-2 text-[11.5px] text-[#8a6a1f]">Say the line three times and attach one vivid image to it. The stranger the image, the longer it stays.</p>
      </div>

      <Card className="mt-3">
        <h3 className="font-serif text-[16px] font-bold">4. How to write it in the exam</h3>
        <p className="mt-1.5 text-[13px] font-medium text-ink">{t.exam.q}</p>
        {!showExam ? (
          <button onClick={() => setShowExam(true)} className="mt-2.5 w-full rounded-[10px] border border-dashed border-rule-strong py-2.5 text-[12.5px] font-medium text-ink-soft hover:bg-[#fbf7ee]">
            Write your points first, then tap to compare
          </button>
        ) : (
          <ul className="pop mt-2.5 space-y-1.5 text-[13px]">
            {t.exam.answer.map((a, i) => (
              <li key={i} className="flex gap-2 leading-relaxed">
                <span className="text-leaf">✓</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        )}
        <button onClick={() => go({ tab: "ct2" })} className="mt-2.5 text-[12px] font-semibold text-pen hover:underline">
          See the full model answers in the question bank →
        </button>
      </Card>

      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        <button onClick={() => go({ tab: "cards", topicId: id })} className="card px-3 py-2.5 text-[12.5px] font-semibold hover:bg-[#fbf7ee]">
          Flashcards ({cardCount})
        </button>
        <button onClick={() => go({ tab: "quiz", topicId: id })} className="card px-3 py-2.5 text-[12.5px] font-semibold hover:bg-[#fbf7ee]">
          Quiz ({quizCount})
        </button>
        <button onClick={() => go({ tab: "ct2" })} className="card px-3 py-2.5 text-[12.5px] font-semibold hover:bg-[#fbf7ee]">
          Model answers
        </button>
      </div>

      <button
        onClick={() => toggleDone(id)}
        className={cn(
          "mt-3 w-full rounded-[10px] py-3 text-[13.5px] font-semibold transition active:scale-[0.995]",
          s.done[id] ? "border border-[#9ecfb8] bg-[#eef8f2] text-leaf" : "bg-ink text-white hover:bg-[#2a3548]"
        )}
      >
        {s.done[id] ? "✓ Studied (tap to undo)" : "Mark as studied (+20 XP)"}
      </button>

      <div className="mt-3 flex justify-between gap-2 text-[12.5px]">
        {prev ? (
          <button onClick={() => go({ tab: "learn", topicId: prev.id })} className="card max-w-[48%] truncate px-3 py-2 text-ink-soft hover:bg-[#fbf7ee]">
            ← {prev.title}
          </button>
        ) : (
          <span />
        )}
        {next && (
          <button onClick={() => go({ tab: "learn", topicId: next.id })} className="card max-w-[48%] truncate px-3 py-2 text-ink-soft hover:bg-[#fbf7ee]">
            {next.title} →
          </button>
        )}
      </div>
    </div>
  );
}
