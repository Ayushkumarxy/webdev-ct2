import { useEffect, useState } from "react";
import { quiz, topicById, type QuizQ, type Unit } from "../data";
import { recordQuiz, useStore } from "../store";
import { Bar, Card } from "./ui";
import type { Nav } from "./ui";
import { cn } from "../utils/cn";

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export default function Quiz({ topicId, go }: { topicId?: string; go: (n: Nav) => void }) {
  const s = useStore();
  const [qs, setQs] = useState<QuizQ[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ q: QuizQ; ok: boolean }[]>([]);
  const [secs, setSecs] = useState(0);
  const [streak, setStreak] = useState(0);
  const [label, setLabel] = useState("");

  const finished = qs && i >= qs.length;

  useEffect(() => {
    if (!qs || finished) return;
    const t = setInterval(() => setSecs((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, [qs, finished]);

  useEffect(() => {
    if (finished && qs) {
      const wrongIds = answers.filter((a) => !a.ok).map((a) => a.q.id);
      const rightIds = answers.filter((a) => a.ok).map((a) => a.q.id);
      recordQuiz(rightIds.length, qs.length, wrongIds, rightIds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const begin = (list: QuizQ[], name: string) => {
    if (!list.length) return;
    setQs(list);
    setLabel(name);
    setI(0);
    setPicked(null);
    setAnswers([]);
    setSecs(0);
    setStreak(0);
    window.scrollTo({ top: 0 });
  };

  const choose = (idx: number) => {
    if (picked !== null || !qs) return;
    const ok = idx === qs[i].answer;
    setPicked(idx);
    setAnswers((a) => [...a, { q: qs[i], ok }]);
    setStreak((st) => (ok ? st + 1 : 0));
  };

  const next = () => {
    setPicked(null);
    setI((x) => x + 1);
  };

  if (!qs) {
    const wrongQs = quiz.filter((q) => s.wrong.includes(q.id));
    return (
      <div className="rise">
        <div className="eyebrow">Test yourself</div>
        <h2 className="font-serif text-[26px] font-bold leading-tight">Quiz</h2>
        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink-soft">
          Recalling an answer under pressure builds stronger memory than reading it again. Mistakes cost nothing here — there is no negative marking.
        </p>

        <div className="mt-4 space-y-2.5">
          {topicId && (
            <Opt
              title={`Quiz on this topic — ${topicById(topicId).title}`}
              sub={`${quiz.filter((q) => q.t === topicId).length} questions`}
              onClick={() => begin(shuffle(quiz.filter((q) => q.t === topicId)), "Topic quiz")}
              disabled={!quiz.some((q) => q.t === topicId)}
            />
          )}
          <Opt title="Mixed quiz — 10 questions" sub="All four units, closest to the real paper" onClick={() => begin(shuffle(quiz).slice(0, 10), "Mixed 10")} />
          <Opt title={`Full set — all ${quiz.length} questions`} sub="One sitting, complete coverage" onClick={() => begin(shuffle(quiz), "Full set")} />
          <Opt
            title="My mistakes"
            sub={wrongQs.length ? `${wrongQs.length} questions answered wrong earlier` : "No mistakes yet — take a quiz first"}
            onClick={() => begin(shuffle(wrongQs), "Weak spots")}
            disabled={!wrongQs.length}
          />

          <div className="grid grid-cols-2 gap-2.5">
            {([1, 2, 3, 4] as Unit[]).map((u) => {
              const list = quiz.filter((q) => topicById(q.t).unit === u);
              return (
                <button key={u} onClick={() => begin(shuffle(list), `Unit ${u}`)} className="card p-3 text-left hover:bg-[#fbf7ee]">
                  <div className="text-[13px] font-semibold">Unit {u}</div>
                  <div className="text-[11.5px] text-ink-faint">{list.length} questions</div>
                </button>
              );
            })}
          </div>
        </div>

        <Card className="mt-4 grid grid-cols-3 divide-x divide-rule p-0 text-center">
          {[
            [`${s.quizBest}%`, "best score"],
            [s.quizAttempts, "attempts"],
            [s.wrong.length, "weak questions"],
          ].map(([v, l]) => (
            <div key={String(l)} className="px-2 py-3">
              <div className="font-serif text-[19px] font-bold tabular">{v}</div>
              <div className="text-[11px] text-ink-faint">{l}</div>
            </div>
          ))}
        </Card>
      </div>
    );
  }

  if (finished) {
    const score = answers.filter((a) => a.ok).length;
    const pct = Math.round((score / qs.length) * 100);
    const weak = Array.from(new Set(answers.filter((a) => !a.ok).map((a) => a.q.t)));
    return (
      <div className="rise">
        <Card className="text-center">
          <div className="eyebrow">{label}</div>
          <div className="mt-1 font-serif text-[40px] font-bold leading-none tabular">
            {score}<span className="text-ink-faint">/{qs.length}</span>
          </div>
          <p className="mt-2 text-[13.5px] text-ink-soft">
            {pct >= 80 ? "Strong. This is exam-ready accuracy." : pct >= 50 ? "Reasonable. Revisit the weak topics listed below." : "Not there yet — the review below shows exactly what to fix."}
          </p>
          <p className="mt-1 font-mono text-[11.5px] text-ink-faint">
            {pct}% · {Math.floor(secs / 60)}m {secs % 60}s · +{score * 5} XP
          </p>
        </Card>

        {weak.length > 0 && (
          <Card className="mt-4">
            <h3 className="font-serif text-[16px] font-bold">Revise these topics</h3>
            <div className="mt-2 divide-y divide-rule">
              {weak.map((w) => (
                <button key={w} onClick={() => go({ tab: "learn", topicId: w })} className="flex w-full items-center justify-between gap-3 py-2 text-left text-[13px] hover:text-pen">
                  <span>{topicById(w).title}</span>
                  <span className="shrink-0 text-ink-faint">→</span>
                </button>
              ))}
            </div>
          </Card>
        )}

        <Card className="mt-4">
          <h3 className="font-serif text-[16px] font-bold">Review</h3>
          <div className="mt-2 space-y-2">
            {answers.map((a, idx) => (
              <div key={idx} className={cn("rounded-[10px] border p-2.5 text-[12.5px]", a.ok ? "border-[#cfe3d8] bg-[#f2f9f5]" : "border-[#eccfcc] bg-[#fdf3f2]")}>
                <div className="font-medium">
                  {a.ok ? "✓" : "✗"} {a.q.q}
                </div>
                {!a.ok && <div className="mt-1 text-[12px] text-leaf">Correct: {a.q.options[a.q.answer]}</div>}
                <div className="mt-0.5 text-[11.5px] text-ink-soft">{a.q.why}</div>
              </div>
            ))}
          </div>
        </Card>

        <button onClick={() => setQs(null)} className="mt-4 w-full rounded-[10px] bg-ink py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#2a3548]">
          New quiz
        </button>
      </div>
    );
  }

  const q = qs[i];
  return (
    <div className="rise">
      <div className="mb-2 flex items-center justify-between text-[11.5px] text-ink-faint">
        <span>
          {label} · Q{i + 1}/{qs.length}
        </span>
        <span className="font-mono tabular">
          {streak > 1 ? `streak ${streak} · ` : ""}
          {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
        </span>
      </div>
      <Bar value={(i / qs.length) * 100} className="mb-4" />
      <Card key={q.id} className="pop">
        <div className="eyebrow">{topicById(q.t).title.split(":")[0]}</div>
        <h3 className="mt-1.5 font-serif text-[18px] font-bold leading-snug">{q.q}</h3>
        <div className="mt-4 grid gap-2">
          {q.options.map((o, idx) => {
            const isAns = idx === q.answer;
            const isPick = idx === picked;
            return (
              <button
                key={idx}
                onClick={() => choose(idx)}
                disabled={picked !== null}
                className={cn(
                  "flex items-center gap-3 rounded-[10px] border px-3 py-2.5 text-left text-[13.5px] transition",
                  picked === null && "border-rule bg-[#fdfaf2] hover:border-rule-strong hover:bg-[#fbf7ee] active:scale-[0.995]",
                  picked !== null && isAns && "border-[#9ecfb8] bg-[#eef8f2] text-ink",
                  picked !== null && isPick && !isAns && "shake border-[#e0b1ab] bg-[#fdf1ef] text-ink",
                  picked !== null && !isAns && !isPick && "border-rule opacity-55"
                )}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/60 font-mono text-[11px] font-bold">
                  {"ABCD"[idx]}
                </span>
                <span className="font-mono text-[12.5px]">{o}</span>
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="pop mt-3 rounded-[10px] bg-[#f7f2e6] p-3 text-[12.5px] leading-relaxed">
            <b>{picked === q.answer ? "Correct." : "Incorrect."}</b> <span className="text-ink-soft">{q.why}</span>
          </div>
        )}
      </Card>
      {picked !== null && (
        <button onClick={next} className="mt-4 w-full rounded-[10px] bg-ink py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#2a3548] active:scale-[0.99]">
          {i + 1 === qs.length ? "See result" : "Next →"}
        </button>
      )}
    </div>
  );
}

function Opt({ title, sub, onClick, disabled }: { title: string; sub: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} className="card flex w-full items-center justify-between gap-3 p-3.5 text-left transition hover:bg-[#fbf7ee] disabled:opacity-45">
      <span>
        <span className="block text-[13.5px] font-semibold">{title}</span>
        <span className="text-[11.5px] text-ink-faint">{sub}</span>
      </span>
      <span className="text-ink-faint">→</span>
    </button>
  );
}
