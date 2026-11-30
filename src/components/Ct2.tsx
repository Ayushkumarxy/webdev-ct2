import { useEffect, useMemo, useRef, useState } from "react";
import type { CT2Q } from "../data/ct2Types";
import { outlineOf, plainAnswer, SECTION_META } from "../data/ct2Types";
import { gradeCt2, recordCt2Write, useStore } from "../store";
import { dueQuestions, inSection, ALL_CT2, keyHits, packedCount, STATUS_TEXT, statusOf } from "../utils/ct2";
import { Bar, Card, SectionTitle } from "./ui";
import type { Ct2Target, Nav } from "./ui";
import { cn } from "../utils/cn";

type Marks = 1 | 4 | 10;
type Mode = "read" | "recall" | "write";
type View = { k: "home" } | { k: "list"; marks: Marks } | { k: "q"; id: string };

const DOT: Record<"new" | "half" | "solid", string> = {
  new: "bg-[#d6cbb4]",
  half: "bg-[#d99a2b]",
  solid: "bg-leaf",
};

const SECTION_NO: Record<Marks, string> = { 1: "I", 4: "II", 10: "III" };

export default function Ct2({ target, go }: { target?: Ct2Target; go: (n: Nav) => void }) {
  const s = useStore();
  const [view, setView] = useState<View>(() =>
    target?.id ? { k: "q", id: target.id } : target?.marks ? { k: "list", marks: target.marks } : { k: "home" }
  );
  const [queue, setQueue] = useState<string[] | null>(null);

  // deep links from other screens
  useEffect(() => {
    if (!target) return;
    if (target.id) setView({ k: "q", id: target.id });
    else if (target.marks) setView({ k: "list", marks: target.marks });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  const startQueue = (marks?: Marks) => {
    const list = marks ? inSection(marks) : ALL_CT2;
    const ids = dueQuestions(s, list).map((q) => q.id);
    const useIds = ids.length ? ids : list.map((q) => q.id);
    if (!useIds.length) return;
    setQueue(useIds);
    setView({ k: "q", id: useIds[0] });
  };

  // "start revision" from the home screen
  const queuedRef = useRef(false);
  useEffect(() => {
    if (target?.queue && !queuedRef.current) {
      queuedRef.current = true;
      const ids = dueQuestions(s).map((x) => x.id);
      const list = ids.length ? ids : ALL_CT2.map((x) => x.id);
      setQueue(list);
      setView({ k: "q", id: list[0] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  const q = view.k === "q" ? ALL_CT2.find((x) => x.id === view.id) : undefined;

  return (
    <div className="rise">
      {view.k === "home" && <Overview go={go} onOpen={(m) => setView({ k: "list", marks: m })} onQueue={() => startQueue()} />}
      {view.k === "list" && (
        <List
          marks={view.marks}
          onBack={() => setView({ k: "home" })}
          onOpen={(id) => {
            setQueue(null);
            setView({ k: "q", id });
          }}
          onQueue={() => startQueue(view.marks)}
        />
      )}
      {view.k === "q" && q && (
        <Detail q={q} queue={queue} onLeaveQueue={() => setQueue(null)} onBack={() => setView({ k: "list", marks: q.marks })} onNext={(id) => setView({ k: "q", id })} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ overview */

function Overview({ onOpen, onQueue }: { onOpen: (m: Marks) => void; onQueue: () => void; go: (n: Nav) => void }) {
  const s = useStore();
  const due = dueQuestions(s).length;
  const packed = packedCount(s);
  const studied = Object.values(s.ct2).filter((c) => c.seen > 0).length;

  return (
    <div>
      <SectionTitle
        kicker="Rungta University · BCA Semester I · Web Programming"
        title="CT-2 question bank"
        sub="Units 3 and 4 — 60 questions with complete model answers: 20 of one mark, 20 of four marks and 20 of ten marks."
      />

      <div className="card mb-4 overflow-hidden">
        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div>
            <div className="eyebrow">Revision queue</div>
            <div className="mt-1 font-serif text-[21px] font-bold leading-tight">
              {studied === 0 ? "Start with the one-mark section" : due === 0 ? "Nothing is due right now" : `${due} question${due === 1 ? "" : "s"} due for revision`}
            </div>
            <p className="mt-1 max-w-lg text-[13px] leading-relaxed text-ink-soft">
              {studied === 0
                ? "Each answer follows the same cycle: read the model answer, recall it from memory, then write it and check the key terms."
                : `${studied} of 60 questions studied, ${packed} mastered. The queue puts the weakest answers first.`}
            </p>
          </div>
          <button
            onClick={studied === 0 ? () => onOpen(1) : onQueue}
            className="shrink-0 rounded-[10px] bg-ink px-4 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#2a3548] active:scale-[0.99]"
          >
            {studied === 0 ? "Open section I" : "Start revision"} →
          </button>
        </div>
        <div className="grid grid-cols-3 divide-x divide-rule border-t border-rule bg-[#fbf7ee] text-center">
          {[
            ["Studied", `${studied}/60`],
            ["Mastered", `${packed}/60`],
            ["Total marks", "300"],
          ].map(([k, v]) => (
            <div key={k} className="px-2 py-3">
              <div className="font-serif text-lg font-bold tabular">{v}</div>
              <div className="text-[11px] text-ink-faint">{k}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {([1, 4, 10] as Marks[]).map((m) => {
          const list = inSection(m);
          const done = packedCount(s, list);
          const seen = list.filter((q) => (s.ct2[q.id]?.seen ?? 0) > 0).length;
          return (
            <button key={m} onClick={() => onOpen(m)} className="card card-rule p-4 text-left transition hover:-translate-y-0.5">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-[26px] font-bold leading-none">{list.length}</span>
                <span className="eyebrow">{SECTION_META[m].label} questions</span>
              </div>
              <p className="mt-2 min-h-[34px] text-[12.5px] leading-snug text-ink-soft">{SECTION_META[m].hint}</p>
              <div className="mt-3">
                <Bar value={(done / list.length) * 100} color="var(--color-leaf)" />
                <div className="mt-1.5 flex justify-between text-[11px] text-ink-faint">
                  <span>{done} mastered</span>
                  <span>{seen} studied</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <Card className="mt-4">
        <h3 className="font-serif text-[17px] font-bold">How a full-mark answer is built</h3>
        <div className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-ink-soft">
          <Row n="1" t="Definition" d="Open with the meaning of the term. The examiner looks for this in the first line." />
          <Row n="2" t="Key points" d="Four or five points for a 4-mark answer, with headings for a 10-mark answer." />
          <Row n="3" t="Example or code" d="A short, correct example. Keep the syntax neat and close every tag." />
          <Row n="4" t="Table or diagram" d="Whenever the question says differentiate, a comparison table earns marks." />
          <Row n="5" t="Conclusion" d="One closing line on the use or advantage of the concept." />
        </div>
      </Card>
    </div>
  );
}

function Row({ n, t, d }: { n: string; t: string; d: string }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-rule-strong text-[10.5px] font-bold text-ink-faint">
        {n}
      </span>
      <p>
        <b className="font-semibold text-ink">{t}.</b> {d}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------------- list */

function List({ marks, onBack, onOpen, onQueue }: { marks: Marks; onBack: () => void; onOpen: (id: string) => void; onQueue: () => void }) {
  const s = useStore();
  const list = useMemo(() => inSection(marks), [marks]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "todo" | "solid">("all");

  const shown = list.filter((x) => {
    const st = statusOf(s.ct2[x.id]?.box ?? 0);
    if (filter === "todo" && st === "solid") return false;
    if (filter === "solid" && st !== "solid") return false;
    if (!query.trim()) return true;
    return (x.q + " " + String(x.no)).toLowerCase().includes(query.trim().toLowerCase());
  });

  return (
    <div>
      <button onClick={onBack} className="mb-3 text-[12.5px] font-semibold text-ink-soft hover:text-ink">
        ← Question bank
      </button>

      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">Section {SECTION_NO[marks]}</div>
          <h2 className="font-serif text-[26px] font-bold leading-tight">
            {SECTION_META[marks].label} questions
            <span className="ml-2 align-middle font-sans text-[12px] font-normal text-ink-faint">
              {packedCount(s, list)} of {list.length} mastered
            </span>
          </h2>
        </div>
        <button onClick={onQueue} className="rounded-[10px] border border-rule-strong bg-card px-3 py-2 text-[12.5px] font-semibold hover:bg-[#fbf7ee]">
          Revision queue
        </button>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions — flexbox, JSON, box model…"
          className="min-w-0 flex-1 rounded-[10px] border border-rule bg-card px-3 py-2 text-[13px] outline-none placeholder:text-ink-faint focus:border-rule-strong"
        />
        <div className="flex gap-1 rounded-[10px] border border-rule bg-card p-0.5">
          {(
            [
              ["all", "All"],
              ["todo", "Pending"],
              ["solid", "Mastered"],
            ] as const
          ).map(([k, l]) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              className={cn(
                "rounded-[8px] px-2.5 py-1.5 text-[12px] font-semibold transition",
                filter === k ? "bg-ink text-white" : "text-ink-soft hover:bg-[#f3ede0]"
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-rule overflow-hidden rounded-[12px] border border-rule bg-card">
        {shown.map((x) => {
          const st = statusOf(s.ct2[x.id]?.box ?? 0);
          return (
            <button key={x.id} onClick={() => onOpen(x.id)} className="flex w-full items-start gap-3 px-3 py-3 text-left transition hover:bg-[#fbf7ee] sm:px-4">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-rule-strong font-mono text-[11.5px] font-bold text-ink-soft">
                {x.no}
              </span>
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 block text-[13.5px] font-medium leading-snug text-ink">{x.q}</span>
                <span className="mt-1 flex items-center gap-2 text-[11px] text-ink-faint">
                  <span>Unit {x.unit}</span>
                  <span>·</span>
                  <span className={`inline-block h-1.5 w-1.5 rounded-full ${DOT[st]}`} />
                  <span>{STATUS_TEXT[st]}</span>
                  {!!s.ct2[x.id]?.writePct && (
                    <>
                      <span>·</span>
                      <span>written {s.ct2[x.id].writePct}%</span>
                    </>
                  )}
                </span>
              </span>
              <span className="mt-1 text-ink-faint">→</span>
            </button>
          );
        })}
        {shown.length === 0 && <div className="px-4 py-8 text-center text-[13px] text-ink-faint">No question matches that search.</div>}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- detail */

function Detail({ q, queue, onBack, onNext, onLeaveQueue }: { q: CT2Q; queue: string[] | null; onBack: () => void; onNext: (id: string) => void; onLeaveQueue: () => void }) {
  const s = useStore();
  const [mode, setMode] = useState<Mode>(queue ? "recall" : "read");
  const [revealed, setRevealed] = useState(false);
  const [outline, setOutline] = useState(false);
  const [graded, setGraded] = useState<0 | 1 | 2 | null>(null);
  const box = s.ct2[q.id]?.box ?? 0;
  const st = statusOf(box);
  const queuePos = queue ? queue.indexOf(q.id) : -1;
  const sectionList = inSection(q.marks);
  const fallbackNext = sectionList[sectionList.findIndex((x) => x.id === q.id) + 1];
  const nextId = queue ? queue[queuePos + 1] : fallbackNext?.id;
  const sections = outlineOf(q).length;

  useEffect(() => {
    setRevealed(false);
    setOutline(false);
    setGraded(null);
    window.scrollTo({ top: 0 });
  }, [q.id]);

  useEffect(() => {
    if (mode !== "recall") return;
    const h = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el?.tagName === "TEXTAREA" || el?.tagName === "INPUT") return;
      if (e.code === "Space" && !revealed) {
        e.preventDefault();
        setRevealed(true);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [mode, revealed]);

  const grade = (lvl: 0 | 1 | 2) => {
    gradeCt2(q.id, lvl);
    setGraded(lvl);
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 no-print">
        <button onClick={onBack} className="text-[12.5px] font-semibold text-ink-soft hover:text-ink">
          ← {SECTION_META[q.marks].label} questions
        </button>
        {queue && (
          <div className="flex items-center gap-2 text-[11.5px] text-ink-faint">
            <span>
              Queue {queuePos + 1} of {queue.length}
            </span>
            <button onClick={onLeaveQueue} className="underline hover:text-ink">
              exit
            </button>
          </div>
        )}
      </div>

      <div className="card mb-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-ink-faint">
          <span className="rounded bg-[#f3ecdd] px-1.5 py-0.5 font-mono font-bold text-ink-soft">Q{q.no}</span>
          <span>{SECTION_META[q.marks].label}</span>
          <span>·</span>
          <span>Unit {q.unit}</span>
          <span>·</span>
          <span>about {SECTION_META[q.marks].time} to write</span>
          <span>·</span>
          <span className="flex items-center gap-1.5">
            <span className={`inline-block h-1.5 w-1.5 rounded-full ${DOT[st]}`} />
            {STATUS_TEXT[st]}
          </span>
        </div>
        <h1 className="mt-2 font-serif text-[20px] font-bold leading-[1.35] text-ink sm:text-[24px]">{q.q}</h1>
      </div>

      <div className="mb-4 flex gap-1 rounded-[10px] border border-rule bg-card p-1 no-print">
        {(
          [
            ["read", "Read"],
            ["recall", "Recall"],
            ["write", "Write"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            className={cn(
              "flex-1 rounded-[8px] px-2 py-1.5 text-[12.5px] font-semibold transition",
              mode === k ? "bg-ink text-white" : "text-ink-soft hover:bg-[#f3ede0]"
            )}
          >
            {l}
          </button>
        ))}
      </div>

      {mode === "read" && (
        <div className="space-y-4">
          <Card>
            <AnswerHeader q={q} sections={sections} />
            <Answer q={q} numbered />
          </Card>
          <div className="flex flex-col gap-2 sm:flex-row no-print">
            <button onClick={() => setMode("recall")} className="flex-1 rounded-[10px] bg-ink px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#2a3548]">
              Recall this answer
            </button>
            <button onClick={() => setMode("write")} className="flex-1 rounded-[10px] border border-rule-strong bg-card px-4 py-2.5 text-[13.5px] font-semibold hover:bg-[#fbf7ee]">
              Write and check
            </button>
          </div>
        </div>
      )}

      {mode === "recall" && (
        <div className="space-y-4">
          {!revealed && (
            <Card className="border-dashed">
              <div className="eyebrow">Step 1 · Recall</div>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
                Close the notes and answer the question in your own words — out loud or on paper: definition, points, example.
                Then open the model answer and compare.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 no-print">
                <button onClick={() => setOutline((v) => !v)} className="rounded-[9px] border border-rule bg-card px-3 py-1.5 text-[12px] font-semibold text-ink-soft hover:bg-[#fbf7ee]">
                  {outline ? "Hide outline" : "Show outline"}
                </button>
                <button onClick={() => setRevealed(true)} className="rounded-[9px] bg-ink px-3.5 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#2a3548]">
                  Show model answer <span className="ml-1 hidden text-white/50 sm:inline">(space)</span>
                </button>
              </div>
              {outline && <Outline q={q} />}
            </Card>
          )}

          {revealed && (
            <>
              <Card className="rise">
                <AnswerHeader q={q} sections={sections} />
                <Answer q={q} numbered />
              </Card>

              {graded === null ? (
                <Card className="no-print">
                  <div className="eyebrow">Step 2 · Self-assessment</div>
                  <p className="mt-1 text-[13px] text-ink-soft">Compared with the model answer, how much could you recall?</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-3">
                    <button onClick={() => grade(0)} className="rounded-[10px] border border-[#e3b4ae] bg-[#fdf1ef] px-3 py-2.5 text-[13px] font-semibold text-stamp hover:bg-[#fbe7e4]">
                      Not recalled
                    </button>
                    <button onClick={() => grade(1)} className="rounded-[10px] border border-[#e6cf9f] bg-[#fdf6e6] px-3 py-2.5 text-[13px] font-semibold text-[#8a5a00] hover:bg-[#fbeed3]">
                      Partly
                    </button>
                    <button onClick={() => grade(2)} className="rounded-[10px] border border-[#b3d6c6] bg-[#eef8f2] px-3 py-2.5 text-[13px] font-semibold text-leaf hover:bg-[#e2f3ea]">
                      Fully
                    </button>
                  </div>
                </Card>
              ) : (
                <Card className="pop no-print">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-serif text-[17px] font-bold">
                        {graded === 2 ? "Marked as mastered" : graded === 1 ? "Marked as in progress" : "Scheduled for re-learning"}
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                        {graded === 0 && "This question returns to the queue in 8 minutes. Read the model answer once more before moving on."}
                        {graded === 1 && "It comes back in 90 minutes. Writing the answer once now will make it stick."}
                        {graded === 2 && "Next revision is due after one day. You can still confirm it by writing."}
                      </p>
                    </div>
                    <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${graded === 0 ? "bg-stamp" : graded === 1 ? "bg-[#d99a2b]" : "bg-leaf"}`} />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button onClick={() => setMode("write")} className="rounded-[9px] border border-rule-strong bg-card px-3 py-1.5 text-[12.5px] font-semibold hover:bg-[#fbf7ee]">
                      Write the answer now
                    </button>
                    {nextId ? (
                      <button onClick={() => onNext(nextId)} className="rounded-[9px] bg-ink px-3.5 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#2a3548]">
                        Next question →
                      </button>
                    ) : (
                      <button onClick={onBack} className="rounded-[9px] bg-ink px-3.5 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#2a3548]">
                        {queue ? "Queue complete — back to list" : "Section complete — back to list"}
                      </button>
                    )}
                  </div>
                </Card>
              )}
            </>
          )}
        </div>
      )}

      {mode === "write" && <WriteMode q={q} />}
    </div>
  );
}

function Outline({ q }: { q: CT2Q }) {
  const heads = outlineOf(q);
  const points = q.blocks.filter((b) => b.t === "li").length;
  return (
    <div className="pop mt-3 rounded-[10px] bg-[#f7f2e6] p-3 text-[12.5px] leading-relaxed text-ink-soft">
      <div className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">Structure of the model answer</div>
      {heads.length > 0 ? (
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {heads.map((h, i) => (
            <span key={h + i} className="flex items-center gap-1.5">
              <span className="rounded bg-card px-2 py-0.5 font-medium text-ink">{h}</span>
              {i < heads.length - 1 && <span className="text-ink-faint">→</span>}
            </span>
          ))}
        </div>
      ) : (
        <p className="mt-1.5">Definition → {points > 0 ? `${points} points` : "points"} → example → conclusion.</p>
      )}
      <p className="mt-2">
        The answer has <b className="text-ink">{points || 3} points</b> and <b className="text-ink">{q.keys.length} key terms</b>. Aim to write at least{" "}
        {Math.max(3, Math.round(q.keys.length * 0.6))} of those terms.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- answer view */

function AnswerHeader({ q, sections }: { q: CT2Q; sections: number }) {
  const [copied, setCopied] = useState(false);
  const heads = outlineOf(q);
  return (
    <div className="mb-3 border-b border-rule pb-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="eyebrow">Model answer</div>
          <div className="mt-0.5 text-[11.5px] text-ink-faint">
            {sections > 0 ? `${sections} sections · ` : ""}
            {q.keys.length} key terms · {SECTION_META[q.marks].time} to write
          </div>
        </div>
        <div className="flex gap-1.5 no-print">
          <button
            onClick={() => {
              navigator.clipboard?.writeText(`${q.q}\n\n${plainAnswer(q)}`);
              setCopied(true);
              setTimeout(() => setCopied(false), 1400);
            }}
            className="rounded-[8px] border border-rule bg-card px-2.5 py-1 text-[11.5px] font-semibold text-ink-soft hover:bg-[#fbf7ee]"
          >
            {copied ? "Copied" : "Copy"}
          </button>
          <button onClick={() => window.print()} className="rounded-[8px] border border-rule bg-card px-2.5 py-1 text-[11.5px] font-semibold text-ink-soft hover:bg-[#fbf7ee]">
            Print
          </button>
        </div>
      </div>
      {heads.length >= 5 && (
        <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto no-print">
          {heads.map((h, i) => (
            <button
              key={h + i}
              onClick={() => document.getElementById(`sec-${q.id}-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="whitespace-nowrap rounded-full border border-rule bg-[#fdfaf2] px-2 py-0.5 text-[11px] text-ink-soft hover:bg-[#f3ede0]"
            >
              {h}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Answer({ q, numbered = false }: { q: CT2Q; numbered?: boolean }) {
  let hIndex = 0;
  return (
    <div className="ans">
      {q.blocks.map((b, i) => {
        if (b.t === "h") {
          hIndex += 1;
          // headings that already carry their own number (1. JSON, 2. REST) are left alone
          const selfNumbered = /^\d+[.)]\s/.test(b.s);
          return (
            <h4 key={i} id={numbered ? `sec-${q.id}-${hIndex - 1}` : undefined} className="scroll-mt-24">
              {numbered && !selfNumbered && (
                <span className="mr-2 font-mono text-[11px] font-bold text-pen/70">{String(hIndex).padStart(2, "0")}</span>
              )}
              {b.s}
            </h4>
          );
        }
        if (b.t === "p") return <p key={i}>{b.s}</p>;
        if (b.t === "li")
          return (
            <div key={i} className="ans-li">
              {b.s}
            </div>
          );
        if (b.t === "code") return <pre key={i}>{b.s}</pre>;
        const cols = Math.max(...b.rows.map((r) => r.length));
        return (
          <div key={i} className="-mx-1 overflow-x-auto">
            <table>
              <tbody>
                {b.rows.map((r, ri) => (
                  <tr key={ri}>
                    {Array.from({ length: cols }).map((_, ci) =>
                      ri === 0 ? <th key={ci}>{r[ci] ?? ""}</th> : <td key={ci}>{r[ci] ?? ""}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------- write mode */

function WriteMode({ q }: { q: CT2Q }) {
  const s = useStore();
  const [text, setText] = useState("");
  const [checked, setChecked] = useState(false);
  const [secs, setSecs] = useState(0);
  const ta = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setText("");
    setChecked(false);
    setSecs(0);
  }, [q.id]);

  useEffect(() => {
    if (checked) return;
    const i = setInterval(() => setSecs((x) => x + 1), 1000);
    return () => clearInterval(i);
  }, [checked, q.id]);

  const { hit, miss } = useMemo(() => keyHits(text, q.keys), [text, q.keys]);
  const pct = q.keys.length ? Math.round((hit.length / q.keys.length) * 100) : 0;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const mm = Math.floor(secs / 60);
  const ss = String(secs % 60).padStart(2, "0");

  const check = () => {
    setChecked(true);
    recordCt2Write(q.id, pct);
  };

  return (
    <div className="space-y-4">
      <Card>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-ink-faint">
          <span className="eyebrow">Write from memory</span>
          <span className="font-mono tabular">
            {mm}:{ss} · {words} words
          </span>
        </div>
        <textarea
          ref={ta}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (checked) setChecked(false);
          }}
          rows={9}
          placeholder="Start with the definition, then the points, an example or code, and a closing line. Keep the model answer hidden until you finish."
          className="w-full resize-y rounded-[10px] border border-rule bg-[#fdfaf2] p-3 text-[13.5px] leading-relaxed outline-none focus:border-rule-strong"
        />
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            onClick={check}
            disabled={words < 3}
            className="rounded-[9px] bg-ink px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#2a3548] disabled:opacity-40"
          >
            Check answer
          </button>
          <button
            onClick={() => {
              setText("");
              setChecked(false);
              setSecs(0);
              ta.current?.focus();
            }}
            className="rounded-[9px] border border-rule bg-card px-3 py-2 text-[12.5px] font-semibold text-ink-soft hover:bg-[#fbf7ee]"
          >
            Clear
          </button>
          <span className="ml-auto text-[11.5px] text-ink-faint">Best coverage: {s.ct2[q.id]?.writePct ?? 0}%</span>
        </div>
      </Card>

      {checked && (
        <div className="pop space-y-4">
          <Card>
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-[17px] font-bold">Key-term coverage</h3>
              <span
                className="font-serif text-[22px] font-bold"
                style={{ color: pct >= 70 ? "var(--color-leaf)" : pct >= 40 ? "#a4690a" : "var(--color-stamp)" }}
              >
                {pct}%
              </span>
            </div>
            <Bar value={pct} className="mt-2" color={pct >= 70 ? "var(--color-leaf)" : pct >= 40 ? "#d99a2b" : "var(--color-stamp)"} />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {hit.map((k) => (
                <span key={k} className="rounded-full bg-[#e9f4ee] px-2 py-0.5 text-[11.5px] font-medium text-leaf">
                  ✓ {k}
                </span>
              ))}
              {miss.map((k) => (
                <span key={k} className="rounded-full bg-[#fbeceb] px-2 py-0.5 text-[11.5px] font-medium text-stamp">
                  ✗ {k}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink-soft">
              {pct >= 70
                ? "Good coverage. Compare the flow of your answer with the model answer below."
                : "Add the terms marked in red — these are the words an examiner looks for. Read the model answer, then write it again."}
            </p>
          </Card>

          <Card>
            <AnswerHeader q={q} sections={outlineOf(q).length} />
            <Answer q={q} numbered />
          </Card>
        </div>
      )}
    </div>
  );
}
