import { useState } from "react";
import Home from "./components/Home";
import Learn from "./components/Learn";
import Cards from "./components/Cards";
import Quiz from "./components/Quiz";
import Lab from "./components/Lab";
import Tricks from "./components/Tricks";
import Pomodoro from "./components/Pomodoro";
import Ct2 from "./components/Ct2";
import type { Nav, Tab } from "./components/ui";
import { useStore } from "./store";
import { cn } from "./utils/cn";

const TABS: { id: Tab; label: string; short: string }[] = [
  { id: "home", label: "Today", short: "Today" },
  { id: "ct2", label: "Question bank", short: "Q-Bank" },
  { id: "learn", label: "Topics", short: "Topics" },
  { id: "cards", label: "Flashcards", short: "Cards" },
  { id: "quiz", label: "Quiz", short: "Quiz" },
  { id: "lab", label: "Lab", short: "Lab" },
  { id: "tricks", label: "Cheat sheet", short: "Sheet" },
];

export default function App() {
  const [nav, setNav] = useState<Nav>({ tab: "home" });
  const [ct2Key, setCt2Key] = useState(0);
  const s = useStore();

  const go = (n: Nav) => {
    // tapping the active Q-Bank tab should go back to the section picker
    if (n.tab === "ct2" && nav.tab === "ct2" && !n.ct2) setCt2Key((k) => k + 1);
    setNav(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen text-ink">
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-2.5">
          <button onClick={() => go({ tab: "home" })} className="flex items-baseline gap-2 text-left">
            <span className="font-serif text-[19px] font-bold leading-none tracking-tight">Web Yaad Karo</span>
            <span className="hidden text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-faint sm:inline">CT-2 · BCA I</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-rule bg-card px-2.5 py-1 font-mono text-[11px] text-ink-soft sm:inline">{s.xp} XP</span>
            <Pomodoro />
          </div>
        </div>

        {/* desktop tabs */}
        <nav className="mx-auto hidden max-w-3xl gap-1 px-4 pb-0 sm:flex">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => go({ tab: t.id })}
              className={cn(
                "relative px-2.5 py-2 text-[13px] font-semibold transition",
                nav.tab === t.id ? "text-ink" : "text-ink-faint hover:text-ink-soft"
              )}
            >
              {t.label}
              <span className={cn("absolute inset-x-2 -bottom-px h-[2.5px] rounded-full transition", nav.tab === t.id ? "bg-pen" : "bg-transparent")} />
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-24 pt-5 sm:pb-10">
        {nav.tab === "home" && <Home go={go} />}
        {nav.tab === "ct2" && <Ct2 key={ct2Key} target={nav.ct2} go={go} />}
        {nav.tab === "learn" && <Learn topicId={nav.topicId} go={go} />}
        {nav.tab === "cards" && <Cards key={nav.topicId ?? "all"} topicId={nav.topicId} />}
        {nav.tab === "quiz" && <Quiz topicId={nav.topicId} go={go} />}
        {nav.tab === "lab" && <Lab />}
        {nav.tab === "tricks" && <Tricks go={go} />}
      </main>

      {/* mobile tabs */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper/95 backdrop-blur-md sm:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-7">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => go({ tab: t.id })}
              className={cn("flex flex-col items-center gap-1 py-2 text-[9.5px] font-semibold transition", nav.tab === t.id ? "text-pen" : "text-ink-faint")}
            >
              {t.short}
              <span className={cn("h-[2.5px] w-6 rounded-full", nav.tab === t.id ? "bg-pen" : "bg-transparent")} />
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
