import { useState, type ReactNode } from "react";
import { cn } from "../utils/cn";

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("card p-4 sm:p-5", className)}>{children}</div>;
}

export function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative overflow-hidden rounded-[10px] border border-[#24313f] bg-[#101a26]">
      <div className="flex items-center justify-between border-b border-[#24313f] px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#8496a8]">
        <span>{lang ?? "code"}</span>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }}
          className="rounded px-2 py-0.5 text-[10.5px] tracking-normal normal-case hover:bg-white/10"
        >
          {copied ? "copied ✓" : "copy"}
        </button>
      </div>
      <pre className="code-block overflow-x-auto border-0 bg-transparent px-4 py-3 text-[12.5px] leading-relaxed text-[#dbe7f3]">{code}</pre>
    </div>
  );
}

export function Bar({
  value,
  className,
  color = "var(--color-pen)",
}: {
  value: number;
  className?: string;
  color?: string;
}) {
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-[#e6ddca]", className)}>
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: color }}
      />
    </div>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold", className)}>
      {children}
    </span>
  );
}

export function SectionTitle({ kicker, title, sub }: { kicker?: string; title: string; sub?: string }) {
  return (
    <div className="mb-4">
      {kicker && <div className="eyebrow mb-1">{kicker}</div>}
      <h2 className="font-serif text-[26px] leading-tight font-bold tracking-tight text-ink sm:text-[30px]">{title}</h2>
      {sub && <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-ink-soft">{sub}</p>}
    </div>
  );
}

export type Tab = "home" | "ct2" | "learn" | "cards" | "quiz" | "lab" | "tricks";

export interface Ct2Target {
  marks?: 1 | 4 | 10;
  id?: string;
  queue?: boolean;
}

export interface Nav {
  tab: Tab;
  topicId?: string;
  ct2?: Ct2Target;
}
