import { useEffect, useRef, useState } from "react";
import { cn } from "../../utils/cn";

/* ---------------- Array methods visualizer ---------------- */
type Method = "forEach" | "map" | "filter" | "find" | "reduce";
const ARR = [3, 8, 5, 12, 7, 2];

const CALLBACKS: Record<Method, { label: string; fn: (n: number, acc?: number) => unknown }[]> = {
  forEach: [
    { label: "n => console.log(n)", fn: (n) => n },
    { label: "n => console.log(n * 10)", fn: (n) => n * 10 },
  ],
  map: [
    { label: "n => n * 2", fn: (n) => n * 2 },
    { label: "n => n * n", fn: (n) => n * n },
    { label: "n => n + 10", fn: (n) => n + 10 },
  ],
  filter: [
    { label: "n => n > 5", fn: (n) => n > 5 },
    { label: "n => n % 2 === 0", fn: (n) => n % 2 === 0 },
    { label: "n => n % 2 !== 0", fn: (n) => n % 2 !== 0 },
  ],
  find: [
    { label: "n => n > 5", fn: (n) => n > 5 },
    { label: "n => n % 2 === 0", fn: (n) => n % 2 === 0 },
    { label: "n => n > 100", fn: (n) => n > 100 },
  ],
  reduce: [
    { label: "(acc, n) => acc + n   // sum", fn: (n, acc = 0) => acc + n },
    { label: "(acc, n) => Math.max(acc, n)   // max", fn: (n, acc = 0) => Math.max(acc, n) },
  ],
};

const INFO: Record<Method, { ret: string; tip: string }> = {
  forEach: { ret: "undefined", tip: "Foreman: kaam karwata hai, kuch wapas nahi deta." },
  map: { ret: "naya array (same length)", tip: "Naksha: har item ka naya roop." },
  filter: { ret: "naya array (chhota ho sakta)", tip: "Chhalni: sirf pass hone wale." },
  find: { ret: "PEHLA matching item (ya undefined)", tip: "Khoj: pehla milte hi ruk jata hai." },
  reduce: { ret: "ek single value", tip: "Sabko ek mein ghol do (sum/max)." },
};

export function ArrayLab() {
  const [method, setMethod] = useState<Method>("map");
  const [cbi, setCbi] = useState(0);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const cb = CALLBACKS[method][cbi] ?? CALLBACKS[method][0];

  useEffect(() => {
    setCbi(0);
    setStep(-1);
    setRunning(false);
  }, [method]);
  useEffect(() => {
    setStep(-1);
    setRunning(false);
  }, [cbi]);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      const last = step >= ARR.length - 1;
      const found = method === "find" && step >= 0 && Boolean(cb.fn(ARR[step]));
      if (last || found) setRunning(false);
      else setStep(step + 1);
    }, 700);
    return () => clearTimeout(t);
  }, [running, step, method, cb]);

  // per-item results up to step
  const upto = ARR.slice(0, Math.max(0, step + 1));
  let acc = 0;
  const results = upto.map((n) => {
    if (method === "reduce") {
      acc = cb.fn(n, acc) as number;
      return acc;
    }
    return cb.fn(n);
  });
  const foundAt = method === "find" ? results.findIndex(Boolean) : -1;
  const done = !running && step >= 0;

  let finalOut = "";
  if (done) {
    if (method === "forEach") finalOut = "undefined";
    else if (method === "map") finalOut = JSON.stringify(results);
    else if (method === "filter") finalOut = JSON.stringify(upto.filter((_, i) => results[i]));
    else if (method === "find") finalOut = foundAt >= 0 ? String(upto[foundAt]) : "undefined";
    else finalOut = String(results[results.length - 1]);
  }

  const code = `const nums = [${ARR.join(", ")}];
const result = nums.${method}(${cb.label.includes("//") ? cb.label.split("//")[0].trim() : cb.label}${method === "reduce" ? ", 0" : ""});`;

  return (
    <div className="fade-up">
      <h3 className="text-lg font-extrabold">🧮 Array Methods Visualizer</h3>
      <p className="mb-3 text-sm text-slate-400">forEach · map · filter · find · reduce — step by step dekho ki callback har item par kya karta hai.</p>

      <div className="mb-3 flex flex-wrap gap-2">
        {(Object.keys(CALLBACKS) as Method[]).map((m) => (
          <button key={m} onClick={() => setMethod(m)} className={cn("rounded-lg px-3 py-1.5 font-mono text-xs font-bold", method === m ? "bg-indigo-500" : "bg-white/5 hover:bg-white/10")}>
            .{m}()
          </button>
        ))}
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        {CALLBACKS[method].map((c, i) => (
          <button key={c.label} onClick={() => setCbi(i)} className={cn("rounded-lg px-2.5 py-1 font-mono text-[11px]", cbi === i ? "bg-fuchsia-500/80" : "bg-white/5 hover:bg-white/10")}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="glass rounded-2xl p-4">
        <div className="flex flex-wrap gap-2">
          {ARR.map((n, i) => {
            const active = i === step;
            const r = i <= step ? results[i] : undefined;
            const passed = i <= step && Boolean(r);
            const skipped = method === "find" && foundAt >= 0 && i > foundAt;
            return (
              <div key={i} className={cn("flex w-14 flex-col items-center gap-1 transition", skipped && "opacity-30")}>
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl border-2 text-lg font-extrabold transition-all",
                    active ? "scale-110 border-amber-400 bg-amber-500/30" : "border-white/15 bg-white/5",
                    (method === "filter" || method === "find") && i <= step && !active && (passed ? "border-emerald-400 bg-emerald-500/20" : "border-rose-400/60 bg-rose-500/10 opacity-60")
                  )}
                >
                  {n}
                </div>
                <div className="h-8 text-center font-mono text-[11px] text-slate-300">
                  {i <= step && (method === "map" || method === "reduce") && <span className="pop text-emerald-300">→ {String(r)}</span>}
                  {i <= step && (method === "filter" || method === "find") && <span className="pop">{passed ? "✔ true" : "✘ false"}</span>}
                  {i <= step && method === "forEach" && <span className="pop text-sky-300">log {String(r)}</span>}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setStep(0);
              setRunning(true);
            }}
            className="rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-extrabold"
          >
            ▶ Run
          </button>
          <button onClick={() => { setRunning(false); setStep(-1); }} className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold">
            Reset
          </button>
          <span className="text-xs text-slate-400">
            Returns: <b className="text-amber-300">{INFO[method].ret}</b>
          </span>
        </div>

        {done && (
          <div className="pop mt-3 rounded-xl bg-emerald-500/10 p-3 font-mono text-sm text-emerald-200">
            result = {finalOut}
          </div>
        )}
        <p className="mt-3 text-xs text-amber-200">🧠 {INFO[method].tip}</p>
      </div>
      <pre className="code-block mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-3 text-[12px] text-emerald-200">{code}</pre>
    </div>
  );
}

/* ---------------- JS console ---------------- */
const SAMPLES: Record<string, string> = {
  "let / const": `let a = 1;
a = 2;
const b = [1, 2];
b.push(3);          // allowed (contents)
console.log(a, b);

try {
  const PI = 3.14;
  PI = 3;           // error!
} catch (e) {
  console.log("Error:", e.message);
}

{
  let blockScoped = "andar";
  var leaky = "bahar bhi dikhta";
}
console.log(typeof blockScoped, leaky);`,
  "ES6 magic": `const name = "Ravi", marks = 85;
console.log(\`\${name} ne \${marks + 5} marks laye!\`);

const add = (a, b) => a + b;
console.log("add:", add(2, 3));

const stu = { name: "Anu", age: 18, city: "Raipur" };
const { name: n, age } = stu;
console.log(n, age);

const [x, y] = [10, 20];
console.log("swap:", [y, x]);
console.log([...[1, 2], ...[3]]);`,
  "Array methods": `const nums = [1, 2, 3, 4, 5, 6];
nums.forEach(n => console.log("item", n));
console.log("map   :", nums.map(n => n * 2));
console.log("filter:", nums.filter(n => n % 2 === 0));
console.log("find  :", nums.find(n => n > 3));
console.log("reduce:", nums.reduce((a, b) => a + b, 0));`,
  "JSON": `const stu = { name: "Ravi", skills: ["HTML", "CSS"], age: 18 };
const str = JSON.stringify(stu);
console.log(str, typeof str);

const back = JSON.parse(str);
console.log(back.skills[1], typeof back);

// valid JSON?
try { JSON.parse("{'name': 'Ravi'}"); }
catch (e) { console.log("Invalid JSON:", e.message); }`,
  "fetch()": `// Internet chahiye
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(res => {
    console.log("status:", res.status, "ok:", res.ok);
    return res.json();
  })
  .then(user => console.log(user.name, "-", user.email))
  .catch(err => console.log("Error:", err.message));`,
  "== vs ===": `console.log(5 == "5");     // true
console.log(5 === "5");    // false
console.log("5" + 2);      // "52"
console.log("5" - 2);      // 3
console.log(typeof null);  // object
console.log(typeof undefined, typeof 42, typeof "x", typeof true);
console.log(0.1 + 0.2 === 0.3);  // false!
console.log(Boolean(""), Boolean("0"), Boolean(0));`,
};

type Line = { kind: "log" | "err"; text: string };

export function ConsoleLab() {
  const [name, setName] = useState("let / const");
  const [code, setCode] = useState(SAMPLES["let / const"]);
  const [out, setOut] = useState<Line[]>([]);

  const fmt = (v: unknown): string => {
    if (typeof v === "string") return v;
    if (v === undefined) return "undefined";
    if (typeof v === "function") return "[Function]";
    try {
      return JSON.stringify(v);
    } catch {
      return String(v);
    }
  };

  const run = async () => {
    const lines: Line[] = [];
    const push = (kind: Line["kind"]) => (...a: unknown[]) => {
      lines.push({ kind, text: a.map(fmt).join(" ") });
      setOut([...lines]);
    };
    const fakeConsole = { log: push("log"), error: push("err"), warn: push("log"), info: push("log") };
    setOut([]);
    try {
      const AsyncFn = Object.getPrototypeOf(async function () {}).constructor as new (...args: string[]) => (...a: unknown[]) => Promise<unknown>;
      await new AsyncFn("console", code)(fakeConsole);
    } catch (e) {
      lines.push({ kind: "err", text: `${(e as Error).name}: ${(e as Error).message}` });
      setOut([...lines]);
    }
  };

  return (
    <div className="fade-up">
      <h3 className="text-lg font-extrabold">🖥️ JS Console — code chalao</h3>
      <p className="mb-3 text-sm text-slate-400">Sample chuno ya apna code likho aur ▶ Run dabao. Output wahi aayega jo browser console deta hai. (Code ko badal ke experiment karo!)</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {Object.keys(SAMPLES).map((k) => (
          <button
            key={k}
            onClick={() => {
              setName(k);
              setCode(SAMPLES[k]);
              setOut([]);
            }}
            className={cn("rounded-lg px-3 py-1.5 text-xs font-bold", name === k ? "bg-indigo-500" : "bg-white/5 hover:bg-white/10")}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          rows={16}
          className="code-block w-full resize-y rounded-xl border border-white/10 bg-black/40 p-3 text-[12.5px] leading-relaxed text-emerald-100 outline-none focus:border-indigo-400"
        />
        <div className="flex flex-col">
          <div className="code-block min-h-[16rem] flex-1 overflow-auto rounded-xl border border-white/10 bg-black/60 p-3 text-[12.5px]">
            <div className="mb-1 text-[10px] uppercase tracking-widest text-slate-500">console</div>
            {out.length === 0 && <div className="text-slate-600">// output yahan aayega</div>}
            {out.map((l, i) => (
              <div key={i} className={cn("border-b border-white/5 py-0.5", l.kind === "err" ? "text-rose-300" : "text-slate-100")}>
                <span className="mr-2 text-slate-600">›</span>
                {l.text}
              </div>
            ))}
          </div>
          <button onClick={run} className="mt-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 font-extrabold shadow-lg active:scale-[0.98]">
            ▶ Run
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- HTML/CSS/JS playground ---------------- */
interface Tpl {
  html: string;
  css: string;
  js: string;
}
const TEMPLATES: Record<string, Tpl> = {
  "Hello + Style": {
    html: `<h1>Hello Rungta! 👋</h1>
<p class="lead">Ye mera pehla page hai.</p>
<ul>
  <li>HTML</li><li>CSS</li><li>JavaScript</li>
</ul>`,
    css: `body { font-family: sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }
h1 { color: #38bdf8; text-shadow: 2px 2px 8px #0ea5e9; }
.lead { font-size: 1.2rem; }
li { margin: 4px 0; }`,
    js: `console.log("Page loaded");`,
  },
  "Flex Navbar": {
    html: `<nav class="nav">
  <div class="logo">MySite</div>
  <ul><li>Home</li><li>About</li><li>Contact</li></ul>
</nav>
<div class="cards">
  <div class="card">1</div><div class="card">2</div><div class="card">3</div>
</div>`,
    css: `body { margin:0; font-family:sans-serif; background:#111827; color:white; }
.nav { display:flex; justify-content:space-between; align-items:center; padding:12px 20px; background:#4f46e5; }
.nav ul { display:flex; gap:16px; list-style:none; margin:0; padding:0; }
.cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(100px,1fr)); gap:12px; padding:20px; }
.card { background:#1f2937; padding:30px; text-align:center; border-radius:12px; transition:transform .3s; }
.card:hover { transform:translateY(-8px) rotate(2deg); background:#7c3aed; }`,
    js: ``,
  },
  "Click + DOM": {
    html: `<h2 id="msg">Count: 0</h2>
<button id="add">+1</button>
<button id="reset">Reset</button>
<ul id="list"></ul>
<input id="item" placeholder="Naya item"> <button id="push">Add item</button>`,
    css: `body{font-family:sans-serif;padding:20px;background:#0f172a;color:#fff}
button{padding:8px 14px;border:0;border-radius:8px;background:#6366f1;color:#fff;cursor:pointer;margin:4px}
li{margin:4px 0}`,
    js: `let count = 0;
const msg = document.getElementById("msg");

document.getElementById("add").addEventListener("click", () => {
  count++;
  msg.textContent = \`Count: \${count}\`;
  msg.style.color = count % 2 ? "tomato" : "lightgreen";
});
document.getElementById("reset").addEventListener("click", () => {
  count = 0; msg.textContent = "Count: 0";
});
document.getElementById("push").addEventListener("click", () => {
  const v = document.getElementById("item").value.trim();
  if (!v) return alert("Kuch to likho!");
  const li = document.createElement("li");
  li.textContent = v;
  document.getElementById("list").appendChild(li);
});`,
  },
  "Form Validation": {
    html: `<form id="f">
  <input name="name" placeholder="Name"><br>
  <input name="phone" placeholder="10-digit phone"><br>
  <input name="email" placeholder="Email"><br>
  <button>Register</button>
  <p id="err"></p>
</form>`,
    css: `body{font-family:sans-serif;padding:20px;background:#0f172a;color:#fff}
input{padding:8px;margin:4px 0;border-radius:6px;border:1px solid #475569;width:220px}
button{padding:8px 16px;background:#10b981;border:0;border-radius:8px;color:#fff}
#err{color:#fb7185}.ok{color:#34d399!important}`,
    js: `const f = document.getElementById("f");
const err = document.getElementById("err");
f.addEventListener("submit", (e) => {
  e.preventDefault();
  const { name, phone, email } = f;
  if (name.value.trim() === "") return err.textContent = "Name required";
  if (!/^[6-9]\\d{9}$/.test(phone.value)) return err.textContent = "Invalid phone";
  if (!/^\\S+@\\S+\\.\\S+$/.test(email.value)) return err.textContent = "Invalid email";
  err.textContent = "✅ Sab sahi hai!"; err.className = "ok";
});`,
  },
  "fetch + JSON": {
    html: `<button id="go">Load Users (fetch)</button>
<ul id="users"></ul>
<p id="status"></p>`,
    css: `body{font-family:sans-serif;padding:20px;background:#0f172a;color:#fff}
button{padding:8px 14px;border:0;border-radius:8px;background:#f59e0b;color:#000;font-weight:bold}
li{padding:6px 0;border-bottom:1px solid #334155}`,
    js: `document.getElementById("go").addEventListener("click", async () => {
  const status = document.getElementById("status");
  status.textContent = "Loading...";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users?_limit=5");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const users = await res.json();
    document.getElementById("users").innerHTML =
      users.map(u => \`<li>\${u.name} — \${u.email}</li>\`).join("");
    status.textContent = "Done ✅";
  } catch (e) { status.textContent = "Error: " + e.message; }
});`,
  },
};

export function Playground() {
  const [tpl, setTpl] = useState("Click + DOM");
  const [t, setT] = useState<Tpl>(TEMPLATES["Click + DOM"]);
  const [tab, setTab] = useState<keyof Tpl>("html");
  const [doc, setDoc] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setDoc(`<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>${t.css}</style></head><body>${t.html}<script>${t.js.replace(/<\/script>/g, "<\\/script>")}<\/script></body></html>`);
    }, 400);
    return () => window.clearTimeout(timer.current);
  }, [t]);

  return (
    <div className="fade-up">
      <h3 className="text-lg font-extrabold">🛠️ HTML + CSS + JS Playground (JSFiddle jaisa)</h3>
      <p className="mb-3 text-sm text-slate-400">Code likho, result live dekho. Exam mein practical aaye to yahin practice karo!</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {Object.keys(TEMPLATES).map((k) => (
          <button
            key={k}
            onClick={() => {
              setTpl(k);
              setT(TEMPLATES[k]);
            }}
            className={cn("rounded-lg px-3 py-1.5 text-xs font-bold", tpl === k ? "bg-indigo-500" : "bg-white/5 hover:bg-white/10")}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <div>
          <div className="mb-1 flex gap-1">
            {(["html", "css", "js"] as const).map((k) => (
              <button key={k} onClick={() => setTab(k)} className={cn("rounded-t-lg px-4 py-1.5 text-xs font-bold uppercase", tab === k ? "bg-black/50 text-amber-300" : "bg-white/5 text-slate-400")}>
                {k}
              </button>
            ))}
          </div>
          <textarea
            value={t[tab]}
            onChange={(e) => setT((o) => ({ ...o, [tab]: e.target.value }))}
            spellCheck={false}
            rows={16}
            className="code-block w-full resize-y rounded-b-xl rounded-tr-xl border border-white/10 bg-black/50 p-3 text-[12.5px] leading-relaxed text-emerald-100 outline-none focus:border-indigo-400"
          />
        </div>
        <div>
          <div className="mb-1 px-1 py-1.5 text-xs font-bold uppercase text-slate-400">Result</div>
          <iframe title="result" sandbox="allow-scripts allow-forms allow-modals" srcDoc={doc} className="h-[22.5rem] w-full rounded-xl border border-white/10 bg-white" />
        </div>
      </div>
    </div>
  );
}
