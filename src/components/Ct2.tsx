import { useEffect, useMemo, useRef, useState } from "react";
import type { CT2Q } from "../data/ct2Types";
import { outlineOf, SECTION_META } from "../data/ct2Types";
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

export default function Ct2({ target, go }: { target?: Ct2Target; go: (n: Nav) => void }) {
  const s = useStore();
  const [view, setView] = useState<View>(() =>
    target?.id ? { k: "q", id: target.id } : target?.marks ? { k: "list", marks: target.marks } : { k: "home" }
  );
  const [queue, setQueue] = useState<string[] | null>(null);

  // deep links coming from other screens
  useEffect(() => {
    if (!target) return;
    if (target.id) setView({ k: "q", id: target.id });
    else if (target.marks) setView({ k: "list", marks: target.marks });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  // "revision shuru karo" from the home screen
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

  const startQueue = (marks?: Marks) => {
    const list = marks ? inSection(marks) : ALL_CT2;
    const ids = dueQuestions(s, list).map((q) => q.id);
    const useIds = ids.length ? ids : list.map((q) => q.id);
    if (!useIds.length) return;
    setQueue(useIds);
    setView({ k: "q", id: useIds[0] });
  };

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
        <Detail
          q={q}
          queue={queue}
          onLeaveQueue={() => setQueue(null)}
          onBack={() => setView({ k: "list", marks: q.marks })}
          onNext={(id) => setView({ k: "q", id })}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ overview */

function Overview({ onOpen, onQueue, go }: { onOpen: (m: Marks) => void; onQueue: () => void; go: (n: Nav) => void }) {
  const s = useStore();
  const due = dueQuestions(s).length;
  const packed = packedCount(s);
  const touch = Object.values(s.ct2).filter((c) => c.seen > 0).length;

  return (
    <div>
      <SectionTitle
        kicker="Rungta · BCA I Sem · Web Programming"
        title="CT-2 question bank"
        sub="Units 3 aur 4 ke 60 questions, poore model answers ke saath — 20 one-mark, 20 four-mark, 20 ten-mark. Padho, phir bina dekhe yaad karo, phir likh ke check karo."
      />

      <div className="card mb-4 overflow-hidden">
        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div>
            <div className="eyebrow">Aaj ka revision</div>
            <div className="mt-1 font-serif text-[22px] font-bold leading-tight">
              {touch === 0
                ? "1-mark section se shuru karo"
                : due === 0
                  ? "Sab kuch pakka hai — kuch naya kholo"
                  : `${due} question${due === 1 ? "" : "s"} dobara dekhne layak`}
            </div>
            <p className="mt-1 text-[13px] text-ink-soft">
              {touch === 0
                ? "Har answer ke saath ek hi tareeka: padho → bina dekhe yaad karo → likh ke check karo."
                : `${touch} questions ek baar dekh chuke ho, ${packed} pakke hain.`}
            </p>
          </div>
          <button
            onClick={touch === 0 ? () => onOpen(1) : onQueue}
            className="shrink-0 rounded-[10px] bg-ink px-4 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#2a3548] active:scale-[0.99]"
          >
            {touch === 0 ? "1-mark section kholo →" : "Revision shuru karo →"}
          </button>
        </div>
        <div className="grid grid-cols-3 divide-x divide-rule border-t border-rule bg-[#fbf7ee] text-center">
          {[
            ["Padha", `${touch}/60`],
            ["Pakka", `${packed}/60`],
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
            <button key={m} onClick={() => onOpen(m)} className="card card-rule group p-4 text-left transition hover:-translate-y-0.5">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-[26px] font-bold leading-none">{list.length}</span>
                <span className="eyebrow">{SECTION_META[m].label}</span>
              </div>
              <p className="mt-2 text-[12.5px] leading-snug text-ink-soft">{SECTION_META[m].hint}</p>
              <div className="mt-3">
                <Bar value={(done / list.length) * 100} color="var(--color-leaf)" />
                <div className="mt-1.5 flex justify-between text-[11px] text-ink-faint">
                  <span>{done} pakke</span>
                  <span>{seen} padhe</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <Card className="mt-4">
        <h3 className="font-serif text-[17px] font-bold">Answer likhne ka formula</h3>
        <div className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-ink-soft">
          <Row n="1" t="Definition" d="Pehli line mein term ka matlab — examiner yahi dhoondhta hai." />
          <Row n="2" t="Points" d="4-mark mein 4–5 points, 10-mark mein headings ke saath." />
          <Row n="3" t="Example / code" d="Chhota runnable example. Syntax ko neat likho." />
          <Row n="4" t="Table ya diagram" d="Jahan 'differentiate' likha ho, wahan table zaroor banao." />
          <Row n="5" t="Conclusion" d="Ek line mein faayda — answer complete lagta hai." />
        </div>
        <button onClick={() => go({ tab: "tricks" })} className="mt-3 text-[12.5px] font-semibold text-pen hover:underline">
          Last-minute cheat sheet dekho →
        </button>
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
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "todo" | "solid">("all");

  const shown = list.filter((x) => {
    const st = statusOf(s.ct2[x.id]?.box ?? 0);
    if (filter === "todo" && st === "solid") return false;
    if (filter === "solid" && st !== "solid") return false;
    if (!q.trim()) return true;
    return (x.q + " " + String(x.no)).toLowerCase().includes(q.trim().toLowerCase());
  });

  return (
    <div>
      <button onClick={onBack} className="mb-3 text-[12.5px] font-semibold text-ink-soft hover:text-ink">
        ← Question bank
      </button>

      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">Section {marks === 1 ? "I" : marks === 4 ? "II" : "III"}</div>
          <h2 className="font-serif text-[26px] font-bold leading-tight">
            {SECTION_META[marks].label} questions
            <span className="ml-2 align-middle text-[12px] font-sans font-normal text-ink-faint">{packedCount(s, list)}/{list.length} pakke</span>
          </h2>
        </div>
        <button onClick={onQueue} className="rounded-[10px] border border-rule-strong bg-card px-3 py-2 text-[12.5px] font-semibold hover:bg-[#fbf7ee]">
          Revision queue
        </button>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Question dhoondo… (jaise flexbox, json, box model)"
          className="min-w-0 flex-1 rounded-[10px] border border-rule bg-card px-3 py-2 text-[13px] outline-none placeholder:text-ink-faint focus:border-rule-strong"
        />
        <div className="flex gap-1 rounded-[10px] border border-rule bg-card p-0.5">
          {(
            [
              ["all", "Sab"],
              ["todo", "Baaki"],
              ["solid", "Pakke"],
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
                <span className="block text-[13.5px] font-medium leading-snug text-ink line-clamp-2">{x.q}</span>
                <span className="mt-1 flex items-center gap-2 text-[11px] text-ink-faint">
                  <span>Unit {x.unit}</span>
                  <span>·</span>
                  <span className={`inline-block h-1.5 w-1.5 rounded-full ${DOT[st]}`} />
                  <span>{STATUS_TEXT[st]}</span>
                  {!!s.ct2[x.id]?.writePct && (
                    <>
                      <span>·</span>
                      <span>likha {s.ct2[x.id].writePct}%</span>
                    </>
                  )}
                </span>
              </span>
              <span className="mt-1 text-ink-faint">→</span>
            </button>
          );
        })}
        {shown.length === 0 && <div className="px-4 py-8 text-center text-[13px] text-ink-faint">Kuch nahi mila. Filter hatao ya doosra keyword try karo.</div>}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- detail */

function Detail({ q, queue, onBack, onNext, onLeaveQueue }: { q: CT2Q; queue: string[] | null; onBack: () => void; onNext: (id: string) => void; onLeaveQueue: () => void }) {
  const s = useStore();
  const [mode, setMode] = useState<Mode>(queue ? "recall" : "read");
  const [revealed, setRevealed] = useState(false);
  const [hint, setHint] = useState(false);
  const [graded, setGraded] = useState<0 | 1 | 2 | null>(null);
  const box = s.ct2[q.id]?.box ?? 0;
  const st = statusOf(box);
  const queuePos = queue ? queue.indexOf(q.id) : -1;
  const sectionList = inSection(q.marks);
  const fallbackNext = sectionList[sectionList.findIndex((x) => x.id === q.id) + 1];
  const nextId = queue ? queue[queuePos + 1] : fallbackNext?.id;

  useEffect(() => {
    setRevealed(false);
    setHint(false);
    setGraded(null);
    window.scrollTo({ top: 0 });
  }, [q.id]);

  const grade = (lvl: 0 | 1 | 2) => {
    gradeCt2(q.id, lvl);
    setGraded(lvl);
  };

  useEffect(() => {
    if (mode !== "recall") return;
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "TEXTAREA" || (e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.code === "Space" && !revealed) {
        e.preventDefault();
        setRevealed(true);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [mode, revealed]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <button onClick={onBack} className="text-[12.5px] font-semibold text-ink-soft hover:text-ink">
          ← {SECTION_META[q.marks].label} questions
        </button>
        {queue && (
          <div className="flex items-center gap-2 text-[11.5px] text-ink-faint">
            <span>
              Queue {queuePos + 1}/{queue.length}
            </span>
            <button onClick={onLeaveQueue} className="underline hover:text-ink">
              band karo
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
          <span className="flex items-center gap-1.5">
            <span className={`inline-block h-1.5 w-1.5 rounded-full ${DOT[st]}`} />
            {STATUS_TEXT[st]}
          </span>
        </div>
        <h1 className="mt-2 font-serif text-[20px] font-bold leading-[1.35] text-ink sm:text-[24px]">{q.q}</h1>
      </div>

      <div className="mb-4 flex gap-1 rounded-[10px] border border-rule bg-card p-1">
        {(
          [
            ["read", "Padho"],
            ["recall", "Yaad karo"],
            ["write", "Likho"],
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
            <Answer q={q} />
          </Card>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button onClick={() => setMode("recall")} className="flex-1 rounded-[10px] bg-ink px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#2a3548]">
              Ab bina dekhe yaad karo →
            </button>
            <button onClick={() => setMode("write")} className="flex-1 rounded-[10px] border border-rule-strong bg-card px-4 py-2.5 text-[13.5px] font-semibold hover:bg-[#fbf7ee]">
              Likh ke check karo
            </button>
          </div>
        </div>
      )}

      {mode === "recall" && (
        <div className="space-y-4">
          {!revealed && (
            <Card className="border-dashed">
              <div className="eyebrow">Pehla step</div>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
                Screen se nazar hatao. Is question ka answer <b className="text-ink">apne shabdon mein</b> bolo ya copy par likho — definition, points,
                example. Phir model answer kholo aur milaao.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => setHint((v) => !v)} className="rounded-[9px] border border-rule bg-card px-3 py-1.5 text-[12px] font-semibold text-ink-soft hover:bg-[#fbf7ee]">
                  {hint ? "Structure chhupao" : "Structure hint"}
                </button>
                <button onClick={() => setRevealed(true)} className="rounded-[9px] bg-ink px-3.5 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#2a3548]">
                  Model answer kholo <span className="ml-1 hidden text-white/50 sm:inline">(space)</span>
                </button>
              </div>
              {hint && <Structure q={q} />}
            </Card>
          )}

          {revealed && (
            <>
              <Card className="rise">
                <Answer q={q} />
              </Card>

              {graded === null ? (
                <Card>
                  <div className="eyebrow">Imaandari se batao</div>
                  <p className="mt-1 text-[13px] text-ink-soft">Model answer se mila ke — tumhara answer kaisa tha?</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-3">
                    <button onClick={() => grade(0)} className="rounded-[10px] border border-[#e3b4ae] bg-[#fdf1ef] px-3 py-2.5 text-[13px] font-semibold text-stamp hover:bg-[#fbe7e4]">
                      Yaad nahi tha
                    </button>
                    <button onClick={() => grade(1)} className="rounded-[10px] border border-[#e6cf9f] bg-[#fdf6e6] px-3 py-2.5 text-[13px] font-semibold text-[#8a5a00] hover:bg-[#fbeed3]">
                      Aadha yaad tha
                    </button>
                    <button onClick={() => grade(2)} className="rounded-[10px] border border-[#b3d6c6] bg-[#eef8f2] px-3 py-2.5 text-[13px] font-semibold text-leaf hover:bg-[#e2f3ea]">
                      Pura yaad tha
                    </button>
                  </div>
                </Card>
              ) : (
                <Card className="pop">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-serif text-[17px] font-bold">
                        {graded === 2 ? "Shaabash — ye pakka ho gaya." : graded === 1 ? "Theek hai — thoda aur chahiye." : "Koi baat nahi, dobara aayega."}
                      </div>
                      <p className="mt-1 text-[13px] text-ink-soft">
                        {graded === 0 && "Ye question 8 minute mein wapas queue mein aa jayega. Abhi model answer ek baar zor se padho."}
                        {graded === 1 && "90 minute baad dobara poochhunga. Tab tak ise ek baar likh ke dekho."}
                        {graded === 2 && "Agla revision 1 din baad. Ab aage badho — ya likh ke confirm karo."}
                      </p>
                    </div>
                    <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${graded === 0 ? "bg-stamp" : graded === 1 ? "bg-[#d99a2b]" : "bg-leaf"}`} />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button onClick={() => setMode("write")} className="rounded-[9px] border border-rule-strong bg-card px-3 py-1.5 text-[12.5px] font-semibold hover:bg-[#fbf7ee]">
                      Ab likh ke check karo
                    </button>
                    {nextId ? (
                      <button onClick={() => onNext(nextId)} className="rounded-[9px] bg-ink px-3.5 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#2a3548]">
                        Agla question →
                      </button>
                    ) : (
                      <button onClick={onBack} className="rounded-[9px] bg-ink px-3.5 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#2a3548]">
                        {queue ? "Queue khatam — list par jao" : "Section khatam — list par jao"}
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

function Structure({ q }: { q: CT2Q }) {
  const outline = outlineOf(q);
  const points = q.blocks.filter((b) => b.t === "li").length;
  return (
    <div className="pop mt-3 rounded-[10px] bg-[#f7f2e6] p-3 text-[12.5px] leading-relaxed text-ink-soft">
      <div className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">Answer ka structure</div>
      {outline.length > 0 ? (
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {outline.map((h, i) => (
            <span key={h} className="flex items-center gap-1.5">
              <span className="rounded bg-card px-2 py-0.5 font-medium text-ink">{h}</span>
              {i < outline.length - 1 && <span className="text-ink-faint">→</span>}
            </span>
          ))}
        </div>
      ) : (
        <p className="mt-1.5">
          Definition → {points > 0 ? `${points} points` : "points"} → example → conclusion.
        </p>
      )}
      <p className="mt-2">
        Model answer mein <b className="text-ink">{points || 3} points</b> aur <b className="text-ink">{q.keys.length} key terms</b> hain — kam se kam{" "}
        {Math.max(3, Math.round(q.keys.length * 0.6))} terms likhna.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- answer view */

function Answer({ q }: { q: CT2Q }) {
  return (
    <div className="ans">
      {q.blocks.map((b, i) => {
        if (b.t === "h") return <h4 key={i}>{b.s}</h4>;
        if (b.t === "p") return <p key={i}>{b.s}</p>;
        if (b.t === "li") return <li key={i} className="list-none">{b.s}</li>;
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
          <span className="eyebrow">Bina dekhe likho</span>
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
          placeholder="Definition se shuru karo, points banao, example ya code likho, phir conclusion. Neeche se model answer mat dekho!"
          className="w-full resize-y rounded-[10px] border border-rule bg-[#fdfaf2] p-3 text-[13.5px] leading-relaxed outline-none focus:border-rule-strong"
        />
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            onClick={check}
            disabled={words < 3}
            className="rounded-[9px] bg-ink px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#2a3548] disabled:opacity-40"
          >
            Check karo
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
          <span className="ml-auto text-[11.5px] text-ink-faint">
            Best: {s.ct2[q.id]?.writePct ?? 0}%
          </span>
        </div>
      </Card>

      {checked && (
        <div className="pop space-y-4">
          <Card>
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-[17px] font-bold">Keyword coverage</h3>
              <span className="font-serif text-[22px] font-bold" style={{ color: pct >= 70 ? "var(--color-leaf)" : pct >= 40 ? "#a4690a" : "var(--color-stamp)" }}>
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
                ? "Bahut badhiya — examiner ko yahi terms chahiye. Ab answer ka flow ek baar dekh lo."
                : "Laal wale terms answer mein add karo. Ye wahi shabd hain jinhe dekh kar examiner marks deta hai. Model answer padh kar dobara likho."}
            </p>
          </Card>

          <Card>
            <h3 className="mb-2 font-serif text-[17px] font-bold">Model answer</h3>
            <Answer q={q} />
          </Card>
        </div>
      )}
    </div>
  );
}
