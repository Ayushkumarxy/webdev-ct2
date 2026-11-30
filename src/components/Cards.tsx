import { useCallback, useEffect, useMemo, useState } from "react";
import { flashcards, topicById, topics, type Unit } from "../data";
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
      const sorted = shuffle(ids).sort((a, b) => (s.cards[a]?.box ?? 0) - (s.cards[b]?.box ?? 0));
      setQueue(sorted);
      setPos(0);
      setFlipped(false);
      setStats({ right: 0, wrong: 0 });
    },
    [deck, s.cards]
  );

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
      setTimeout(() => setPos((p) => p + 1), 110);
    },
    [card]
  );

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT" || (e.target as HTMLElement)?.tagName === "TEXTAREA") return;
      if (e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && e.key === "ArrowLeft") answer(false);
      else if (flipped && e.key === "ArrowRight") answer(true);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [flipped, answer]);

  const boxes = [0, 1, 2, 3, 4, 5].map((b) => deck.filter((c) => (b === 0 ? !s.cards[c.id] : s.cards[c.id]?.box === b)).length);
  const mastered = deck.filter((c) => (s.cards[c.id]?.box ?? 0) >= 4).length;
  const nextDue = deck
    .map((c) => s.cards[c.id]?.due)
    .filter((d): d is number => !!d && d > now)
    .sort((a, b) => a - b)[0];

  return (
    <div className="rise">
      <div className="eyebrow">Spaced repetition</div>
      <h2 className="font-serif text-[26px] font-bold leading-tight">Flashcards</h2>
      <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink-soft">
        Jo yaad hai wo door chala jaata hai, jo bhool gaye wo baar-baar aata hai. Bhoolne se pehle yaad dilana = pakka yaad.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {([0, 1, 2, 3, 4] as const).map((u) => (
          <button
            key={u}
            onClick={() => {
              setUnit(u);
              setTopic(undefined);
            }}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition",
              unit === u && !topic ? "border-ink bg-ink text-white" : "border-rule bg-card text-ink-soft hover:bg-[#fbf7ee]"
            )}
          >
            {u === 0 ? "Sab" : `Unit ${u}`}
          </button>
        ))}
        <select
          value={topic ?? ""}
          onChange={(e) => {
            setTopic(e.target.value || undefined);
            setUnit(0);
          }}
          className="max-w-[210px] rounded-full border border-rule bg-card px-2.5 py-1 text-[11.5px] text-ink-soft"
        >
          <option value="">Topic chuno…</option>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      </div>

      <Card className="mt-3">
        <div className="flex justify-between text-[11.5px] text-ink-soft">
          <span>
            Pakke: <b className="text-leaf">{mastered}</b>/{deck.length}
          </span>
          <span>
            Abhi due: <b className="text-[#a4690a]">{dueIds.length}</b>
          </span>
        </div>
        <Bar value={deck.length ? (mastered / deck.length) * 100 : 0} className="mt-2" color="var(--color-leaf)" />
        <div className="mt-2.5 grid grid-cols-6 gap-1 text-center text-[10px] text-ink-faint">
          {["Naye", "1", "2", "3", "4", "5"].map((n, i) => (
            <div key={n} className="rounded bg-[#f7f2e6] py-1.5">
              <div className="font-mono text-[12px] font-bold text-ink">{boxes[i]}</div>
              {n}
            </div>
          ))}
        </div>
      </Card>

      {finished ? (
        <Card className="pop mt-4 py-7 text-center">
          <div className="font-serif text-[20px] font-bold">{queue.length === 0 ? "Abhi koi card due nahi" : "Session complete"}</div>
          {queue.length > 0 && (
            <p className="mt-1 text-[13px] text-ink-soft">
              ✓ {stats.right} yaad · ✗ {stats.wrong} bhool gaye
            </p>
          )}
          {nextDue && <p className="mt-1.5 text-[12px] text-ink-faint">Agla card {fmt(nextDue - now)} mein due hoga.</p>}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button onClick={() => (all ? start(true) : setAll(true))} className="rounded-[10px] bg-ink px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#2a3548]">
              Saare cards dobara
            </button>
            {all && (
              <button onClick={() => setAll(false)} className="rounded-[10px] border border-rule-strong bg-card px-4 py-2 text-[12.5px] font-semibold text-ink-soft hover:bg-[#fbf7ee]">
                Sirf due cards
              </button>
            )}
          </div>
          <p className="mt-3 px-6 text-[11.5px] text-ink-faint">Exam kal hai? Cram karo — bhoolne wale cards phir bhi pehle aayenge.</p>
        </Card>
      ) : (
        card && (
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-[11.5px] text-ink-faint">
              <span>
                Card {pos + 1}/{queue.length}
              </span>
              <span>Box {s.cards[card.id]?.box ?? "naya"}</span>
            </div>
            <Bar value={(pos / queue.length) * 100} className="mb-3" />

            <div className="flip-scene">
              <div onClick={() => setFlipped((f) => !f)} className={cn("flip-card relative h-64 w-full cursor-pointer select-none sm:h-72", flipped && "flipped")}>
                <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-[14px] border border-rule bg-card p-6 text-center shadow-sm">
                  <span className="eyebrow">{topicById(card.t).title.split(":")[0]}</span>
                  <p className="mt-3 font-serif text-[19px] font-bold leading-snug text-ink sm:text-[22px]">{card.q}</p>
                  <p className="mt-5 text-[11.5px] text-ink-faint">Pehle bolo, phir tap karo (space)</p>
                </div>
                <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-[14px] border border-[#b9d7c8] bg-[#f4faf6] p-6 text-center shadow-sm">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-leaf">Answer</span>
                  <p className="mt-3 text-[15.5px] font-medium leading-relaxed text-ink">{card.a}</p>
                </div>
              </div>
            </div>

            <div className={cn("mt-3 grid grid-cols-2 gap-2 transition", flipped ? "opacity-100" : "pointer-events-none opacity-40")}>
              <button onClick={() => answer(false)} className="rounded-[10px] border border-[#e0b1ab] bg-[#fdf1ef] py-3 text-[13px] font-semibold text-stamp hover:bg-[#fbe7e4] active:scale-[0.99]">
                Bhool gaya <span className="text-[11px] opacity-60">(←)</span>
              </button>
              <button onClick={() => answer(true)} className="rounded-[10px] border border-[#9ecfb8] bg-[#eef8f2] py-3 text-[13px] font-semibold text-leaf hover:bg-[#e2f3ea] active:scale-[0.99]">
                Yaad tha <span className="text-[11px] opacity-60">(→)</span>
              </button>
            </div>
            {!flipped && <p className="mt-3 text-center text-[11.5px] text-ink-faint">Imaandari se jawab do — dhokha mat do, warna exam mein dhokha milega.</p>}
          </div>
        )
      )}
    </div>
  );
}
