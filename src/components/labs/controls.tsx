import { cn } from "../../utils/cn";

export function Seg<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly T[]; onChange: (v: T) => void }) {
  return (
    <div className="mb-3">
      <div className="mb-1 font-mono text-[11px] text-indigo-300">{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={cn(
              "rounded-lg px-2.5 py-1 font-mono text-[11px] transition",
              value === o ? "bg-indigo-500 text-white shadow shadow-indigo-500/40" : "bg-white/5 text-slate-300 hover:bg-white/10"
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Slider({ label, value, min, max, step = 1, unit = "px", onChange }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void }) {
  return (
    <label className="mb-3 block">
      <div className="mb-1 flex justify-between font-mono text-[11px]">
        <span className="text-indigo-300">{label}</span>
        <span className="text-slate-300">
          {value}
          {unit}
        </span>
      </div>
      <input type="range" className="w-full" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function LabShell({ title, desc, controls, children, code }: { title: string; desc: string; controls: React.ReactNode; children: React.ReactNode; code: string }) {
  return (
    <div className="fade-up">
      <h3 className="text-lg font-extrabold">{title}</h3>
      <p className="mb-3 text-sm text-slate-400">{desc}</p>
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <div className="glass rounded-2xl p-4">{controls}</div>
        <div className="min-w-0 space-y-3">
          <div className="glass overflow-auto rounded-2xl p-4">{children}</div>
          <pre className="code-block overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-3 text-[12px] leading-relaxed text-emerald-200">{code}</pre>
        </div>
      </div>
    </div>
  );
}
