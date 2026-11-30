import { useState } from "react";
import { BoxModelLab, FlexLab, GridLab, UnitsLab, TransitionLab, ZIndexLab, ResponsiveLab } from "./labs/CssLabs";
import { ArrayLab, ConsoleLab, Playground } from "./labs/JsLabs";
import { cn } from "../utils/cn";

const LABS = [
  { id: "box", group: "CSS", label: "📦 Box Model", el: <BoxModelLab /> },
  { id: "flex", group: "CSS", label: "💪 Flexbox", el: <FlexLab /> },
  { id: "grid", group: "CSS", label: "🔲 Grid", el: <GridLab /> },
  { id: "units", group: "CSS", label: "📏 Units", el: <UnitsLab /> },
  { id: "trans", group: "CSS", label: "✨ Transition", el: <TransitionLab /> },
  { id: "z", group: "CSS", label: "🥞 z-index", el: <ZIndexLab /> },
  { id: "resp", group: "CSS", label: "📱 Responsive", el: <ResponsiveLab /> },
  { id: "arr", group: "JS", label: "🧮 Array Methods", el: <ArrayLab /> },
  { id: "con", group: "JS", label: "🖥️ Console", el: <ConsoleLab /> },
  { id: "play", group: "Code", label: "🛠️ Playground", el: <Playground /> },
];

export default function Lab() {
  const [id, setId] = useState("flex");
  const cur = LABS.find((l) => l.id === id)!;
  return (
    <div>
      <h2 className="text-2xl font-extrabold">🧪 Lab — Karke Seekho</h2>
      <p className="mb-4 text-sm text-slate-400">Dekhne se zyada, haath se karne se yaad rehta hai. Har cheez hila ke dekho, code ko tod ke dekho.</p>
      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
        {LABS.map((l) => (
          <button
            key={l.id}
            onClick={() => setId(l.id)}
            className={cn(
              "whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold transition",
              id === l.id ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30" : "bg-white/5 text-slate-300 hover:bg-white/10"
            )}
          >
            {l.label}
          </button>
        ))}
      </div>
      <div key={id}>{cur.el}</div>
    </div>
  );
}
