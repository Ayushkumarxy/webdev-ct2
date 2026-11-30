import { useEffect, useState } from "react";
import { quiz, topicById, UNIT_META, type QuizQ, type Unit } from "../data";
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
      <div className="fade-up mx-auto max-w-2xl">
        <h2 className="text-2xl font-extrabold">🎯 Quiz · Khud ko test karo</h2>
        <p className="mb-4 text-sm text-slate-400">
          Testing effect: padhne se zyada faayda khud ko test karne mein hai. Galti karna = seekhna. Mixed quiz (interleaving) exam jaisa dimaag train karta hai.
        </p>
        <div className="grid gap-3">
          {topicId && (
            <Opt
              emoji="📌"
              title={`Is topic ka quiz: ${topicById(topicId).title}`}
              sub={`${quiz.filter((q) => q.t === topicId).length} questions`}
              onClick={() => begin(shuffle(quiz.filter((q) => q.t === topicId)), "Topic Quiz")}
              disabled={!quiz.some((q) => q.t === topicId)}
            />
          )}
          <Opt emoji="🔀" title="Mixed Quiz (10 questions)" sub="Sab units ka mix — real exam jaisa" onClick={() => begin(shuffle(quiz).slice(0, 10), "Mixed 10")} />
          <Opt emoji="🔥" title="Marathon (sab questions)" sub={`${quiz.length} questions — full revision`} onClick={() => begin(shuffle(quiz), "Marathon")} />
          <Opt
            emoji="🩹"
            title="Meri Galtiyan (weak questions)"
            sub={wrongQs.length ? `${wrongQs.length} questions jo pehle galat hue` : "Abhi koi galti nahi — pehle quiz do!"}
            onClick={() => begin(shuffle(wrongQs), "Weak Spots")}
            disabled={!wrongQs.length}
          />
          <div className="grid grid-cols-2 gap-3">
            {([1, 2, 3, 4] as Unit[]).map((u) => {
              const list = quiz.filter((q) => topicById(q.t).unit === u);
              return (
                <button key={u} onClick={() => begin(shuffle(list), UNIT_META[u].short)} className="glass rounded-2xl p-3 text-left hover:bg-white/10">
                  <div className={cn("text-sm font-bold", UNIT_META[u].color)}>{UNIT_META[u].short} Quiz</div>
                  <div className="text-xs text-slate-400">{list.length} questions</div>
                </button>
              );
            })}
          </div>
        </div>
        <Card className="mt-4 flex justify-around text-center text-sm">
          <div>
            <div className="text-2xl font-extrabold text-amber-300">{s.quizBest}%</div>
            <div className="text-xs text-slate-400">Best score</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-sky-300">{s.quizAttempts}</div>
            <div className="text-xs text-slate-400">Attempts</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-rose-300">{s.wrong.length}</div>
            <div className="text-xs text-slate-400">Weak Qs</div>
          </div>
        </Card>
      </div>
    );
  }

  if (finished) {
    const score = answers.filter((a) => a.ok).length;
    const pct = Math.round((score / qs.length) * 100);
    const weak = Array.from(new Set(answers.filter((a) => !a.ok).map((a) => a.q.t)));
    return (
      <div className="fade-up mx-auto max-w-2xl text-center">
        <Card className="py-8">
          <div className="text-6xl">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
          <h2 className="mt-2 text-3xl font-extrabold">
            {score}/{qs.length} · {pct}%
          </h2>
          <p className="mt-1 text-slate-300">
            {pct >= 80 ? "Zabardast! Exam mein toppers wali baat!" : pct >= 50 ? "Achha hai! Weak topics ek baar aur padho." : "Koi baat nahi, galtiyan hi sabse badhiya teacher hain. Topics dobara padho."}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {label} · {Math.floor(secs / 60)}m {secs % 60}s · +{score * 5} XP
          </p>
        </Card>

        {weak.length > 0 && (
          <Card className="mt-4 text-left">
            <h3 className="mb-2 font-bold">📌 In topics ko dobara padho:</h3>
            <div className="space-y-2">
              {weak.map((w) => (
                <button key={w} onClick={() => go({ tab: "learn", topicId: w })} className="flex w-full items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm hover:bg-white/10">
                  <span>
                    {topicById(w).emoji} {topicById(w).title}
                  </span>
                  <span className="text-indigo-300">Padho →</span>
                </button>
              ))}
            </div>
          </Card>
        )}

        <Card className="mt-4 text-left">
          <h3 className="mb-2 font-bold">Review</h3>
          <div className="space-y-2">
            {answers.map((a, idx) => (
              <div key={idx} className={cn("rounded-xl p-3 text-sm", a.ok ? "bg-emerald-500/10" : "bg-rose-500/10")}>
                <div className="font-semibold">
                  {a.ok ? "✅" : "❌"} {a.q.q}
                </div>
                {!a.ok && <div className="mt-1 text-xs text-emerald-300">Sahi: {a.q.options[a.q.answer]}</div>}
                <div className="mt-0.5 text-xs text-slate-400">{a.q.why}</div>
              </div>
            ))}
          </div>
        </Card>
        <button onClick={() => setQs(null)} className="mt-4 rounded-xl bg-indigo-500 px-6 py-3 font-bold hover:bg-indigo-400">
          🔁 Naya Quiz
        </button>
      </div>
    );
  }

  const q = qs[i];
  return (
    <div className="fade-up mx-auto max-w-2xl">
      <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
        <span>
          {label} · Q{i + 1}/{qs.length}
        </span>
        <span>
          🔥 Streak {streak} · ⏱ {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
        </span>
      </div>
      <Bar value={(i / qs.length) * 100} className="mb-4" />
      <Card key={q.id} className="pop">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-indigo-300">{topicById(q.t).title}</div>
        <h3 className="text-lg font-bold leading-snug">{q.q}</h3>
        <div className="mt-4 grid gap-2.5">
          {q.options.map((o, idx) => {
            const isAns = idx === q.answer;
            const isPick = idx === picked;
            return (
              <button
                key={idx}
                onClick={() => choose(idx)}
                disabled={picked !== null}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition",
                  picked === null && "border-white/10 bg-white/5 hover:border-indigo-400 hover:bg-indigo-500/10 active:scale-[0.99]",
                  picked !== null && isAns && "border-emerald-400 bg-emerald-500/20 text-emerald-100",
                  picked !== null && isPick && !isAns && "shake border-rose-400 bg-rose-500/20 text-rose-100",
                  picked !== null && !isAns && !isPick && "border-white/5 opacity-50"
                )}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold">{"ABCD"[idx]}</span>
                <span className="font-mono text-[13px]">{o}</span>
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="pop mt-4 rounded-xl bg-white/5 p-3 text-sm">
            <b>{picked === q.answer ? "✅ Sahi!" : "❌ Galat."}</b> <span className="text-slate-300">{q.why}</span>
          </div>
        )}
      </Card>
      {picked !== null && (
        <button onClick={next} className="mt-4 w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 py-3.5 font-extrabold shadow-lg active:scale-[0.98]">
          {i + 1 === qs.length ? "Result dekho 🏁" : "Agla →"}
        </button>
      )}
    </div>
  );
}

function Opt({ emoji, title, sub, onClick, disabled }: { emoji: string; title: string; sub: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} className="glass flex items-center gap-4 rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:bg-white/10 disabled:opacity-40">
      <span className="text-3xl">{emoji}</span>
      <span>
        <span className="block font-bold">{title}</span>
        <span className="text-xs text-slate-400">{sub}</span>
      </span>
    </button>
  );
}
