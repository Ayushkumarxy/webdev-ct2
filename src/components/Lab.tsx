import { useState } from "react";
import { BoxModelLab, FlexLab, GridLab, UnitsLab, TransitionLab, ZIndexLab, ResponsiveLab } from "./labs/CssLabs";
import { ArrayLab, ConsoleLab, Playground } from "./labs/JsLabs";
import { cn } from "../utils/cn";

const LABS = [
  { id: "flex", group: "CSS", label: "Flexbox", el: <FlexLab /> },
  { id: "box", group: "CSS", label: "Box Model", el: <BoxModelLab /> },
  { id: "grid", group: "CSS", label: "Grid", el: <GridLab /> },
  { id: "units", group: "CSS", label: "Units", el: <UnitsLab /> },
  { id: "trans", group: "CSS", label: "Transition", el: <TransitionLab /> },
  { id: "z", group: "CSS", label: "z-index", el: <ZIndexLab /> },
  { id: "resp", group: "CSS", label: "Responsive", el: <ResponsiveLab /> },
  { id: "arr", group: "JS", label: "Array methods", el: <ArrayLab /> },
  { id: "con", group: "JS", label: "Console", el: <ConsoleLab /> },
  { id: "play", group: "Code", label: "Playground", el: <Playground /> },
];

export default function Lab() {
  const [id, setId] = useState("flex");
  const cur = LABS.find((l) => l.id === id)!;
  return (
    <div className="rise">
      <div className="eyebrow">Learn by changing it</div>
      <h2 className="font-serif text-[26px] font-bold leading-tight">Lab</h2>
      <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink-soft">
        Move a slider and watch the layout respond. The panel is deliberately dark, like the browser devtools you will use in the practical exam.
      </p>

      <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-1">
        {LABS.map((l) => (
          <button
            key={l.id}
            onClick={() => setId(l.id)}
            className={cn(
              "whitespace-nowrap rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition",
              id === l.id ? "border-ink bg-ink text-white" : "border-rule bg-card text-ink-soft hover:bg-[#fbf7ee]"
            )}
          >
            {l.group} · {l.label}
          </button>
        ))}
      </div>

      <div className="dark-island mt-3 p-3 sm:p-4" key={id}>
        {cur.el}
      </div>

      <div className="card mt-3 p-3.5">
        <h3 className="font-serif text-[15px] font-bold">For the exam</h3>
        <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">
          The code under each demo is what you write in the answer. Change one value at a time, then type the snippet once by hand — copying it will not make it stick.
        </p>
      </div>
    </div>
  );
}
