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
          "flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11.5px] tabular transition",
          running ? "border-[#e0b1ab] bg-[#fdf1ef] text-stamp" : "border-rule bg-card text-ink-soft hover:bg-[#fbf7ee]"
        )}
      >
        <span className={cn("h-1.5 w-1.5 rounded-full", running ? "bg-stamp" : "bg-ink-faint")} />
        {mm}:{ss}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="pop absolute right-0 top-9 z-50 w-60 rounded-[12px] border border-rule bg-card p-3.5 shadow-xl">
            <div className="flex gap-1 rounded-[8px] bg-[#f3ede0] p-0.5">
              {(["focus", "break"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => switchMode(m)}
                  className={cn("flex-1 rounded-[6px] py-1 text-[11px] font-semibold transition", mode === m ? "bg-card text-ink shadow-sm" : "text-ink-soft")}
                >
                  {m === "focus" ? "Focus 25" : "Break 5"}
                </button>
              ))}
            </div>
            <div className="mt-2 text-center font-mono text-[38px] font-bold leading-none tabular">{mm}:{ss}</div>
            <div className="mt-3 flex gap-1.5">
              <button onClick={toggle} className="flex-1 rounded-[8px] bg-ink py-1.5 text-[12px] font-semibold text-white hover:bg-[#2a3548]">
                {running ? "Pause" : "Start"}
              </button>
              <button onClick={reset} className="rounded-[8px] border border-rule px-2.5 text-[12px] text-ink-soft hover:bg-[#fbf7ee]">
                Reset
              </button>
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed text-ink-faint">25 minutes of focused work, phone out of reach. In the break, stand up and look away from the screen.</p>
          </div>
        </>
      )}
    </div>
  );
}
