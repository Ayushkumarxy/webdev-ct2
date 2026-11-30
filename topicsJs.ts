import type { Topic } from "./types";

export const jsTopics: Topic[] = [
  {
    id: "j-intro",
    unit: 4,
    title: "Intro to JS & Role in Web Development",
    emoji: "⚡",
    hook: "HTML = haddi, CSS = kapde, JS = jaan.",
    points: [
      "JavaScript = high-level, interpreted, dynamically typed scripting language. Brendan Eich ne 1995 mein Netscape mein banayi (10 din mein!).",
      "Role: web page ko INTERACTIVE banana — button click, form validation, animation, API se data, DOM change.",
      "HTML = structure, CSS = presentation, JS = behaviour (3 pillars of web).",
      "Browser mein chalti hai (client-side); Node.js se server par bhi. Case-sensitive hai.",
      "Integration 3 tareeke: Inline (onclick=\"...\"), Internal (<script> ... </script>), External (<script src=\"app.js\" defer></script>).",
      "<script> body ke end mein ya defer attribute ke saath rakho taki HTML pehle load ho.",
      "Output: console.log(), alert(), document.write(), innerHTML.",
    ],
    code: {
      lang: "html",
      src: `<button onclick="alert('Hi!')">Inline</button>

<script>
  console.log("Internal JS");
</script>

<script src="app.js" defer></script>`,
    },
    mnemonic: {
      title: "Haddi · Kapde · Jaan",
      line: "HTML = Haddi, CSS = Kapde, JS = Jaan",
      decode: "Teeno milkar insaan (website) banate hain. JS 1995, Brendan Eich, 10 din.",
    },
    exam: {
      q: "JavaScript kya hai? Web development mein iska role aur HTML mein integrate karne ke tareeke likho.",
      answer: [
        "JS client-side scripting language, web pages ko dynamic aur interactive banati hai.",
        "HTML structure, CSS style, JS behaviour.",
        "Inline, Internal (<script>), External (<script src>).",
        "Uses: validation, events, DOM manipulation, API calls.",
        "Example.",
      ],
      keys: ["scripting", "interactive", "browser", "inline", "internal", "external", "script", "dynamic", "client", "html", "css"],
    },
  },
  {
    id: "j-vars",
    unit: 4,
    title: "Variables: var, let, const & Data Types",
    emoji: "📦",
    hot: true,
    hook: "let = badal sakte ho, const = pakka, var = purana (avoid).",
    points: [
      "var: function-scoped, hoisted (undefined milta hai), dobara declare ho sakta hai → bugs.",
      "let: BLOCK-scoped {}, reassign ho sakta hai, redeclare nahi. Declaration se pehle use karo to error (TDZ).",
      "const: BLOCK-scoped, declare ke time value ZAROORI, reassign NAHI. Lekin const array/object ke andar ki values badal sakti hain (reference same).",
      "Rule: default const, badalna ho to let, var kabhi nahi.",
      "Primitive data types (7): String, Number, Boolean, Undefined, Null, BigInt, Symbol. Non-primitive: Object (Array, Function bhi).",
      "typeof operator type batata hai. typeof null === 'object' (famous bug). Undefined = value assign nahi hui; null = jaan-boojh kar khali.",
      "Naming: letter/_/$ se shuru, case-sensitive, reserved words nahi, camelCase convention.",
    ],
    code: {
      lang: "js",
      src: `let age = 18;      age = 19;        // ok
const PI = 3.14;   // PI = 3;       // TypeError
const arr = [1, 2];
arr.push(3);                         // ok! (contents change)

console.log(typeof "hi");     // string
console.log(typeof 42);       // number
console.log(typeof null);     // object (bug)
console.log(typeof undefined);// undefined`,
    },
    mnemonic: {
      title: "7 Primitives: SNBUNBS",
      line: "Sunil Nikla Bazaar, Usne Naya Bike Seekha",
      decode: "String · Number · Boolean · Undefined · Null · BigInt · Symbol. const = Cement ki line (reassign nahi), let = Pencil (mita sakte ho).",
    },
    exam: {
      q: "var, let aur const mein difference likho. JS data types bhi batao.",
      answer: [
        "var function-scope, let/const block-scope.",
        "var redeclare/hoisting; let reassign; const reassign nahi.",
        "Primitive types: string, number, boolean, undefined, null, bigint, symbol.",
        "Non-primitive: object, array, function.",
        "typeof operator; example.",
      ],
      keys: ["var", "let", "const", "block", "function scope", "hoisting", "reassign", "string", "number", "boolean", "undefined", "null", "typeof"],
    },
  },
  {
    id: "j-ops",
    unit: 4,
    title: "Operators, Input & Output",
    emoji: "➕",
    hook: "=== hamesha (type bhi check), prompt/alert/console.log I/O.",
    points: [
      "Arithmetic: + - * / % (remainder) ** (power) ++ --. Assignment: = += -= *= /=.",
      "Comparison: == (sirf value, type conversion), === (value + type, STRICT), != , !==, > < >= <=.",
      "Logical: && (AND), || (OR), ! (NOT). Ternary: condition ? yes : no. typeof, instanceof bhi operators hain.",
      "Input: prompt('msg') → hamesha STRING return karta hai (Number() se convert), confirm() → true/false, form input .value.",
      "Output: alert(), console.log(), document.write(), element.innerHTML / textContent.",
      "'5' + 2 = '52' (concatenation) par '5' - 2 = 3. NaN = Not a Number; isNaN() se check.",
    ],
    code: {
      lang: "js",
      src: `console.log(5 == "5");    // true
console.log(5 === "5");   // false
console.log("5" + 2);     // "52"
console.log("5" - 2);     // 3
const age = 20;
console.log(age >= 18 ? "Adult" : "Minor");
// const n = Number(prompt("Enter number"));`,
    },
    mnemonic: {
      title: "== vs ===",
      line: "== dikhne mein same, === asli jaduwa twins (type bhi same)",
      decode: "Hamesha === use karo. prompt() hamesha text (string) deta hai — Number() lagao.",
    },
    exam: {
      q: "JS operators ke types aur input/output methods likho.",
      answer: [
        "Arithmetic, assignment, comparison, logical, ternary, typeof.",
        "== vs === difference.",
        "Input: prompt(), confirm(), form value.",
        "Output: alert(), console.log(), document.write(), innerHTML.",
        "Example.",
      ],
      keys: ["arithmetic", "assignment", "comparison", "logical", "ternary", "===", "prompt", "alert", "console.log", "document.write"],
    },
  },
  {
    id: "j-flow",
    unit: 4,
    title: "Conditional Statements & Loops",
    emoji: "🔁",
    hook: "if/else/switch faisla, for/while/do-while dohrana.",
    points: [
      "if (cond) {} else if (cond) {} else {} — condition true to block chalega.",
      "switch(x) { case 1: ...; break; default: ... } — break na likho to agle case mein girta hai (fall-through).",
      "Truthy/Falsy: false values → 0, '', null, undefined, NaN, false. Baaki sab truthy.",
      "for(init; condition; update) — pata ho kitni baar. while(cond) — pehle check. do { } while(cond) — kam se kam EK baar chalta hai.",
      "for...of → array ki VALUES. for...in → object ki KEYS (array ka index).",
      "break = loop todo, continue = is round ko skip karo.",
    ],
    code: {
      lang: "js",
      src: `for (let i = 1; i <= 3; i++) console.log(i);

let n = 0;
do { n++; } while (n < 0);   // n = 1 (ek baar chala)

for (const v of ["a", "b"]) console.log(v);       // a b
for (const k in {x: 1, y: 2}) console.log(k);     // x y`,
    },
    mnemonic: {
      title: "OF = value, IN = index/key",
      line: "'of' = Of-course value · 'in' = Index/key",
      decode: "do-while = 'pehle kar, phir puch'. while = 'pehle puch, phir kar'.",
    },
    exam: {
      q: "JS ke conditional statements aur loops explain karo.",
      answer: [
        "if, if-else, else-if ladder, switch (case, break, default), ternary.",
        "Loops: for, while, do-while, for...of, for...in.",
        "do-while kam se kam ek baar chalta hai.",
        "break aur continue.",
        "Examples.",
      ],
      keys: ["if", "else", "switch", "case", "break", "default", "for", "while", "do-while", "continue", "for...of", "for...in"],
    },
  },
  {
    id: "j-functions",
    unit: 4,
    title: "Functions",
    emoji: "⚙️",
    hook: "Reusable code ka dabba: input → process → return.",
    points: [
      "Function = code block jo ek baar likho, baar-baar chalao. Declaration: function add(a, b) { return a + b; }",
      "Function Expression: const add = function(a, b) { ... }; Arrow: const add = (a, b) => a + b;",
      "Function declaration HOISTED hoti hai (declare se pehle call kar sakte ho); expression nahi.",
      "Parameters (definition mein) vs Arguments (call karte waqt). Default: function f(a = 10). Rest: function f(...nums).",
      "return value wapas deta hai aur function ko wahin rok deta hai. Return na ho to undefined.",
      "Callback = function ko argument ki tarah doosre function ko dena. Scope: local (function ke andar) vs global.",
    ],
    code: {
      lang: "js",
      src: `function greet(name = "Friend") {
  return "Hello " + name;
}
const square = n => n * n;
const sum = (...nums) => nums.reduce((a, b) => a + b, 0);

console.log(greet());       // Hello Friend
console.log(square(5));     // 25
console.log(sum(1, 2, 3));  // 6`,
    },
    mnemonic: {
      title: "Machine: IPO",
      line: "Function = Mixer machine: Input → Process → Output (return)",
      decode: "Parameters = mixer ke slots; Arguments = jo fal tum daalte ho. Declaration = hoisting, Expression = variable mein.",
    },
    exam: {
      q: "JS function kya hai? Types example ke saath likho.",
      answer: [
        "Reusable block of code jo task perform karta hai.",
        "Declaration, expression, arrow function.",
        "Parameters, arguments, return, default parameters.",
        "Hoisting difference; callback function.",
        "Example.",
      ],
      keys: ["function", "reusable", "parameter", "argument", "return", "arrow", "expression", "declaration", "hoisting", "callback"],
    },
  },
  {
    id: "j-arrays-objects",
    unit: 4,
    title: "Arrays & Objects",
    emoji: "🗃️",
    hook: "Array = list [ ], Object = key-value { }.",
    points: [
      "Array: ordered list, index 0 se shuru. const fruits = ['apple', 'mango']; fruits[0], fruits.length.",
      "Add/Remove: push() (end mein add), pop() (end se hata), unshift() (start mein add), shift() (start se hata).",
      "Aur methods: indexOf, includes, join, concat, slice (copy, original nahi badalta), splice (add/remove, original badalta), sort, reverse.",
      "Object: key-value pairs. const stu = { name: 'Ravi', age: 18, greet() { return 'Hi ' + this.name; } };",
      "Access: dot stu.name ya bracket stu['name'] (dynamic key). Add/update stu.city = 'Raipur'; delete stu.age.",
      "Object.keys(obj), Object.values(obj), Object.entries(obj). 'this' = current object.",
      "Array of objects = real-world data (JSON jaisa) — students, products.",
    ],
    code: {
      lang: "js",
      src: `const fruits = ["apple", "mango"];
fruits.push("kiwi");      // end
fruits.unshift("grape");  // start
fruits.pop(); fruits.shift();

const stu = { name: "Ravi", age: 18,
  greet() { return "Hi " + this.name; } };
stu.city = "Raipur";
console.log(Object.keys(stu));  // name, age, greet, city`,
    },
    mnemonic: {
      title: "P = Peeche, S = Shuru",
      line: "Push-Pop = Peeche (end) · Shift-Unshift = Shuru (start)",
      decode: "Push/Unshift = ADD. Pop/Shift = REMOVE. Array [ ] square = list, Object { } curly = dictionary.",
    },
    exam: {
      q: "JS arrays aur objects explain karo with methods.",
      answer: [
        "Array: ordered collection, index-based; length property.",
        "push, pop, shift, unshift, slice, splice, indexOf, join.",
        "Object: key-value pairs; dot/bracket notation; methods; this.",
        "Object.keys/values/entries.",
        "Examples.",
      ],
      keys: ["array", "object", "index", "push", "pop", "shift", "unshift", "splice", "slice", "key", "value", "this", "length"],
    },
  },
  {
    id: "j-es6",
    unit: 4,
    title: "ES6+: Arrow Functions, Template Literals, Destructuring",
    emoji: "🚀",
    hot: true,
    hook: "ES6 (2015) = modern JS: chhota, saaf, powerful code.",
    points: [
      "ES6 = ECMAScript 2015. Features: let/const, arrow functions, template literals, destructuring, spread/rest, default params, classes, modules, promises.",
      "ARROW: const add = (a, b) => a + b; Ek param to bracket optional; ek expression to return likhne ki zaroorat nahi (implicit return). Arrow ka apna 'this' nahi hota.",
      "TEMPLATE LITERALS: backtick ` ` se; variable/expression ${ } ke andar; multi-line string seedha. `Hello ${name}, ${a + b}`",
      "DESTRUCTURING (dabba kholo): Array position se → const [a, b] = [1, 2]; Object naam se → const { name, age } = stu; rename {name: n}, default {city = 'NA'}. Swap: [a, b] = [b, a].",
      "SPREAD ... array/object copy ya merge: [...a, ...b], {...obj, age: 20}. REST ... bachi hui values ek array mein.",
    ],
    code: {
      lang: "js",
      src: `const add = (a, b) => a + b;
const double = n => n * 2;

const name = "Ravi", marks = 85;
console.log(\`\${name} scored \${marks + 5}!\`);

const [x, y] = [10, 20];
const { age, city = "NA" } = { age: 18 };
const merged = [...[1, 2], ...[3, 4]];   // [1,2,3,4]`,
    },
    mnemonic: {
      title: "A-T-D",
      line: "Arrow = fatafat (=>), Template = Tick (backtick) + ${}, Destructuring = Dabba kholna",
      decode: "Backtick key keyboard par Esc ke neeche, 1 ke left. Array destructure [ ] = position se, Object { } = naam se.",
    },
    exam: {
      q: "ES6 features: arrow functions, template literals aur destructuring explain karo.",
      answer: [
        "ES6 (2015) ne modern syntax diya.",
        "Arrow function: (a, b) => a + b; shorter syntax, apna this nahi.",
        "Template literals: backticks, ${expression}, multi-line strings.",
        "Destructuring: array/object se values nikalna.",
        "Spread/rest operator; examples.",
      ],
      keys: ["es6", "arrow", "=>", "template literal", "backtick", "${", "destructuring", "spread", "rest", "this", "implicit"],
    },
  },
  {
    id: "j-array-methods",
    unit: 4,
    title: "Array Methods: forEach, map, filter, find",
    emoji: "🧮",
    hot: true,
    hook: "Loop ka modern tareeka — callback function ke saath.",
    points: [
      "forEach(cb) — har item par kaam karo. Kuch return NAHI karta (undefined). Break nahi kar sakte.",
      "map(cb) — har item ko BADAL kar NAYA array deta hai (same length). Original nahi badalta.",
      "filter(cb) — sirf wo items jinke liye cb true de → naya array (chhota ho sakta hai, khali bhi).",
      "find(cb) — PEHLA matching item (single value) deta hai; na mile to undefined. findIndex → index (na mile to -1).",
      "reduce((acc, cur) => ..., start) — poore array ko ek value mein badalta hai (sum). some() = koi ek true? every() = sab true?",
      "Callback ke parameters: (item, index, array). Chaining: arr.filter(...).map(...)",
    ],
    code: {
      lang: "js",
      src: `const nums = [1, 2, 3, 4, 5];

nums.forEach(n => console.log(n));          // prints, returns undefined
const sq    = nums.map(n => n * n);         // [1,4,9,16,25]
const even  = nums.filter(n => n % 2 === 0);// [2,4]
const first = nums.find(n => n > 3);        // 4
const total = nums.reduce((a, b) => a + b, 0); // 15`,
    },
    mnemonic: {
      title: "Foreman · Naksha · Chhalni · Khoj",
      line: "forEach = Foreman (kaam karwata, kuch wapas nahi) · map = Naksha (har cheez ka naya roop) · filter = Chhalni (sirf pass) · find = Khoj (pehla ek)",
      decode: "Return type: forEach → undefined, map → array (same size), filter → array (kam), find → single item.",
    },
    exam: {
      q: "forEach(), map(), filter() aur find() methods explain karo with examples.",
      answer: [
        "forEach — har element par callback chalata hai, return kuch nahi.",
        "map — transform karke naya array return karta hai.",
        "filter — condition pass karne wale elements ka naya array.",
        "find — pehla matching element return karta hai.",
        "Har ek ka code example + output.",
      ],
      keys: ["foreach", "map", "filter", "find", "callback", "array", "return", "new array", "first", "condition", "undefined"],
    },
  },
  {
    id: "j-events",
    unit: 4,
    title: "Events & addEventListener()",
    emoji: "👆",
    hot: true,
    hook: "Event = user/browser ka action; listener = kaan lagakar sunna.",
    points: [
      "Event = click, dblclick, mouseover, mouseout, keydown, keyup, input, change, submit, focus, blur, load, scroll, resize.",
      "3 tareeke: Inline onclick=\"fn()\" · Property btn.onclick = fn (sirf ek handler) · addEventListener (BEST).",
      "Syntax: element.addEventListener('click', function(e) { ... }); — (kaun sa event, kya karna hai).",
      "Faayde: ek event par kai handlers; removeEventListener se hata sakte ho; options {once: true}, capture; HTML aur JS alag rehte hain.",
      "Event object e: e.target (jis par hua), e.type, e.key (keyboard), e.clientX/Y (mouse), e.preventDefault() (default action roko, jaise form submit/link), e.stopPropagation().",
      "Bubbling = event child se parent tak upar jaata hai. Delegation = parent par ek listener, e.target se child pehchano.",
    ],
    code: {
      lang: "js",
      src: `const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
  console.log("Clicked!");
});

document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();       // page reload roko
});
document.addEventListener("keydown", e => console.log(e.key));`,
    },
    mnemonic: {
      title: "Kaan lagao",
      line: "addEventListener = 'Kaan lagana' (Listener = sunne wala)",
      decode: "Syntax order: Kab? ('click') → Kya karna hai? (function). preventDefault = 'Ruko! default kaam mat karo'.",
    },
    exam: {
      q: "JS events kya hain? addEventListener() syntax aur faayde likho.",
      answer: [
        "Event = user ya browser ka action (click, keypress, submit).",
        "Handling: inline, DOM property, addEventListener.",
        "Syntax: element.addEventListener(event, function, options).",
        "Faayde: multiple handlers, removeEventListener, separation of concerns.",
        "Event object, preventDefault, bubbling.",
      ],
      keys: ["event", "addeventlistener", "click", "handler", "callback", "removeeventlistener", "preventdefault", "bubbling", "event object", "multiple"],
    },
  },
  {
    id: "j-dom",
    unit: 4,
    title: "DOM: Access, Modify HTML & Styles",
    emoji: "🌳",
    hook: "DOM = page ka tree; JS se uske patte (elements) badlo.",
    points: [
      "DOM = Document Object Model. Browser HTML ko tree of objects (nodes) mein badalta hai: document → html → head/body → elements. JS isi tree ko padhti/badalti hai.",
      "Access: getElementById('id') (ek element), getElementsByClassName / getElementsByTagName (collection), querySelector('css') (PEHLA match), querySelectorAll('css') (saare, NodeList).",
      "Content badlo: innerHTML (HTML parse), textContent / innerText (sirf text, safe), input.value, setAttribute / getAttribute.",
      "Style: el.style.backgroundColor = 'red' (camelCase!). Better: el.classList.add / remove / toggle / contains.",
      "Naya element: createElement('li') → textContent set → parent.appendChild(li) / append(). Hatana: el.remove().",
      "Attributes: el.src, el.href, el.id, el.className.",
    ],
    code: {
      lang: "js",
      src: `const title = document.getElementById("title");
title.textContent = "Changed!";
title.style.color = "tomato";
title.classList.toggle("active");

const li = document.createElement("li");
li.textContent = "New item";
document.querySelector("ul").appendChild(li);

document.querySelectorAll(".card").forEach(c => c.remove());`,
    },
    mnemonic: {
      title: "DOM = Daal-Daal ka tree",
      line: "DOM = Dhaancha (Tree): Document jad (root), elements patte",
      decode: "getElementById → 1 element; querySelectorAll → poori list. textContent = safe, innerHTML = HTML (XSS risk). CSS property camelCase: background-color → backgroundColor.",
    },
    exam: {
      q: "DOM kya hai? Elements access aur modify karne ke methods likho.",
      answer: [
        "DOM = Document Object Model, page ka tree structure jo JS ko access deta hai.",
        "Access: getElementById, getElementsByClassName, querySelector, querySelectorAll.",
        "Modify: innerHTML, textContent, setAttribute, style, classList.",
        "Create/remove: createElement, appendChild, remove.",
        "Example code.",
      ],
      keys: ["dom", "tree", "node", "getelementbyid", "queryselector", "queryselectorall", "innerhtml", "textcontent", "style", "classlist", "createelement", "appendchild"],
    },
  },
  {
    id: "j-validation",
    unit: 4,
    title: "Form Validation with JavaScript",
    emoji: "🛡️",
    hook: "Submit se pehle chowkidaar: sahi ho to jaane do, galat ho to roko.",
    points: [
      "Validation = user ke data ko check karna. Client-side (browser, JS/HTML5, fast) aur Server-side (secure, zaroori).",
      "HTML5 built-in: required, pattern, min, max, minlength, type='email'.",
      "JS flow: form 'submit' event → e.preventDefault() → values lo → check karo → galat ho to error message dikhao, sahi ho to submit.",
      "Empty check: value.trim() === ''. Number check: isNaN(). Length: value.length < 6.",
      "Email/phone ke liye RegExp: /^\\S+@\\S+\\.\\S+$/.test(email); phone: /^[6-9]\\d{9}$/ (10 digit Indian).",
      "Error ko span/div mein innerHTML/textContent se dikhao, red border lagao.",
    ],
    code: {
      lang: "js",
      src: `form.addEventListener("submit", (e) => {
  const name  = form.name.value.trim();
  const phone = form.phone.value;
  let ok = true;

  if (name === "") { err.textContent = "Name required"; ok = false; }
  else if (!/^[6-9]\\d{9}$/.test(phone)) {
    err.textContent = "Enter valid 10-digit phone"; ok = false;
  }
  if (!ok) e.preventDefault();   // gate band
});`,
    },
    mnemonic: {
      title: "Chowkidaar",
      line: "Validation = Gate ka Chowkidaar: Check → Allow ya preventDefault (gate band)",
      decode: "3 steps: Get value → Check (trim, regex, length) → Show error / Submit.",
    },
    exam: {
      q: "JavaScript form validation kaise karte hain? Example do.",
      answer: [
        "Validation = user input sahi hai ya nahi check karna.",
        "HTML5 attributes (required, pattern) aur JavaScript dono.",
        "submit event par values read karo, conditions check karo, preventDefault().",
        "Regex se email/phone validate; error message dikhao.",
        "Code example.",
      ],
      keys: ["validation", "submit", "preventdefault", "required", "regex", "email", "trim", "error", "client-side", "event"],
    },
  },
  {
    id: "j-debug",
    unit: 4,
    title: "Debugging, DevTools & JSFiddle",
    emoji: "🐞",
    hook: "F12 dabao: Console, Sources, Network.",
    points: [
      "Debugging = bugs (errors) dhoondh kar theek karna. Errors: Syntax (code likhne ki galti), Runtime (chalte waqt, jaise ReferenceError, TypeError), Logical (output galat).",
      "console.log(), console.error(), console.warn(), console.table() se values dekhte hain.",
      "Browser DevTools (F12 / Ctrl+Shift+I): Elements (HTML/CSS live edit), Console (errors + JS chalao), Sources (breakpoints), Network (API requests), Application (localStorage).",
      "Breakpoint: line par ruk jao → step over, step into, variables (watch) dekho. 'debugger;' statement bhi breakpoint ka kaam karta hai.",
      "try { } catch (err) { } finally { } — error handle karne ke liye.",
      "JSFiddle = online editor: HTML, CSS, JavaScript panels + Result panel; code share/test karna asaan.",
    ],
    code: {
      lang: "js",
      src: `try {
  console.log(x);          // ReferenceError
} catch (err) {
  console.error(err.name, err.message);
} finally {
  console.log("hamesha chalega");
}
// debugger;   // DevTools khula ho to yahan rukega`,
    },
    mnemonic: {
      title: "E-C-S-N",
      line: "Ek Chor Sipahi Nikla = Elements, Console, Sources, Network",
      decode: "DevTools ke 4 main tabs. try-catch-finally: finally hamesha chalta hai. JSFiddle = HTML+CSS+JS+Result 4 panes.",
    },
    exam: {
      q: "Debugging techniques aur browser DevTools / JSFiddle ke baare mein likho.",
      answer: [
        "Debugging = errors dhoondh ke fix karna; syntax, runtime, logical errors.",
        "console.log/error/warn, debugger, breakpoints.",
        "DevTools tabs: Elements, Console, Sources, Network.",
        "try...catch...finally.",
        "JSFiddle: online editor HTML/CSS/JS panels.",
      ],
      keys: ["debug", "console", "devtools", "breakpoint", "f12", "elements", "sources", "network", "try", "catch", "jsfiddle", "error"],
    },
  },
  {
    id: "j-json",
    unit: 4,
    title: "Introduction to JSON",
    emoji: "🧾",
    hot: true,
    hook: "JSON = data ko text mein likhne ka standard tareeka.",
    points: [
      "JSON = JavaScript Object Notation. Lightweight, text-based data format; language-independent; APIs data bhejne mein use karti hain.",
      "Rules: key HAMESHA double quotes mein; string double quotes mein (single nahi); comments nahi; last item ke baad comma nahi; functions/undefined nahi.",
      "Values: string, number, boolean, null, array [ ], object { }.",
      "JSON.stringify(obj) → JS object ko JSON STRING banata hai (bhejne/store karne ke liye).",
      "JSON.parse(str) → JSON string ko JS OBJECT banata hai (use karne ke liye).",
      "localStorage sirf string rakhta hai → setItem('k', JSON.stringify(obj)); JSON.parse(getItem('k')).",
    ],
    code: {
      lang: "js",
      src: `const stu = { "name": "Ravi", "age": 18, "skills": ["HTML", "CSS"] };

const str = JSON.stringify(stu);
console.log(str);           // '{"name":"Ravi","age":18,...}'
console.log(typeof str);    // string

const obj = JSON.parse(str);
console.log(obj.skills[0]); // HTML`,
    },
    mnemonic: {
      title: "Pack & Unpack",
      line: "Stringify = String bana do (PACK, safar ke liye) · Parse = Padh ke object banao (UNPACK)",
      decode: "Object → string = stringify. String → object = parse. JSON mein sab kuch double quotes \"\".",
    },
    exam: {
      q: "JSON kya hai? JSON.parse() aur JSON.stringify() explain karo.",
      answer: [
        "JSON = JavaScript Object Notation, lightweight data-interchange format.",
        "Key-value pairs; keys double quotes mein; types string, number, boolean, null, array, object.",
        "JSON.stringify(): object → JSON string.",
        "JSON.parse(): JSON string → JS object.",
        "Use: API, localStorage; example.",
      ],
      keys: ["json", "notation", "lightweight", "key", "value", "double quotes", "stringify", "parse", "string", "object", "api", "data"],
    },
  },
  {
    id: "j-fetch",
    unit: 4,
    title: "REST API Concepts & fetch()",
    emoji: "🌐",
    hot: true,
    hook: "fetch(url) → response → .json() → data.",
    points: [
      "API = do software ke beech baat karne ka tareeka. REST API = HTTP par chalne wali API jisme URLs 'resources' hain aur data aksar JSON hota hai. Stateless hoti hai.",
      "HTTP Methods (CRUD): GET = Read, POST = Create, PUT/PATCH = Update, DELETE = Delete.",
      "Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error. (2xx success, 4xx client galti, 5xx server galti.)",
      "fetch(url) ek PROMISE return karta hai. 2 steps: fetch → response, response.json() → data (ye bhi promise hai).",
      "Handle: .then(res => res.json()).then(data => ...).catch(err => ...). res.ok se status check.",
      "Modern tareeka async/await: const res = await fetch(url); const data = await res.json(); (try/catch ke saath).",
      "POST: fetch(url, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) }).",
    ],
    code: {
      lang: "js",
      src: `// .then style
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(res => res.json())
  .then(user => console.log(user.name))
  .catch(err => console.error(err));

// async/await style
async function getUser() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const user = await res.json();
    console.log(user.email);
  } catch (e) { console.error(e); }
}`,
    },
    mnemonic: {
      title: "CRUD = POST GET PUT DELETE",
      line: "C-R-U-D ↔ POST-GET-PUT-DELETE · 2xx Sab theek, 4xx Tumhari galti, 5xx Server ki galti",
      decode: "fetch ke 2 'then': pehla res.json() (dabba kholo), doosra data use karo. 404 = Not found (page gum).",
    },
    exam: {
      q: "REST API concepts aur fetch() ka use likho.",
      answer: [
        "REST API = HTTP based architecture; resources URLs se; data JSON.",
        "Methods: GET, POST, PUT/PATCH, DELETE (CRUD).",
        "Status codes: 200, 201, 404, 500.",
        "fetch() Promise return karta hai: .then(res => res.json()).then(data => ...).catch().",
        "async/await example; POST with body.",
      ],
      keys: ["rest", "api", "http", "get", "post", "put", "delete", "fetch", "promise", "json", "then", "async", "await", "status"],
    },
  },
];
