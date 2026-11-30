import { useEffect, useRef, useState } from "react";
import { addPomodoro } from "../store";
import { cn } from "../utils/cn";

type Mode = "focus" | "break";
const LEN: Record<Mode, number> = { focus: 25 * 60, break: 5 * 60 };

function beep() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    [0, 0.25, 0.5].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g);
      g.connect(ctx.destination);
      o.frequency.value = 880;
      g.gain.value = 0.15;
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.15);
    });
  } catch {
    /* ignore */
  }
  navigator.vibrate?.(300);
}

export default function Pomodoro() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("focus");
  const [left, setLeft] = useState(LEN.focus);
  const [running, setRunning] = useState(false);
  const endRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    const i = setInterval(() => {
      const l = Math.max(0, Math.round((endRef.current - Date.now()) / 1000));
      setLeft(l);
      if (l === 0) {
        setRunning(false);
        beep();
        if (mode === "focus") {
          addPomodoro(25);
          setMode("break");
          setLeft(LEN.break);
        } else {
          setMode("focus");
          setLeft(LEN.focus);
        }
      }
    }, 500);
    return () => clearInterval(i);
  }, [running, mode]);

  const toggle = () => {
    if (!running) endRef.current = Date.now() + left * 1000;
    setRunning((r) => !r);
  };
  const reset = () => {
    setRunning(false);
    setLeft(LEN[mode]);
  };
  const switchMode = (m: Mode) => {
    setRunning(false);
    setMode(m);
    setLeft(LEN[m]);
  };

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold tabular-nums transition",
          running ? (mode === "focus" ? "bg-rose-500/30 text-rose-100" : "bg-emerald-500/30 text-emerald-100") : "bg-white/10 hover:bg-white/20"
        )}
      >
        🍅 {mm}:{ss}
      </button>
      {open && (
        <div className="pop absolute right-0 top-11 z-50 w-64 rounded-2xl border border-white/10 bg-slate-900/95 p-4 shadow-2xl backdrop-blur">
          <div className="mb-3 flex gap-2">
            {(["focus", "break"] as const).map((m) => (
              <button key={m} onClick={() => switchMode(m)} className={cn("flex-1 rounded-lg py-1.5 text-xs font-bold", mode === m ? "bg-indigo-500" : "bg-white/5")}>
                {m === "focus" ? "Focus 25" : "Break 5"}
              </button>
            ))}
          </div>
          <div className="text-center font-mono text-5xl font-extrabold tabular-nums">
            {mm}:{ss}
          </div>
          <div className="mt-3 flex gap-2">
            <button onClick={toggle} className="flex-1 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 py-2 text-sm font-extrabold">
              {running ? "⏸ Pause" : "▶ Start"}
            </button>
            <button onClick={reset} className="rounded-xl bg-white/10 px-3 text-sm">
              ↺
            </button>
          </div>
          <p className="mt-3 text-[11px] text-slate-400">25 min sirf padhai, phone door. Break mein pani piyo aur aankhein band karo. 🧘</p>
        </div>
      )}
    </div>
  );
}
