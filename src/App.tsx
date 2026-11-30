import { useState } from "react";
import Home from "./components/Home";
import Learn from "./components/Learn";
import Cards from "./components/Cards";
import Quiz from "./components/Quiz";
import Lab from "./components/Lab";
import Writer from "./components/Writer";
import Tricks from "./components/Tricks";
import Pomodoro from "./components/Pomodoro";
import type { Nav, Tab } from "./components/ui";
import { useStore } from "./store";
import { cn } from "./utils/cn";

const TABS: { id: Tab; label: string; emoji: string }[] = [
  { id: "home", label: "Home", emoji: "🏠" },
  { id: "learn", label: "Padho", emoji: "📚" },
  { id: "cards", label: "Cards", emoji: "🃏" },
  { id: "quiz", label: "Quiz", emoji: "🎯" },
  { id: "lab", label: "Lab", emoji: "🧪" },
  { id: "write", label: "Likho", emoji: "✍️" },
  { id: "tricks", label: "Tricks", emoji: "🧠" },
];

export default function App() {
  const [nav, setNav] = useState<Nav>({ tab: "home" });
  const s = useStore();

  const go = (n: Nav) => {
    setNav(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-aurora min-h-screen text-slate-100">
      {/* top bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
          <button onClick={() => go({ tab: "home" })} className="flex items-center gap-2 text-left">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-lg font-black shadow-lg shadow-indigo-500/30">
              {"</>"}
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold">Web Yaad Karo</span>
              <span className="block text-[10px] text-slate-400">BCA · Rungta University</span>
            </span>
          </button>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-300 sm:inline">⭐ {s.xp} XP</span>
            <Pomodoro />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl gap-6 px-4 pb-28 pt-5 lg:pb-10">
        {/* desktop sidebar */}
        <aside className="sticky top-20 hidden h-fit w-48 shrink-0 lg:block">
          <nav className="space-y-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => go({ tab: t.id })}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                  nav.tab === t.id ? "bg-gradient-to-r from-indigo-500/30 to-fuchsia-500/20 text-white ring-1 ring-white/10" : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <span className="text-lg">{t.emoji}</span>
                {t.label}
              </button>
            ))}
          </nav>
          <div className="glass mt-6 rounded-xl p-3 text-xs text-slate-400">
            💡 <b className="text-slate-200">Rule:</b> Padho → Bina dekhe yaad karo → Test do → Dohrao.
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          {nav.tab === "home" && <Home go={go} />}
          {nav.tab === "learn" && <Learn topicId={nav.topicId} go={go} />}
          {nav.tab === "cards" && <Cards key={nav.topicId ?? "all"} topicId={nav.topicId} />}
          {nav.tab === "quiz" && <Quiz topicId={nav.topicId} go={go} />}
          {nav.tab === "lab" && <Lab />}
          {nav.tab === "write" && <Writer key={nav.topicId ?? "w"} topicId={nav.topicId} />}
          {nav.tab === "tricks" && <Tricks go={go} />}
        </main>
      </div>

      {/* mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/85 backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-7">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => go({ tab: t.id })}
              className={cn("flex flex-col items-center gap-0.5 py-2 text-[10px] font-bold transition", nav.tab === t.id ? "text-white" : "text-slate-500")}
            >
              <span className={cn("text-xl transition", nav.tab === t.id && "-translate-y-0.5 scale-110")}>{t.emoji}</span>
              {t.label}
              <span className={cn("h-0.5 w-5 rounded-full", nav.tab === t.id ? "bg-fuchsia-400" : "bg-transparent")} />
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
