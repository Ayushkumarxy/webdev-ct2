import { useCallback, useEffect, useMemo, useState } from "react";
import { flashcards, topicById, UNIT_META, topics, type Unit } from "../data";
import { gradeCard, useStore } from "../store";
import { Bar, Card } from "./ui";
import { cn } from "../utils/cn";

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function fmt(ms: number) {
  const m = Math.ceil(ms / 60000);
  if (m < 60) return `${m} min`;
  const h = Math.round(m / 60);
  return h < 24 ? `${h} ghante` : `${Math.round(h / 24)} din`;
}

export default function Cards({ topicId }: { topicId?: string }) {
  const s = useStore();
  const [unit, setUnit] = useState<Unit | 0>(0);
  const [topic, setTopic] = useState<string | undefined>(topicId);
  const [all, setAll] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [queue, setQueue] = useState<string[]>([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [stats, setStats] = useState({ right: 0, wrong: 0 });

  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(i);
  }, []);

  const deck = useMemo(
    () =>
      flashcards.filter((c) => {
        if (topic && c.t !== topic) return false;
        if (unit && topicById(c.t).unit !== unit) return false;
        return true;
      }),
    [unit, topic]
  );

  const dueIds = deck.filter((c) => !s.cards[c.id] || s.cards[c.id].due <= now).map((c) => c.id);

  const start = useCallback(
    (forceAll: boolean) => {
      const ids = forceAll ? deck.map((c) => c.id) : deck.filter((c) => !s.cards[c.id] || s.cards[c.id].due <= Date.now()).map((c) => c.id);
      // weakest (lowest box) first, shuffled within
      const sorted = shuffle(ids).sort((a, b) => (s.cards[a]?.box ?? 0) - (s.cards[b]?.box ?? 0));
      setQueue(sorted);
      setPos(0);
      setFlipped(false);
      setStats({ right: 0, wrong: 0 });
    },
    [deck, s.cards]
  );

  // rebuild queue when filter changes
  useEffect(() => {
    start(all);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit, topic, all]);

  const card = flashcards.find((c) => c.id === queue[pos]);
  const finished = pos >= queue.length;

  const answer = useCallback(
    (ok: boolean) => {
      if (!card) return;
      gradeCard(card.id, ok);
      setStats((st) => ({ right: st.right + (ok ? 1 : 0), wrong: st.wrong + (ok ? 0 : 1) }));
      setFlipped(false);
      setTimeout(() => setPos((p) => p + 1), 120);
    },
    [card]
  );

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && e.key === "ArrowLeft") answer(false);
      else if (flipped && e.key === "ArrowRight") answer(true);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [flipped, answer]);

  const boxes = [0, 1, 2, 3, 4, 5].map((b) =>
    deck.filter((c) => (b === 0 ? !s.cards[c.id] : s.cards[c.id]?.box === b)).length
  );
  const mastered = deck.filter((c) => (s.cards[c.id]?.box ?? 0) >= 4).length;
  const nextDue = deck
    .map((c) => s.cards[c.id]?.due)
    .filter((d): d is number => !!d && d > now)
    .sort((a, b) => a - b)[0];

  return (
    <div className="fade-up mx-auto max-w-2xl">
      <h2 className="text-2xl font-extrabold">🃏 Flashcards · Spaced Repetition</h2>
      <p className="mb-4 text-sm text-slate-400">
        Leitner system: jo yaad hai wo door chala jata hai, jo bhool gaye wo baar-baar aata hai. Dimaag ko bhoolne se pehle dobara yaad dilana = pakka yaad.
      </p>

      <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
        {([0, 1, 2, 3, 4] as const).map((u) => (
          <button
            key={u}
            onClick={() => {
              setUnit(u);
              setTopic(undefined);
            }}
            className={cn(
              "whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold",
              unit === u && !topic ? "bg-indigo-500 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"
            )}
          >
            {u === 0 ? "Sab" : UNIT_META[u].short}
          </button>
        ))}
        <select
          value={topic ?? ""}
          onChange={(e) => {
            setTopic(e.target.value || undefined);
            setUnit(0);
          }}
          className="rounded-full border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-slate-200"
        >
          <option value="">Topic chuno…</option>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      </div>

      <Card className="mb-4">
        <div className="mb-2 flex justify-between text-xs text-slate-400">
          <span>
            Mastered: <b className="text-emerald-300">{mastered}</b>/{deck.length}
          </span>
          <span>
            Abhi due: <b className="text-amber-300">{dueIds.length}</b>
          </span>
        </div>
        <Bar value={deck.length ? (mastered / deck.length) * 100 : 0} color="from-emerald-400 to-teal-400" />
        <div className="mt-3 grid grid-cols-6 gap-1.5 text-center text-[10px] text-slate-400">
          {["Naye", "Box1", "Box2", "Box3", "Box4", "Box5"].map((n, i) => (
            <div key={n} className="rounded-lg bg-white/5 py-1.5">
              <div className="text-sm font-bold text-white">{boxes[i]}</div>
              {n}
            </div>
          ))}
        </div>
      </Card>

      {finished ? (
        <Card className="pop py-8 text-center">
          <div className="text-5xl">{queue.length === 0 ? "🎉" : stats.wrong === 0 ? "🏆" : "💪"}</div>
          <h3 className="mt-2 text-xl font-bold">{queue.length === 0 ? "Abhi koi card due nahi!" : "Session complete!"}</h3>
          {queue.length > 0 && (
            <p className="mt-1 text-slate-300">
              ✅ {stats.right} yaad · ❌ {stats.wrong} bhool gaye
            </p>
          )}
          {nextDue && <p className="mt-2 text-sm text-slate-400">Agla card {fmt(nextDue - now)} mein due hoga.</p>}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button onClick={() => (all ? start(true) : setAll(true))} className="rounded-xl bg-indigo-500 px-4 py-2 font-bold hover:bg-indigo-400">
              🔄 Saare cards dobara
            </button>
            {all && (
              <button onClick={() => setAll(false)} className="rounded-xl bg-white/10 px-4 py-2 font-bold hover:bg-white/20">
                Sirf due cards
              </button>
            )}
          </div>
          <p className="mt-4 px-6 text-xs text-slate-500">Exam kal hai? Koi baat nahi — "Saare cards dobara" se cram karo. Fir bhi bhoolne wale cards pehle aayenge.</p>
        </Card>
      ) : (
        card && (
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
              <span>
                Card {pos + 1}/{queue.length}
              </span>
              <span>Box {s.cards[card.id]?.box ?? "naya"}</span>
            </div>
            <Bar value={(pos / queue.length) * 100} className="mb-3" />

            <div className="flip-scene">
              <div
                onClick={() => setFlipped((f) => !f)}
                className={cn("flip-card relative h-72 w-full cursor-pointer select-none", flipped && "flipped")}
              >
                <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-center shadow-2xl shadow-indigo-900/40">
                  <span className="mb-3 rounded-full bg-black/25 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                    ❓ {topicById(card.t).title}
                  </span>
                  <p className="text-xl font-bold leading-snug sm:text-2xl">{card.q}</p>
                  <p className="mt-6 text-xs text-white/60">Pehle bolo / socho → phir tap (Space)</p>
                </div>
                <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-center shadow-2xl">
                  <span className="mb-3 rounded-full bg-black/25 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">✅ Answer</span>
                  <p className="text-lg font-semibold leading-snug sm:text-xl">{card.a}</p>
                </div>
              </div>
            </div>

            <div className={cn("mt-4 grid grid-cols-2 gap-3 transition", flipped ? "opacity-100" : "pointer-events-none opacity-30")}>
              <button onClick={() => answer(false)} className="rounded-2xl bg-rose-500/20 py-3.5 font-bold text-rose-200 hover:bg-rose-500/30 active:scale-95">
                ❌ Bhool gaya <span className="hidden text-xs opacity-60 sm:inline">(←)</span>
              </button>
              <button onClick={() => answer(true)} className="rounded-2xl bg-emerald-500/20 py-3.5 font-bold text-emerald-200 hover:bg-emerald-500/30 active:scale-95">
                ✅ Yaad tha <span className="hidden text-xs opacity-60 sm:inline">(→)</span>
              </button>
            </div>
            {!flipped && <p className="mt-3 text-center text-xs text-slate-500">Imaandari se jawab socho — dhokha mat do, warna exam mein dhokha milega 😅</p>}
          </div>
        )
      )}
    </div>
  );
}
