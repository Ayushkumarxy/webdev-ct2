import { useEffect, useMemo, useState } from "react";
import { topics, topicById, UNIT_META } from "../data";
import { recordWriter, useStore } from "../store";
import { Card, CodeBlock } from "./ui";
import { cn } from "../utils/cn";

export default function Writer({ topicId }: { topicId?: string }) {
  const s = useStore();
  const [id, setId] = useState(topicId ?? topics[0].id);
  const [text, setText] = useState("");
  const [checked, setChecked] = useState(false);
  const [secs, setSecs] = useState(0);

  const t = topicById(id);

  useEffect(() => {
    setText("");
    setChecked(false);
    setSecs(0);
  }, [id]);

  useEffect(() => {
    if (checked) return;
    const i = setInterval(() => setSecs((x) => x + 1), 1000);
    return () => clearInterval(i);
  }, [checked, id]);

  const result = useMemo(() => {
    const low = text.toLowerCase();
    const hit = t.exam.keys.filter((k) => low.includes(k.toLowerCase()));
    const miss = t.exam.keys.filter((k) => !low.includes(k.toLowerCase()));
    const pct = Math.round((hit.length / t.exam.keys.length) * 100);
    return { hit, miss, pct };
  }, [text, t]);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  const check = () => {
    setChecked(true);
    recordWriter(id, result.pct);
  };

  const idx = topics.findIndex((x) => x.id === id);

  return (
    <div className="fade-up mx-auto max-w-3xl">
      <h2 className="text-2xl font-extrabold">✍️ Likh ke Yaad Karo</h2>
      <p className="mb-4 text-sm text-slate-400">
        Exam mein likhna hai, to practice bhi likh ke karo! Bina dekhe apne shabdon mein answer likho (Feynman technique) — app check karega ki kaun se <b>keywords</b> tum bhool gaye.
      </p>

      <div className="mb-4 flex gap-2">
        <select
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-900 px-3 py-2.5 text-sm"
        >
          {([1, 2, 3, 4] as const).map((u) => (
            <optgroup key={u} label={UNIT_META[u].name}>
              {topics
                .filter((x) => x.unit === u)
                .map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.hot ? "🔥 " : ""}
                    {x.title} {s.writer[x.id] !== undefined ? `· ${s.writer[x.id]}%` : ""}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <button
          onClick={() => setId(topics[(idx + 1) % topics.length].id)}
          className="rounded-xl bg-white/10 px-4 text-sm font-semibold hover:bg-white/20"
        >
          Agla →
        </button>
      </div>

      <Card>
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="font-bold uppercase tracking-wider text-indigo-300">Question (5 marks)</span>
          <span>
            ⏱ {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")} · {words} words
          </span>
        </div>
        <p className="mt-2 text-lg font-bold leading-snug">{t.exam.q}</p>

        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (checked) setChecked(false);
          }}
          rows={9}
          placeholder="Yahan bina dekhe apna answer likho… (definition, points, example, code — sab)"
          className="mt-3 w-full resize-y rounded-xl border border-white/10 bg-black/30 p-3 text-sm leading-relaxed outline-none focus:border-indigo-400"
        />

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={check}
            disabled={words < 3}
            className="rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-2.5 text-sm font-extrabold disabled:opacity-40"
          >
            ✅ Check karo
          </button>
          <button onClick={() => { setText(""); setChecked(false); setSecs(0); }} className="rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold hover:bg-white/20">
            Clear
          </button>
        </div>
      </Card>

      {checked && (
        <div className="pop mt-4 space-y-4">
          <Card>
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Keyword Coverage</h3>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-sm font-extrabold",
                  result.pct >= 70 ? "bg-emerald-500/20 text-emerald-300" : result.pct >= 40 ? "bg-amber-500/20 text-amber-300" : "bg-rose-500/20 text-rose-300"
                )}
              >
                {result.pct}%
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {result.hit.map((k) => (
                <span key={k} className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-semibold text-emerald-200">
                  ✓ {k}
                </span>
              ))}
              {result.miss.map((k) => (
                <span key={k} className="rounded-full bg-rose-500/20 px-2.5 py-1 text-xs font-semibold text-rose-200">
                  ✗ {k}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-400">
              {result.pct >= 70
                ? "Bahut badhiya! Teacher ko ye keywords dikhenge to marks pakke."
                : "Red keywords copy mein likhna mat bhoolna — examiner inhi words ko dhoondhta hai. Neeche model answer padho aur dobara likho!"}
            </p>
          </Card>

          <Card>
            <h3 className="mb-2 font-bold">📝 Model Answer (points)</h3>
            <ul className="space-y-1.5 text-sm">
              {t.exam.answer.map((a, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-emerald-400">✔</span>
                  {a}
                </li>
              ))}
            </ul>
            {t.code && (
              <div className="mt-3">
                <CodeBlock code={t.code.src} lang={t.code.lang} />
              </div>
            )}
            <div className="mt-3 rounded-xl bg-amber-500/10 p-3 text-sm text-amber-200">
              🧠 Trick: <b>{t.mnemonic.line}</b>
            </div>
          </Card>
        </div>
      )}

      <Card className="mt-4 text-sm text-slate-300">
        <b>📌 Exam answer ka formula:</b> Definition → Points (3–5) → Syntax/Example code → Diagram/Table (agar ho) → Conclusion/Faayde. Code ko hamesha neat likho aur tags band karna mat bhoolo.
      </Card>
    </div>
  );
}
