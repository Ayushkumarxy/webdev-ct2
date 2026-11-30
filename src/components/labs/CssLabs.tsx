import { useEffect, useState } from "react";
import { LabShell, Seg, Slider } from "./controls";
import { cn } from "../../utils/cn";

/* ---------------- Box Model ---------------- */
export function BoxModelLab() {
  const [w, setW] = useState(160);
  const [p, setP] = useState(16);
  const [b, setB] = useState(6);
  const [m, setM] = useState(16);
  const [bs, setBs] = useState<"content-box" | "border-box">("content-box");

  const outer = bs === "content-box" ? w + 2 * (p + b) : w;
  const content = bs === "content-box" ? w : Math.max(0, w - 2 * (p + b));
  const total = outer + 2 * m;

  return (
    <LabShell
      title="📦 Box Model"
      desc="Move the sliders to see how content, padding, border and margin add up. Toggle box-sizing and watch the total width change."
      controls={
        <>
          <Slider label="width" value={w} min={80} max={240} onChange={setW} />
          <Slider label="padding" value={p} min={0} max={40} onChange={setP} />
          <Slider label="border" value={b} min={0} max={20} onChange={setB} />
          <Slider label="margin" value={m} min={0} max={40} onChange={setM} />
          <Seg label="box-sizing" value={bs} options={["content-box", "border-box"] as const} onChange={setBs} />
        </>
      }
      code={`.box {
  width: ${w}px;
  padding: ${p}px;
  border: ${b}px solid;
  margin: ${m}px;
  box-sizing: ${bs};
}
/* Border-box width  = ${outer}px (margin chhodkar)
   Content width     = ${content}px
   Total space (+margin) = ${total}px */`}
    >
      <div className="flex min-h-[300px] items-center justify-center overflow-auto">
        <div style={{ padding: m, background: "rgba(251,146,60,.35)", outline: "1px dashed #fb923c" }} className="relative inline-block">
          <span className="absolute left-1 top-0 text-[10px] font-bold text-orange-200">margin</span>
          <div style={{ width: w, padding: p, border: `${b}px solid #facc15`, boxSizing: bs, background: "rgba(74,222,128,.4)" }} className="relative">
            <span className="absolute left-1 top-0 text-[10px] font-bold text-green-100">padding</span>
            <div className="flex h-16 items-center justify-center bg-sky-500/80 text-xs font-bold">content {content}px</div>
          </div>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
        <span className="rounded bg-sky-500/30 px-2 py-0.5">Content</span>
        <span className="rounded bg-green-500/30 px-2 py-0.5">Padding</span>
        <span className="rounded bg-yellow-400/30 px-2 py-0.5">Border</span>
        <span className="rounded bg-orange-400/30 px-2 py-0.5">Margin</span>
        <span className="ml-auto font-bold text-white">Total = {total}px</span>
      </div>
    </LabShell>
  );
}

/* ---------------- Flexbox ---------------- */
export function FlexLab() {
  const [dir, setDir] = useState<"row" | "row-reverse" | "column" | "column-reverse">("row");
  const [jc, setJc] = useState<"flex-start" | "center" | "flex-end" | "space-between" | "space-around" | "space-evenly">("flex-start");
  const [ai, setAi] = useState<"stretch" | "flex-start" | "center" | "flex-end">("stretch");
  const [wrap, setWrap] = useState<"nowrap" | "wrap">("nowrap");
  const [gap, setGap] = useState(8);
  const [n, setN] = useState(4);
  const colors = ["bg-rose-500", "bg-amber-500", "bg-emerald-500", "bg-sky-500", "bg-violet-500", "bg-pink-500", "bg-teal-500", "bg-orange-500"];

  return (
    <LabShell
      title="💪 Flexbox Playground"
      desc="Justify controls the main axis, align controls the cross axis. Switch direction to column and watch them swap."
      controls={
        <>
          <Seg label="flex-direction" value={dir} options={["row", "row-reverse", "column", "column-reverse"] as const} onChange={setDir} />
          <Seg label="justify-content (MAIN)" value={jc} options={["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"] as const} onChange={setJc} />
          <Seg label="align-items (CROSS)" value={ai} options={["stretch", "flex-start", "center", "flex-end"] as const} onChange={setAi} />
          <Seg label="flex-wrap" value={wrap} options={["nowrap", "wrap"] as const} onChange={setWrap} />
          <Slider label="gap" value={gap} min={0} max={30} onChange={setGap} />
          <Slider label="items" value={n} min={1} max={8} unit="" onChange={setN} />
        </>
      }
      code={`.container {
  display: flex;
  flex-direction: ${dir};
  justify-content: ${jc};
  align-items: ${ai};
  flex-wrap: ${wrap};
  gap: ${gap}px;
}`}
    >
      <div
        className="h-72 rounded-xl border border-dashed border-white/25 p-2"
        style={{ display: "flex", flexDirection: dir, justifyContent: jc, alignItems: ai, flexWrap: wrap, gap }}
      >
        {Array.from({ length: n }).map((_, i) => (
          <div
            key={i}
            className={cn("flex min-h-10 min-w-14 items-center justify-center rounded-lg px-3 text-sm font-bold shadow", colors[i])}
            style={{ height: ai === "stretch" ? undefined : 40 + (i % 3) * 22, width: wrap === "wrap" ? 110 : undefined }}
          >
            {i + 1}
          </div>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-slate-400">
        Main axis: {dir.startsWith("row") ? "→ horizontal" : "↓ vertical"} · Cross axis: {dir.startsWith("row") ? "↓ vertical" : "→ horizontal"}
      </p>
    </LabShell>
  );
}

/* ---------------- Grid ---------------- */
export function GridLab() {
  const [cols, setCols] = useState("repeat(3, 1fr)");
  const [gap, setGap] = useState(10);
  const [span, setSpan] = useState(true);
  const [n, setN] = useState(7);
  const opts = ["repeat(3, 1fr)", "1fr 2fr", "120px 1fr 1fr", "repeat(auto-fit, minmax(90px, 1fr))"] as const;

  return (
    <LabShell
      title="🔲 CSS Grid Playground"
      desc="Grid is a two-dimensional graph sheet and fr is a share of the free space. Give the first item span 2 and see what happens."
      controls={
        <>
          <Seg label="grid-template-columns" value={cols as (typeof opts)[number]} options={opts} onChange={setCols} />
          <Slider label="gap" value={gap} min={0} max={30} onChange={setGap} />
          <Slider label="items" value={n} min={2} max={12} unit="" onChange={setN} />
          <label className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
            <input type="checkbox" checked={span} onChange={(e) => setSpan(e.target.checked)} /> item 1 → grid-column: span 2
          </label>
        </>
      }
      code={`.grid {
  display: grid;
  grid-template-columns: ${cols};
  gap: ${gap}px;
}${span ? "\n.item-1 { grid-column: span 2; }" : ""}`}
    >
      <div className="rounded-xl border border-dashed border-white/25 p-2" style={{ display: "grid", gridTemplateColumns: cols, gap }}>
        {Array.from({ length: n }).map((_, i) => (
          <div
            key={i}
            className="flex h-16 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 to-indigo-500 text-sm font-bold"
            style={i === 0 && span ? { gridColumn: "span 2" } : undefined}
          >
            {i + 1}
          </div>
        ))}
      </div>
    </LabShell>
  );
}

/* ---------------- Units ---------------- */
export function UnitsLab() {
  const [root, setRoot] = useState(16);
  const [parent, setParent] = useState(20);
  const [vw, setVw] = useState(typeof window !== "undefined" ? window.innerWidth : 1024);
  const [vh, setVh] = useState(typeof window !== "undefined" ? window.innerHeight : 700);
  useEffect(() => {
    const f = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
    };
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  const rows: [string, string, number][] = [
    ["1rem", `1 × root(${root}px)`, root],
    ["2rem", `2 × root(${root}px)`, root * 2],
    ["1em", `1 × parent(${parent}px)`, parent],
    ["2em", `2 × parent(${parent}px)`, parent * 2],
    ["10vw", `10% of viewport width (${vw}px)`, vw * 0.1],
    ["10vh", `10% of viewport height (${vh}px)`, vh * 0.1],
  ];

  return (
    <LabShell
      title="📏 CSS Units: px, %, em, rem, vw, vh"
      desc="Change the root and parent font sizes: rem follows the root only, em follows the parent. Resize the window to see vw and vh react."
      controls={
        <>
          <Slider label="html (root) font-size" value={root} min={10} max={28} onChange={setRoot} />
          <Slider label="parent font-size" value={parent} min={10} max={36} onChange={setParent} />
          <p className="font-mono text-[11px] text-slate-400">EM = Mummy (parent) · REM = Root (html)</p>
        </>
      }
      code={`html     { font-size: ${root}px; }
.parent  { font-size: ${parent}px; }
.a { font-size: 2rem; }  /* ${root * 2}px  */
.b { font-size: 2em;  }  /* ${parent * 2}px */
.c { width: 50%; }       /* half parent   */
.d { width: 10vw; }      /* ${Math.round(vw * 0.1)}px */`}
    >
      <div className="space-y-2">
        {rows.map(([u, how, px]) => (
          <div key={u} className="flex items-center gap-3 text-xs">
            <span className="w-12 shrink-0 font-mono font-bold text-amber-300">{u}</span>
            <div className="h-6 rounded bg-gradient-to-r from-sky-500 to-indigo-500 transition-all" style={{ width: Math.min(px, 400), maxWidth: "60%" }} />
            <span className="text-slate-300">
              = <b>{Math.round(px)}px</b> <span className="hidden text-slate-500 sm:inline">({how})</span>
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-white/5 p-3">
        <div className="mb-2 text-[11px] font-bold text-indigo-300">em compounds when nested (1.5em):</div>
        <div style={{ fontSize: parent }} className="rounded bg-sky-500/20 p-1">
          parent {parent}px
          <div style={{ fontSize: "1.5em" }} className="rounded bg-sky-500/20 p-1">
            1.5em → {parent * 1.5}px
            <div style={{ fontSize: "1.5em" }} className="rounded bg-sky-500/20 p-1">
              1.5em → {parent * 2.25}px 😮
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <div className="mb-1 text-[11px] text-slate-400">% of the parent:</div>
        <div className="rounded bg-white/10 p-1">
          <div className="rounded bg-emerald-500/70 px-2 py-1 text-xs font-bold" style={{ width: "50%" }}>
            width: 50%
          </div>
        </div>
      </div>
    </LabShell>
  );
}

/* ---------------- Transition / Transform ---------------- */
export function TransitionLab() {
  const [dur, setDur] = useState(0.6);
  const [delay, setDelay] = useState(0);
  const [timing, setTiming] = useState<"ease" | "linear" | "ease-in" | "ease-out" | "ease-in-out">("ease");
  const [tx, setTx] = useState(true);
  const [rot, setRot] = useState(true);
  const [sc, setSc] = useState(true);
  const [skew, setSkew] = useState(false);
  const [on, setOn] = useState(false);

  const parts = [tx && "translateX(120px)", rot && "rotate(180deg)", sc && "scale(1.3)", skew && "skewX(20deg)"].filter(Boolean).join(" ") || "none";

  return (
    <LabShell
      title="✨ Transition & Transform"
      desc="Hover or tap the box. transition smooths the change; transform does the moving (translate, rotate, scale, skew)."
      controls={
        <>
          <Slider label="duration" value={dur} min={0.1} max={3} step={0.1} unit="s" onChange={setDur} />
          <Slider label="delay" value={delay} min={0} max={2} step={0.1} unit="s" onChange={setDelay} />
          <Seg label="timing-function" value={timing} options={["ease", "linear", "ease-in", "ease-out", "ease-in-out"] as const} onChange={setTiming} />
          <div className="space-y-1 font-mono text-[11px] text-slate-300">
            {([["translateX", tx, setTx], ["rotate", rot, setRot], ["scale", sc, setSc], ["skew", skew, setSkew]] as const).map(([l, v, f]) => (
              <label key={l} className="flex items-center gap-2">
                <input type="checkbox" checked={v} onChange={(e) => f(e.target.checked)} /> {l}
              </label>
            ))}
          </div>
        </>
      }
      code={`.box {
  transition: all ${dur}s ${timing} ${delay}s;
}
.box:hover {
  transform: ${parts};
  background: #f59e0b;
}`}
    >
      <div className="flex h-56 items-center overflow-hidden rounded-xl bg-black/20 px-6" onMouseLeave={() => setOn(false)}>
        <div
          onMouseEnter={() => setOn(true)}
          onClick={() => setOn((v) => !v)}
          className="flex h-20 w-20 cursor-pointer select-none items-center justify-center rounded-2xl text-xs font-extrabold shadow-xl"
          style={{
            transition: `all ${dur}s ${timing} ${delay}s`,
            transform: on ? parts : "none",
            background: on ? "#f59e0b" : "#6366f1",
          }}
        >
          HOVER ME
        </div>
      </div>
    </LabShell>
  );
}

/* ---------------- z-index & overflow ---------------- */
export function ZIndexLab() {
  const [z, setZ] = useState([1, 2, 3]);
  const [pos, setPos] = useState<"static" | "relative">("relative");
  const [ov, setOv] = useState<"visible" | "hidden" | "scroll" | "auto">("visible");
  const cols = ["bg-rose-500", "bg-emerald-500", "bg-sky-500"];

  return (
    <LabShell
      title="🥞 z-index & overflow"
      desc="z-index has no effect on static elements. Set position to relative, then change the numbers and try the overflow values."
      controls={
        <>
          <Seg label="position" value={pos} options={["static", "relative"] as const} onChange={setPos} />
          {z.map((v, i) => (
            <Slider key={i} label={`Box ${"ABC"[i]} z-index`} value={v} min={-2} max={9} unit="" onChange={(x) => setZ((a) => a.map((q, j) => (j === i ? x : q)))} />
          ))}
          <Seg label="overflow" value={ov} options={["visible", "hidden", "scroll", "auto"] as const} onChange={setOv} />
        </>
      }
      code={`.A { position: ${pos}; z-index: ${z[0]}; }
.B { position: ${pos}; z-index: ${z[1]}; }
.C { position: ${pos}; z-index: ${z[2]}; }
.scrollbox { overflow: ${ov}; }`}
    >
      <div className="relative h-40">
        {z.map((v, i) => (
          <div
            key={i}
            className={cn("flex h-24 w-32 items-end justify-end rounded-xl p-2 text-xs font-extrabold shadow-xl", cols[i])}
            style={{ position: pos, zIndex: v, left: i * 50, top: i * 20, marginTop: pos === "static" ? (i === 0 ? 0 : -76) : 0, marginLeft: pos === "static" ? i * 50 : 0 }}
          >
            {"ABC"[i]} · z:{v}
          </div>
        ))}
      </div>
      <div className="mt-2 text-[11px] text-slate-400">
        This overlap — {pos === "static" ? "static: z-index is ignored, DOM order decides (C sits on top)." : "relative: the bigger z-index wins."}
      </div>
      <div className="mt-4">
        <div className="mb-1 text-[11px] font-bold text-indigo-300">overflow: {ov}</div>
        <div className="h-24 w-48 rounded-lg border-2 border-dashed border-amber-400 p-1 text-xs" style={{ overflow: ov }}>
          <div className="h-40 w-64 rounded bg-gradient-to-br from-amber-500/70 to-pink-500/70 p-2 font-semibold">
            Content larger than its box. Visible spills out, hidden clips, scroll and auto add scrollbars.
          </div>
        </div>
      </div>
    </LabShell>
  );
}

/* ---------------- Responsive / Mobile-first ---------------- */
export function ResponsiveLab() {
  const [width, setWidth] = useState(360);
  const [mode, setMode] = useState<"mobile-first (min-width)" | "desktop-first (max-width)">("mobile-first (min-width)");
  const cols = width >= 1024 ? 4 : width >= 768 ? 2 : 1;
  const bp = width >= 1024 ? "≥1024 (desktop)" : width >= 768 ? "≥768 (tablet)" : "<768 (mobile)";
  const mf = mode.startsWith("mobile");

  return (
    <LabShell
      title="📱 Responsive & Mobile-First"
      desc="Change the frame width and the layout adapts. Note the code below: mobile-first uses min-width, desktop-first uses max-width."
      controls={
        <>
          <Slider label="viewport width" value={width} min={280} max={1100} step={10} onChange={setWidth} />
          <Seg label="approach" value={mode} options={["mobile-first (min-width)", "desktop-first (max-width)"] as const} onChange={setMode} />
          <div className="rounded-lg bg-white/5 p-2 font-mono text-[11px] text-amber-300">
            Active: {bp}
            <br />
            Columns: {cols}
          </div>
        </>
      }
      code={
        mf
          ? `/* base = MOBILE */
.cards { grid-template-columns: 1fr; }
@media (min-width: 768px)  { .cards { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .cards { grid-template-columns: repeat(4, 1fr); } }`
          : `/* base = DESKTOP */
.cards { grid-template-columns: repeat(4, 1fr); }
@media (max-width: 1023px) { .cards { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 767px)  { .cards { grid-template-columns: 1fr; } }`
      }
    >
      <div className="overflow-x-auto">
        <div className="mx-auto rounded-xl border-2 border-indigo-400/50 bg-slate-900 transition-all" style={{ width: Math.min(width, 1100) }}>
          <div className="flex items-center justify-between border-b border-white/10 p-2 text-xs font-bold">
            <span>🌐 MySite</span>
            {width >= 768 ? (
              <span className="flex gap-3 text-slate-300">
                <span>Home</span>
                <span>About</span>
                <span>Contact</span>
              </span>
            ) : (
              <span className="text-lg">☰</span>
            )}
          </div>
          <div className="grid gap-2 p-2" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex h-16 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-xs font-bold">
                Card {i + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </LabShell>
  );
}
