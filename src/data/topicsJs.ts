import type { Topic } from "./types";

export const jsTopics: Topic[] = [
  {
    id: "j-intro",
    unit: 4,
    title: "Intro to JS & Role in Web Development",
    emoji: "⚡",
    hook: "HTML is the skeleton, CSS the clothing, JavaScript the behaviour.",
    points: [
      "JavaScript is a high-level, interpreted, dynamically typed scripting language. Brendan Eich wrote it at Netscape in 1995, in ten days.",
      "Its role is to make a page interactive: button clicks, form validation, animation, data from an API and changes to the DOM.",
      "HTML gives structure, CSS gives presentation, JavaScript gives behaviour — the three layers of the web.",
      "It runs in the browser on the client side, and on the server through Node.js. It is case-sensitive.",
      "Three ways to include it: inline (onclick=\"...\"), internal (<script> ... </script>), external (<script src=\"app.js\" defer></script>).",
      "Place the script at the end of the body or use defer, so the HTML is parsed first.",
      "Output: console.log(), alert(), document.write() and innerHTML.",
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
      title: "Structure · Style · Behaviour",
      line: "HTML is the skeleton, CSS the skin, JavaScript the movement",
      decode: "Three layers, one page. Remember 1995, Brendan Eich, ten days, Netscape.",
    },
    exam: {
      q: "What is JavaScript? Write its role in web development and the ways to include it in HTML.",
      answer: [
        "A client-side scripting language that makes pages dynamic and interactive.",
        "HTML handles structure, CSS handles style and JavaScript handles behaviour.",
        "Inclusion: inline, internal (<script>) and external (<script src>).",
        "Uses: validation, events, DOM manipulation and API calls.",
        "Include a short example.",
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
    hook: "let can change, const cannot, var is legacy — avoid it.",
    points: [
      "var is function-scoped, hoisted to undefined, and can be redeclared, which causes bugs.",
      "let is block-scoped, can be reassigned but not redeclared, and throws if used before its declaration (the temporal dead zone).",
      "const is block-scoped and must be initialised at declaration; it cannot be reassigned, though the contents of a const array or object can still change.",
      "The rule: prefer const, use let only when reassignment is needed, and never use var.",
      "Seven primitive types: String, Number, Boolean, Undefined, Null, BigInt, Symbol. Object covers arrays and functions.",
      "typeof returns the type. typeof null is \"object\", a long-standing bug. undefined means no value was assigned; null is an intentional empty value.",
      "Naming: start with a letter, _ or $, stay case-sensitive, avoid reserved words, and follow camelCase.",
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
      title: "Seven primitives: SNBUNBS",
      line: "String, Number, Boolean, Undefined, Null, BigInt, Symbol",
      decode: "const is a line in cement — it cannot move; let is pencil — written and erased. var is the old ink you should not use.",
    },
    exam: {
      q: "Differentiate var, let and const. Also list the JavaScript data types.",
      answer: [
        "var is function-scoped; let and const are block-scoped.",
        "var can be redeclared and is hoisted; let can be reassigned; const cannot be reassigned.",
        "Primitive types: string, number, boolean, undefined, null, bigint, symbol.",
        "Non-primitive: object, array, function.",
        "Mention the typeof operator and add an example.",
      ],
      keys: ["var", "let", "const", "block", "function scope", "hoisting", "reassign", "string", "number", "boolean", "undefined", "null", "typeof"],
    },
  },
  {
    id: "j-ops",
    unit: 4,
    title: "Operators, Input & Output",
    emoji: "➕",
    hook: "Always ===, and remember that prompt() always returns text.",
    points: [
      "Arithmetic: + - * / % (remainder) ** (power) ++ --. Assignment: = += -= *= /=.",
      "Comparison: == compares value after type conversion; === compares value and type; also !=, !==, >, <, >=, <=.",
      "Logical: && (and), || (or), ! (not). Ternary: condition ? yes : no. typeof and instanceof are operators too.",
      "Input: prompt('msg') always returns a string, so convert with Number(); confirm() returns true or false; form fields give .value.",
      "Output: alert(), console.log(), document.write(), element.innerHTML or textContent.",
      "\"5\" + 2 gives \"52\" because of concatenation, while \"5\" - 2 gives 3. NaN means not a number; test it with isNaN().",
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
      line: "== compares the look, === compares the identity",
      decode: "Always use ===. prompt() hands back a string, so wrap it in Number() before arithmetic.",
    },
    exam: {
      q: "Write the types of operators in JavaScript and the input/output methods.",
      answer: [
        "Arithmetic, assignment, comparison, logical and ternary operators, plus typeof.",
        "Explain the difference between == and ===.",
        "Input: prompt(), confirm() and form values.",
        "Output: alert(), console.log(), document.write() and innerHTML.",
        "Add an example.",
      ],
      keys: ["arithmetic", "assignment", "comparison", "logical", "ternary", "===", "prompt", "alert", "console.log", "document.write"],
    },
  },
  {
    id: "j-flow",
    unit: 4,
    title: "Conditional Statements & Loops",
    emoji: "🔁",
    hook: "if/else/switch decide; for/while/do-while repeat.",
    points: [
      "if (cond) { } else if (cond) { } else { } runs the first block whose condition is true.",
      "switch (x) { case 1: ...; break; default: ... } — without break, execution falls through to the next case.",
      "Falsy values are 0, \"\", null, undefined, NaN and false. Everything else is truthy.",
      "for (init; condition; update) when the count is known; while (cond) checks before running; do { } while (cond) runs at least once.",
      "for...of iterates the values of an array; for...in iterates the keys of an object (or the indexes of an array).",
      "break leaves the loop; continue skips to the next iteration.",
    ],
    code: {
      lang: "js",
      src: `for (let i = 1; i <= 3; i++) console.log(i);

let n = 0;
do { n++; } while (n < 0);   // n = 1 (ran once)

for (const v of ["a", "b"]) console.log(v);       // a b
for (const k in {x: 1, y: 2}) console.log(k);     // x y`,
    },
    mnemonic: {
      title: "OF = value, IN = index",
      line: "for...of gives values, for...in gives keys",
      decode: "do-while asks after acting; while asks before acting.",
    },
    exam: {
      q: "Explain the conditional statements and loops in JavaScript.",
      answer: [
        "if, if-else, the else-if ladder, switch (case, break, default) and the ternary operator.",
        "Loops: for, while, do-while, for...of and for...in.",
        "do-while always executes at least once.",
        "break and continue control the loop.",
        "Include examples.",
      ],
      keys: ["if", "else", "switch", "case", "break", "default", "for", "while", "do-while", "continue", "for...of", "for...in"],
    },
  },
  {
    id: "j-functions",
    unit: 4,
    title: "Functions",
    emoji: "⚙️",
    hook: "A reusable block: input, process, return.",
    points: [
      "A function is a block written once and called many times. Declaration: function add(a, b) { return a + b; }",
      "Function expression: const add = function (a, b) { ... }; arrow function: const add = (a, b) => a + b;",
      "Declarations are hoisted and can be called before they appear; expressions are not.",
      "Parameters are named in the definition; arguments are passed at the call. Default: function f(a = 10). Rest: function f(...nums).",
      "return sends a value back and stops the function; without it the function returns undefined.",
      "A callback is a function passed as an argument to another function. Scope is local (inside a function) or global.",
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
      title: "Input, Process, Output",
      line: "A function is a machine: parameters in, return out",
      decode: "Parameters are the slots; arguments are what you drop in. Declarations hoist, expressions do not.",
    },
    exam: {
      q: "What is a JavaScript function? Write its types with examples.",
      answer: [
        "A reusable block of code that performs a task.",
        "Types: declaration, expression and arrow function.",
        "Parameters, arguments, return values and default parameters.",
        "Hoisting behaviour, plus the idea of a callback.",
        "Add an example.",
      ],
      keys: ["function", "reusable", "parameter", "argument", "return", "arrow", "expression", "declaration", "hoisting", "callback"],
    },
  },
  {
    id: "j-arrays-objects",
    unit: 4,
    title: "Arrays & Objects",
    emoji: "🗃️",
    hook: "An array is an ordered list [ ]; an object is key-value pairs { }.",
    points: [
      "An array is an ordered list indexed from 0. const fruits = ['apple', 'mango']; then fruits[0] and fruits.length.",
      "Add and remove: push() at the end, pop() from the end, unshift() at the start, shift() from the start.",
      "Other methods: indexOf, includes, join, concat, slice (a copy, original untouched), splice (adds or removes in place), sort, reverse.",
      "An object holds key-value pairs: const stu = { name: 'Ravi', age: 18, greet() { return 'Hi ' + this.name; } };",
      "Access with dot notation (stu.name) or brackets (stu['name']) for a dynamic key. Add or update with stu.city = 'Raipur'; delete stu.age.",
      "Object.keys(obj), Object.values(obj) and Object.entries(obj). Inside a method, this refers to the current object.",
      "An array of objects is how real data — students, products, JSON — is shaped.",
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
      title: "Push at the back, Shift at the front",
      line: "push/pop work at the end, unshift/shift at the start",
      decode: "Push and unshift add; pop and shift remove. Arrays use square brackets, objects use curly braces.",
    },
    exam: {
      q: "Explain JavaScript arrays and objects with their methods.",
      answer: [
        "An array is an ordered collection accessed by index, with a length property.",
        "Methods: push, pop, shift, unshift, slice, splice, indexOf and join.",
        "An object stores key-value pairs, accessed by dot or bracket notation, with methods and this.",
        "Object.keys, values and entries list its contents.",
        "Include examples of both.",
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
    hook: "ES6 (2015) is modern JavaScript: shorter, cleaner, stronger.",
    points: [
      "ES6 is ECMAScript 2015: let and const, arrow functions, template literals, destructuring, spread and rest, default parameters, classes, modules and promises.",
      "Arrow functions: const add = (a, b) => a + b. With one parameter the brackets are optional, and a single expression returns implicitly. An arrow has no this of its own.",
      "Template literals use backticks; ${ } interpolates any expression, and multi-line strings need no escaping.",
      "Destructuring unpacks by position for arrays (const [a, b] = [1, 2]) and by name for objects (const { name, age } = stu), with renaming and defaults. Swapping is [a, b] = [b, a].",
      "Spread ... copies or merges: [...a, ...b] and {...obj, age: 20}. Rest ... gathers the remaining values into an array.",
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
      title: "Arrow, Template, Destructure",
      line: "=> is the shortcut, backticks build strings, braces unpack data",
      decode: "Array destructuring unpacks by position; object destructuring unpacks by name. The backtick sits below Escape.",
    },
    exam: {
      q: "Explain the ES6 features: arrow functions, template literals and destructuring.",
      answer: [
        "ES6 (2015) introduced the modern syntax.",
        "Arrow function: (a, b) => a + b — shorter, and no this of its own.",
        "Template literals: backticks with ${expression}, supporting multi-line strings.",
        "Destructuring extracts values from arrays and objects.",
        "Mention the spread and rest operators and give examples.",
      ],
      keys: ["es6", "arrow", "=>", "template literal", "backtick", "template", "destructuring", "spread", "rest", "this", "implicit"],
    },
  },
  {
    id: "j-array-methods",
    unit: 4,
    title: "Array Methods: forEach, map, filter, find",
    emoji: "🧮",
    hot: true,
    hook: "The modern loop: an array method plus a callback.",
    points: [
      "forEach(cb) runs the callback for every item and returns nothing (undefined). It cannot be broken out of.",
      "map(cb) transforms each item and returns a new array of the same length; the original is untouched.",
      "filter(cb) keeps only the items for which the callback is true and returns a new array, which may be shorter or empty.",
      "find(cb) returns the first matching item, or undefined. findIndex() returns the index, or -1.",
      "reduce((acc, cur) => ..., start) collapses the whole array into one value, such as a sum. some() asks whether any item passes; every() whether all do.",
      "The callback receives (item, index, array), and the methods chain: arr.filter(...).map(...).",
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
      title: "Work, Transform, Sift, Search",
      line: "forEach acts, map rewrites, filter sifts, find searches",
      decode: "Return types: forEach gives undefined, map gives an array of the same size, filter a smaller array, find a single item.",
    },
    exam: {
      q: "Explain the forEach(), map(), filter() and find() methods with examples.",
      answer: [
        "forEach runs a callback on each element and returns nothing.",
        "map transforms elements and returns a new array.",
        "filter returns a new array of the elements that pass the condition.",
        "find returns the first matching element.",
        "Give a code example and its output for each.",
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
    hook: "An event is an action; a listener is what waits for it.",
    points: [
      "Events include click, dblclick, mouseover, mouseout, keydown, keyup, input, change, submit, focus, blur, load, scroll and resize.",
      "Three ways to handle them: inline onclick=\"fn()\", the DOM property btn.onclick = fn (one handler only), and addEventListener (the best option).",
      "Syntax: element.addEventListener('click', function (e) { ... }) — which event, and what to do.",
      "The advantages: several handlers per event, removeEventListener to detach, options such as { once: true } and capture, and a clean separation from the HTML.",
      "The event object gives e.target (the element that fired), e.type, e.key (keyboard), e.clientX/Y (mouse), e.preventDefault() to stop the default action and e.stopPropagation() to stop bubbling.",
      "Bubbling means the event travels from the child up to its ancestors. Delegation places one listener on the parent and identifies the child through e.target.",
    ],
    code: {
      lang: "js",
      src: `const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
  console.log("Clicked!");
});

document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();       // stop the page reload
});
document.addEventListener("keydown", e => console.log(e.key));`,
    },
    mnemonic: {
      title: "Listen, then react",
      line: "addEventListener(event, handler) — which event, then what to do",
      decode: "preventDefault means stop the browser's own behaviour; stopPropagation means stop the event travelling upward.",
    },
    exam: {
      q: "What are JavaScript events? Write the addEventListener() syntax and its advantages.",
      answer: [
        "An event is an action by the user or the browser — click, keypress, submit.",
        "Handling: inline, DOM property and addEventListener.",
        "Syntax: element.addEventListener(event, function, options).",
        "Advantages: multiple handlers, removable listeners, separation of concerns.",
        "Mention the event object, preventDefault and bubbling.",
      ],
      keys: ["event", "addeventlistener", "click", "handler", "callback", "removeeventlistener", "preventdefault", "bubbling", "event object", "multiple"],
    },
  },
  {
    id: "j-dom",
    unit: 4,
    title: "DOM: Access, Modify HTML & Styles",
    emoji: "🌳",
    hook: "The DOM is the page as a tree; JavaScript edits its branches.",
    points: [
      "The DOM (Document Object Model) is the tree of objects the browser builds from the HTML: document → html → head/body → elements. JavaScript reads and modifies this tree.",
      "Access: getElementById('id') for one element, getElementsByClassName and getElementsByTagName for collections, querySelector('css') for the first match, querySelectorAll('css') for all of them as a NodeList.",
      "Change content with innerHTML (parses markup), textContent or innerText (plain text, safer), input.value, and setAttribute or getAttribute.",
      "Style with el.style.backgroundColor = 'red' (camelCase), or better, el.classList.add, remove, toggle and contains.",
      "Create with createElement('li'), set textContent, then parent.appendChild(li). Remove with el.remove().",
      "Direct attributes such as el.src, el.href, el.id and el.className are also readable and writable.",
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
      title: "Tree of nodes",
      line: "document is the root, elements are the branches",
      decode: "getElementById returns one element, querySelectorAll returns a list. textContent is safe; innerHTML parses markup. CSS properties become camelCase: background-color → backgroundColor.",
    },
    exam: {
      q: "What is the DOM? Write the methods used to access and modify elements.",
      answer: [
        "The DOM is the Document Object Model, the tree structure that gives JavaScript access to the page.",
        "Access: getElementById, getElementsByClassName, querySelector and querySelectorAll.",
        "Modify: innerHTML, textContent, setAttribute, style and classList.",
        "Create and remove: createElement, appendChild and remove.",
        "Include example code.",
      ],
      keys: ["dom", "tree", "node", "getelementbyid", "queryselector", "queryselectorall", "innerhtml", "textcontent", "style", "classlist", "createelement", "appendchild"],
    },
  },
  {
    id: "j-validation",
    unit: 4,
    title: "Form Validation with JavaScript",
    emoji: "🛡️",
    hook: "Check the data before the form is allowed to leave.",
    points: [
      "Validation checks what the user entered. Client-side validation runs in the browser through HTML5 or JavaScript and is instant; server-side validation is the authoritative check.",
      "HTML5 gives required, pattern, min, max, minlength and type=\"email\".",
      "The JavaScript flow: listen for the form's submit event, call e.preventDefault(), read the values, test them, then either show an error or allow the submission.",
      "Tests: value.trim() === '' for an empty field, isNaN() for numbers, value.length for length.",
      "Regular expressions cover formats: /^\\S+@\\S+\\.\\S+$/ for an email, /^[6-9]\\d{9}$/ for a ten-digit Indian mobile number.",
      "Show the message in a span or div through textContent, and mark the field with a red border.",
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
  if (!ok) e.preventDefault();   // keep the gate shut
});`,
    },
    mnemonic: {
      title: "Read, test, decide",
      line: "Get the value, check it, then allow or preventDefault",
      decode: "Three steps: read the value, test it with trim, length or regex, then show the error or submit.",
    },
    exam: {
      q: "How is form validation done in JavaScript? Give an example.",
      answer: [
        "Validation checks whether the user input is acceptable.",
        "Both HTML5 attributes (required, pattern) and JavaScript are used.",
        "On the submit event, read the values, test the conditions and call preventDefault() on failure.",
        "Validate email and phone with regular expressions and show an error message.",
        "Include a code example.",
      ],
      keys: ["validation", "submit", "preventdefault", "required", "regex", "email", "trim", "error", "client-side", "event"],
    },
  },
  {
    id: "j-debug",
    unit: 4,
    title: "Debugging, DevTools & JSFiddle",
    emoji: "🐞",
    hook: "F12 opens Console, Sources and Network — the three that matter.",
    points: [
      "Debugging is finding and fixing bugs. Errors fall into three kinds: syntax (the code will not parse), runtime (ReferenceError, TypeError while running) and logical (it runs but the output is wrong).",
      "console.log(), console.error(), console.warn() and console.table() reveal values while the code runs.",
      "DevTools (F12 or Ctrl+Shift+I) provides Elements for live HTML and CSS, Console for errors and quick scripts, Sources for breakpoints, Network for requests and Application for storage such as localStorage.",
      "A breakpoint pauses execution on a line; then step over, step into and watch the variables. The debugger; statement acts as a breakpoint in code.",
      "try { } catch (err) { } finally { } handles errors without stopping the program.",
      "JSFiddle is an online editor with HTML, CSS, JavaScript and Result panels, which makes sharing and testing a snippet easy.",
    ],
    code: {
      lang: "js",
      src: `try {
  console.log(x);          // ReferenceError
} catch (err) {
  console.error(err.name, err.message);
} finally {
  console.log("always runs");
}
// debugger;   // pauses here while DevTools is open`,
    },
    mnemonic: {
      title: "Elements, Console, Sources, Network",
      line: "Four DevTools tabs do most of the work",
      decode: "finally always runs. JSFiddle shows four panes: HTML, CSS, JavaScript and Result.",
    },
    exam: {
      q: "Write about debugging techniques, browser DevTools and JSFiddle.",
      answer: [
        "Debugging means finding and fixing errors: syntax, runtime and logical.",
        "Tools: console.log/error/warn, debugger and breakpoints.",
        "DevTools tabs: Elements, Console, Sources and Network.",
        "try...catch...finally for handling errors.",
        "JSFiddle is an online editor with HTML, CSS and JavaScript panels.",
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
    hook: "JSON is how data is written as plain text.",
    points: [
      "JSON (JavaScript Object Notation) is a lightweight, text-based, language-independent data format, and the standard way APIs exchange data.",
      "The rules: keys are always in double quotes, strings use double quotes, there are no comments, no trailing comma and no functions or undefined.",
      "Values may be a string, number, boolean, null, array or object.",
      "JSON.stringify(obj) turns a JavaScript object into a JSON string for sending or storing.",
      "JSON.parse(str) turns a JSON string back into a JavaScript object for use.",
      "localStorage stores strings only, so save with setItem('k', JSON.stringify(obj)) and read back with JSON.parse(getItem('k')).",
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
      title: "Pack and unpack",
      line: "stringify packs it for travel; parse opens it again",
      decode: "Object to string is stringify; string to object is parse. Everything textual in JSON uses double quotes.",
    },
    exam: {
      q: "What is JSON? Explain JSON.parse() and JSON.stringify().",
      answer: [
        "JSON is JavaScript Object Notation, a lightweight data-interchange format.",
        "It stores key-value pairs, with keys in double quotes and values as string, number, boolean, null, array or object.",
        "JSON.stringify() converts an object into a JSON string.",
        "JSON.parse() converts a JSON string into a JavaScript object.",
        "Mention the API and localStorage use cases, with an example.",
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
    hook: "fetch(url), then response.json(), then the data.",
    points: [
      "An API is the contract through which two programs talk. A REST API exposes resources at URLs over HTTP, usually returning JSON, and is stateless.",
      "HTTP methods map to CRUD: GET reads, POST creates, PUT or PATCH updates, DELETE removes.",
      "Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found and 500 Server Error — 2xx success, 4xx client error, 5xx server error.",
      "fetch(url) returns a Promise. There are two steps: fetch gives the response, and response.json() gives the data, which is another Promise.",
      "With then: .then(res => res.json()).then(data => ...).catch(err => ...), checking res.ok for the status.",
      "With async/await: const res = await fetch(url); const data = await res.json(); wrapped in try/catch.",
      "For POST: fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).",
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
      title: "CRUD = POST, GET, PUT, DELETE",
      line: "2xx fine, 4xx your mistake, 5xx the server's",
      decode: "Two awaits: the first opens the response, the second parses it as JSON. A 404 is still a successful fetch — check response.ok.",
    },
    exam: {
      q: "Write about REST API concepts and the use of fetch().",
      answer: [
        "A REST API is an HTTP-based architecture where resources live at URLs and data travels as JSON.",
        "Methods: GET, POST, PUT/PATCH and DELETE, matching CRUD.",
        "Status codes: 200, 201, 404 and 500.",
        "fetch() returns a Promise: .then(res => res.json()).then(data => ...).catch().",
        "Give an async/await example and a POST request with a body.",
      ],
      keys: ["rest", "api", "http", "get", "post", "put", "delete", "fetch", "promise", "json", "then", "async", "await", "status"],
    },
  },
];
