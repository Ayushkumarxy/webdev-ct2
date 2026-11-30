import type { Topic } from "./types";

export const cssTopics: Topic[] = [
  {
    id: "c-intro",
    unit: 3,
    title: "Intro to CSS, Types & Syntax",
    emoji: "🎨",
    hook: "HTML builds the structure; CSS decides how it looks.",
    points: [
      "CSS stands for Cascading Style Sheets. It controls colour, layout and typography, which keeps presentation separate from content.",
      "Syntax: selector { property: value; } — for example p { color: red; }. Comments are written /* like this */.",
      "Three types: inline (style attribute on the tag), internal (<style> in the head), and external (a .css file linked with <link rel=\"stylesheet\" href=\"style.css\">), which is the recommended practice.",
      "Cascading decides which rule wins. Specificity runs inline (1000) > id (100) > class (10) > element (1); on a tie the later rule wins, and !important overrides everything.",
      "Inheritance: some properties, such as color and font-family, pass from parent to child automatically.",
    ],
    code: {
      lang: "css",
      src: `/* external: style.css */
body { font-family: Arial, sans-serif; }
h1   { color: crimson; }      /* element */
.box { padding: 10px; }       /* class   */
#logo{ width: 100px; }        /* id      */`,
    },
    mnemonic: {
      title: "Specificity 1000-100-10-1",
      line: "Inline, ID, Class, Element — heaviest wins",
      decode: "Inline (1000) beats ID (100), which beats class (10), which beats element (1). When two rules tie, the one written later takes effect.",
    },
    exam: {
      q: "What is CSS? Explain the types of CSS with examples.",
      answer: [
        "CSS is Cascading Style Sheets, used to style HTML documents.",
        "Syntax: selector { property: value; }.",
        "Inline CSS through the style attribute, internal through <style> in the head, external through a .css file linked with <link>.",
        "External is preferred because it is reused across pages and maintained in one place.",
        "Priority order: inline, then id, then class, then element.",
      ],
      keys: ["cascading", "style", "selector", "property", "value", "inline", "internal", "external", "link", "specificity"],
    },
  },
  {
    id: "c-selectors",
    unit: 3,
    title: "CSS Selectors",
    emoji: "🎯",
    hook: "A selector is the target: which element should this rule style?",
    points: [
      "Universal (*), element (p), class (.btn) and id (#hero). An id must be unique on the page; a class can repeat.",
      "Grouping: h1, h2, p { } applies one rule to several selectors.",
      "Descendant: div p selects any p inside a div. Child: div > p selects only direct children.",
      "Siblings: h1 + p selects the p immediately after an h1; h1 ~ p selects every later p at the same level.",
      "Attribute selectors: input[type=\"text\"], a[href^=\"https\"] for a prefix, [href$=\".pdf\"] for a suffix.",
      "Pseudo-classes such as :hover and pseudo-elements such as ::before are selectors too.",
    ],
    code: {
      lang: "css",
      src: `* { box-sizing: border-box; }
.card > h2 { color: teal; }     /* direct child */
h1 + p { font-weight: bold; }   /* adjacent */
input[type="email"] { border: 2px solid blue; }
h1, h2, h3 { margin: 0; }`,
    },
    mnemonic: {
      title: "Dot & Hash",
      line: "A class wears a dot, an id wears a hash",
      decode: "A class is reusable, like a classroom of many students; an id is an identity card, unique to one element.",
    },
    exam: {
      q: "Explain the types of CSS selectors.",
      answer: [
        "Universal (*), element (p), class (.name) and id (#name).",
        "Grouping (a, b), descendant (a b) and child (a > b).",
        "Siblings: adjacent (+) and general (~).",
        "Attribute selectors such as [type=\"text\"].",
        "Give one short example for each type.",
      ],
      keys: ["universal", "class", "id", "element", "group", "descendant", "child", "sibling", "attribute", "selector"],
    },
  },
  {
    id: "c-colors-fonts",
    unit: 3,
    title: "Colors, Backgrounds, Fonts & Text",
    emoji: "🌈",
    hook: "colour, background and type — the visual layer of a page.",
    points: [
      "Colours: a name (red), HEX #ff0000, rgb(255,0,0), rgba(255,0,0,0.5) where alpha runs 0–1, or hsl(0,100%,50%).",
      "Background: background-color, background-image: url(), background-repeat, background-position, background-size (cover or contain) and background-attachment.",
      "Font: font-family with a fallback list, font-size, font-weight (bold or 700), font-style, font-variant.",
      "Text: color, text-align, text-decoration, text-transform, line-height, letter-spacing, word-spacing, text-shadow, text-indent.",
      "Custom fonts arrive through Google Fonts, either with @import or a <link> in the head.",
    ],
    code: {
      lang: "css",
      src: `body {
  background: #0f172a url("bg.jpg") no-repeat center / cover;
  font-family: "Poppins", Arial, sans-serif;
  color: rgba(255,255,255,0.9);
}
h1 {
  text-align: center;
  text-transform: uppercase;
  text-shadow: 2px 2px 4px #000;
  letter-spacing: 2px;
}`,
    },
    mnemonic: {
      title: "RGBA",
      line: "RGB is three bulbs from 0 to 255; A is how visible the colour is",
      decode: "HEX packs the same information as #RRGGBB. Alpha 0 is fully transparent, alpha 1 is fully opaque.",
    },
    exam: {
      q: "Write the CSS properties for colour, background and fonts.",
      answer: [
        "Colour formats: name, HEX, RGB, RGBA and HSL.",
        "Background: colour, image, repeat, position, size, attachment.",
        "Font: family, size, weight, style.",
        "Text: align, decoration, transform, line-height, shadow.",
        "Include a short CSS example.",
      ],
      keys: ["hex", "rgb", "rgba", "background", "repeat", "font-family", "font-size", "font-weight", "text-align", "text-decoration"],
    },
  },
  {
    id: "c-box",
    unit: 3,
    title: "Box Model, Borders, Margin, Padding",
    emoji: "📦",
    hook: "Every element is a box: content, padding, border, margin.",
    points: [
      "The layers, from inside out: content → padding → border → margin.",
      "Padding is the space between content and border; margin is the space outside the border, separating the element from its neighbours.",
      "Shorthand margin: 10px 20px 30px 40px applies top, right, bottom, left clockwise. With two values the first is vertical and the second horizontal. margin: 0 auto centres a block.",
      "Total width = width + padding + border (and margin for the space it occupies). box-sizing: border-box folds padding and border into the declared width.",
      "Border: border: 2px solid red. Styles are solid, dashed, dotted and double; border-radius rounds the corners, and 50% makes a circle.",
      "Vertical margins collapse into one another — the larger value wins.",
    ],
    code: {
      lang: "css",
      src: `.box {
  width: 200px;
  padding: 20px;
  border: 5px solid navy;
  margin: 10px auto;        /* center */
  border-radius: 12px;
  box-sizing: border-box;   /* 200px total */
}`,
    },
    mnemonic: {
      title: "CPBM & TRBL",
      line: "Content, Padding, Border, Margin — and TRouBLe for the four values",
      decode: "Inside out it is C-P-B-M. The four-value shorthand runs clockwise: Top, Right, Bottom, Left — trouble.",
    },
    exam: {
      q: "Explain the CSS box model with a diagram.",
      answer: [
        "Every HTML element is rendered as a rectangular box.",
        "Four parts: content, padding, border and margin, from inside out.",
        "Padding is inner spacing; margin is outer spacing.",
        "State the total width formula and the effect of box-sizing: border-box.",
        "Draw the diagram and add a short code example.",
      ],
      keys: ["content", "padding", "border", "margin", "box-sizing", "border-box", "width", "height", "outside", "inside"],
    },
  },
  {
    id: "c-units",
    unit: 3,
    title: "CSS Units — px, %, em, rem, vh, vw",
    emoji: "📏",
    hot: true,
    hook: "px is fixed; everything else is relative to something.",
    points: [
      "px is an absolute unit: it does not change with the parent or the viewport.",
      "% is a percentage of the parent element's size, so width: 50% is half the parent.",
      "em is a multiple of the parent's font-size. It compounds when nested, so a 16px parent makes 2em equal 32px.",
      "rem is a multiple of the root (<html>) font-size. At the default 16px, 2rem is 32px, and it never compounds — which makes it predictable.",
      "vw is 1% of the viewport width and vh is 1% of its height, so 100vh is the full screen height. vmin and vmax also exist.",
      "Absolute units: px, pt, cm, mm, in. Relative units: %, em, rem, vw, vh. Use relative units for responsive layouts.",
    ],
    code: {
      lang: "css",
      src: `html   { font-size: 16px; }
.a { font-size: 2rem; }     /* 32px (root x2) */
.b { font-size: 1.5em; }    /* parent x1.5   */
.c { width: 50%; }          /* half parent   */
.hero { height: 100vh; width: 100vw; }`,
    },
    mnemonic: {
      title: "EM = Mummy, REM = Root",
      line: "em follows the parent, rem follows the root",
      decode: "vw is 1% of the viewport width, vh 1% of its height, and % a share of the parent.",
    },
    exam: {
      q: "Explain the CSS units px, %, em, rem, vh and vw.",
      answer: [
        "px is fixed and absolute.",
        "% is relative to the parent element.",
        "em is relative to the parent font-size; rem is relative to the root (html) font-size.",
        "vw and vh are 1% of the viewport width and height.",
        "Contrast absolute and relative units, and note why relative units suit responsive design.",
      ],
      keys: ["px", "percent", "em", "rem", "vw", "vh", "viewport", "relative", "absolute", "root", "parent"],
    },
  },
  {
    id: "c-display-pos",
    unit: 3,
    title: "Display & Basic Positioning",
    emoji: "📌",
    hook: "display controls behaviour; position controls placement.",
    points: [
      "display: block takes the full line and accepts width and height; inline takes only its content and ignores width and height; inline-block sits inline but accepts both; none removes the element completely; flex and grid create layout containers.",
      "visibility: hidden hides the element but keeps its space; display: none removes the space as well.",
      "position: static is the default flow; relative offsets the element from its own position; absolute places it against the nearest positioned ancestor; fixed pins it to the viewport; sticky behaves normally until a scroll threshold, then sticks.",
      "top, right, bottom and left only apply to positioned elements.",
      "When using absolute positioning, give the parent position: relative so the child is measured against it.",
      "float: left/right with clear: both is the older layout technique.",
    ],
    code: {
      lang: "css",
      src: `.parent { position: relative; }
.badge  { position: absolute; top: 0; right: 0; }
.navbar { position: fixed; top: 0; width: 100%; }
.th     { position: sticky; top: 0; }
.hide   { display: none; }`,
    },
    mnemonic: {
      title: "S-R-A-F-S",
      line: "Static, Relative, Absolute, Fixed, Sticky — five values, in order",
      decode: "Only the last four respond to top and left. Absolute asks 'nearest positioned ancestor?'; fixed asks 'where in the window?'.",
    },
    exam: {
      q: "Explain the values of the CSS position property with examples.",
      answer: [
        "static — the default document flow.",
        "relative — shifted from its own original position.",
        "absolute — placed against the nearest positioned ancestor.",
        "fixed — placed against the viewport and unaffected by scrolling.",
        "sticky — relative until the scroll threshold, then fixed.",
        "Offset with top, right, bottom and left.",
      ],
      keys: ["static", "relative", "absolute", "fixed", "sticky", "top", "left", "viewport", "ancestor", "offset"],
    },
  },
  {
    id: "c-zindex",
    unit: 3,
    title: "z-index & overflow",
    emoji: "🥞",
    hot: true,
    hook: "z-index decides what sits on top; overflow decides what happens outside the box.",
    points: [
      "z-index sets the stacking order: a larger number is drawn on top, and negative values are allowed.",
      "z-index works only on positioned elements (relative, absolute, fixed, sticky) and on flex or grid items — never on static elements.",
      "A stacking context limits its children: a child cannot rise above an ancestor's layer.",
      "overflow: visible (default) lets content spill out; hidden clips it; scroll always shows scrollbars; auto adds them only when needed; clip cuts without scrolling.",
      "overflow-x and overflow-y can be set separately. For a text ellipsis, combine white-space: nowrap, overflow: hidden and text-overflow: ellipsis.",
    ],
    code: {
      lang: "css",
      src: `.modal   { position: fixed; z-index: 1000; }
.overlay { position: fixed; z-index: 999; }
.box { width: 200px; height: 100px; overflow: auto; }
.title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`,
    },
    mnemonic: {
      title: "Z = higher up · VHSA",
      line: "z-index needs position; overflow runs Visible, Hidden, Scroll, Auto",
      decode: "A bigger z-index paints later, so it appears on top. On a static element z-index does nothing at all.",
    },
    exam: {
      q: "Explain the z-index and overflow properties.",
      answer: [
        "z-index decides the stacking order of overlapping elements; the larger number is drawn on top.",
        "It applies only to positioned elements.",
        "overflow controls what happens when content exceeds the box.",
        "Values: visible, hidden, scroll and auto.",
        "Add a short example.",
      ],
      keys: ["z-index", "stack", "position", "overflow", "visible", "hidden", "scroll", "auto", "overlap", "layer"],
    },
  },
  {
    id: "c-lists-tables",
    unit: 3,
    title: "Styling Lists & Tables",
    emoji: "📋",
    hook: "list-style for lists, border-collapse for tables.",
    points: [
      "list-style-type accepts disc, circle, square, decimal, lower-alpha, upper-roman and none. list-style-image takes a url(), and list-style-position sets inside or outside.",
      "To build a navigation bar: ul { list-style: none; padding: 0; } with li { display: inline-block; }.",
      "For tables: border, padding, text-align and width: 100%. border-collapse: collapse merges the doubled borders, while border-spacing sets the gap between cells.",
      "Zebra striping uses tr:nth-child(even) { background: #eee; }; row hover uses tr:hover. caption-side and table-layout: fixed also help.",
    ],
    code: {
      lang: "css",
      src: `ul { list-style: square inside; }
nav ul { list-style: none; padding: 0; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #999; padding: 8px; }
tr:nth-child(even) { background: #f2f2f2; }`,
    },
    mnemonic: {
      title: "Collapse = one line",
      line: "border-collapse: collapse fuses the two borders into one",
      decode: "nth-child(even) gives the zebra rows, and list-style: none removes bullets — the standard navbar trick.",
    },
    exam: {
      q: "How are lists and tables styled in CSS?",
      answer: [
        "Lists: list-style-type, list-style-image, list-style-position and the list-style shorthand.",
        "Tables: border, padding, border-collapse, border-spacing and text-align.",
        "nth-child(even) colours alternate rows.",
        "Include a short code example.",
      ],
      keys: ["list-style", "list-style-type", "border-collapse", "border-spacing", "nth-child", "padding", "border", "none", "hover"],
    },
  },
  {
    id: "c-pseudo",
    unit: 3,
    title: "Pseudo-classes & Pseudo-elements",
    emoji: "👻",
    hook: "One colon selects a state; two colons select a part.",
    points: [
      "A pseudo-class uses a single colon and targets a state: :hover, :active, :focus, :visited, :link, :first-child, :last-child, :nth-child(n), :not(x), :checked, :disabled.",
      "A pseudo-element uses a double colon and targets a part: ::before and ::after (which need the content property), ::first-letter, ::first-line, ::selection, ::placeholder.",
      "Link states must be written in the order LVHA: link, visited, hover, active.",
      "::before and ::after add decorative content without touching the HTML.",
    ],
    code: {
      lang: "css",
      src: `a:hover { color: tomato; }
li:first-child { font-weight: bold; }
p::first-letter { font-size: 2em; color: red; }
h2::before { content: "★ "; color: gold; }
input:focus { outline: 2px solid dodgerblue; }`,
    },
    mnemonic: {
      title: "LoVe HAte",
      line: "Link, Visited, Hover, Active — the only correct order",
      decode: "A pseudo-class has one colon and describes a state; a pseudo-element has two and describes a part of the element.",
    },
    exam: {
      q: "Differentiate between a pseudo-class and a pseudo-element, with examples.",
      answer: [
        "A pseudo-class selects a special state and takes one colon: :hover, :focus, :first-child.",
        "A pseudo-element styles part of an element and takes two colons: ::before, ::after, ::first-line.",
        "::before and ::after require the content property.",
        "Link states follow LVHA.",
      ],
      keys: ["pseudo-class", "pseudo-element", "hover", "focus", "first-child", "before", "after", "first-letter", "colon", "state"],
    },
  },
  {
    id: "c-flex",
    unit: 3,
    title: "Flexbox",
    emoji: "💪",
    hot: true,
    hook: "One-dimensional layout — rows and columns, with centring that actually works.",
    points: [
      "Put display: flex on the parent and its children become flex items.",
      "There are two axes: the main axis (horizontal in a row) and the cross axis, perpendicular to it.",
      "flex-direction: row, row-reverse, column or column-reverse.",
      "justify-content works on the main axis: flex-start, center, flex-end, space-between, space-around, space-evenly.",
      "align-items works on the cross axis: stretch (default), center, flex-start, flex-end, baseline.",
      "flex-wrap: nowrap or wrap; gap sets the space between items; align-content aligns wrapped lines.",
      "Item properties: flex-grow, flex-shrink, flex-basis, the flex shorthand, order and align-self.",
      "Perfect centring: display: flex; justify-content: center; align-items: center;",
    ],
    code: {
      lang: "css",
      src: `.container {
  display: flex;
  flex-direction: row;
  justify-content: space-between; /* main  */
  align-items: center;            /* cross */
  flex-wrap: wrap;
  gap: 16px;
}
.item { flex: 1; }   /* equal widths */`,
    },
    mnemonic: {
      title: "JAM + AC",
      line: "Justify acts on the main axis, Align on the cross axis",
      decode: "Switch flex-direction to column and the two axes swap, taking justify and align with them.",
    },
    exam: {
      q: "What is CSS Flexbox? Explain its important properties.",
      answer: [
        "Flexbox is a one-dimensional layout model, arranging items in a row or a column.",
        "Container properties: display: flex, flex-direction, justify-content, align-items, flex-wrap, gap.",
        "Item properties: flex-grow, flex-shrink, flex-basis, order, align-self.",
        "Explain the main axis and the cross axis.",
        "Include a short example.",
      ],
      keys: ["flex", "display", "flex-direction", "justify-content", "align-items", "flex-wrap", "main axis", "cross axis", "flex-grow", "gap"],
    },
  },
  {
    id: "c-grid",
    unit: 3,
    title: "CSS Grid",
    emoji: "🔲",
    hot: true,
    hook: "Two-dimensional layout: rows and columns at the same time.",
    points: [
      "Put display: grid on the parent. Flexbox is one-dimensional; Grid is two-dimensional.",
      "grid-template-columns: 200px 1fr 1fr, or repeat(3, 1fr), with grid-template-rows for the other direction.",
      "fr is a fraction of the free space. Gap can be set with gap, row-gap or column-gap.",
      "Place items with grid-column: 1 / 3 or span 2, and grid-row. Named layouts use grid-area with grid-template-areas.",
      "The responsive trick: grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));",
      "justify-items and align-items align content inside each cell; place-items: center does both.",
    ],
    code: {
      lang: "css",
      src: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.wide { grid-column: span 2; }
.page {
  display: grid;
  grid-template-areas:
    "header header"
    "side   main"
    "footer footer";
}`,
    },
    mnemonic: {
      title: "Flex = line, Grid = graph paper",
      line: "Flexbox lays out one line; Grid lays out the whole sheet",
      decode: "fr means fraction. Use Grid for the page skeleton and Flexbox for alignment inside a component.",
    },
    exam: {
      q: "Explain CSS Grid layout. How does it differ from Flexbox?",
      answer: [
        "Grid is a two-dimensional layout system controlling rows and columns together.",
        "display: grid, grid-template-columns and rows, gap, the fr unit and repeat().",
        "Placement through grid-column, grid-row and grid-area.",
        "Flexbox is one-dimensional, Grid is two-dimensional.",
        "Include a short example.",
      ],
      keys: ["grid", "display", "grid-template-columns", "grid-template-rows", "fr", "gap", "repeat", "two-dimensional", "2d", "span", "grid-area"],
    },
  },
  {
    id: "c-vars",
    unit: 3,
    title: "CSS Variables (Custom Properties)",
    emoji: "🧪",
    hot: true,
    hook: "Declare --name: value; and use it with var(--name).",
    points: [
      "Declare with two dashes: --main-color: #6366f1; then use color: var(--main-color);",
      "Global variables live in :root, which matches the html element.",
      "Fallbacks: var(--x, blue) uses blue when the variable is missing.",
      "Scope: a variable applies inside the selector that declares it and inside its children, and it can be overridden lower down.",
      "The payoff: change one value and the whole site updates, theming becomes trivial, and JavaScript can set it with el.style.setProperty('--main-color', 'red').",
    ],
    code: {
      lang: "css",
      src: `:root {
  --brand: #6366f1;
  --gap: 16px;
}
.btn  { background: var(--brand); padding: var(--gap); }
.dark { --brand: #f59e0b; }      /* override */
.x    { color: var(--missing, gray); }`,
    },
    mnemonic: {
      title: "Two dashes in, var() out",
      line: "Declare with --, read with var()",
      decode: "A variable is a remote control: change it once and every component that uses it updates. The global socket is :root.",
    },
    exam: {
      q: "What are CSS variables? Write the syntax and the benefits.",
      answer: [
        "Custom properties that store values for reuse across the stylesheet.",
        "Declaration: --name: value; — usage: var(--name).",
        "Declare globals in :root and provide a fallback as var(--x, default).",
        "Benefits: easier maintenance, simple theming, and values that JavaScript can change at runtime.",
        "Add a short example.",
      ],
      keys: ["custom property", "--", "var(", ":root", "fallback", "global", "reuse", "theme", "scope"],
    },
  },
  {
    id: "c-transition",
    unit: 3,
    title: "Transitions & Transformations",
    emoji: "✨",
    hot: true,
    hook: "transition smooths a change; transform moves, turns and scales.",
    points: [
      "transition: property duration timing-function delay; — for example transition: all 0.3s ease 0s.",
      "Timing functions: ease (default), linear, ease-in, ease-out, ease-in-out and cubic-bezier().",
      "A transition needs a trigger: :hover, :focus or a class change from JavaScript. Declare it on the base element, not only on hover, so the return is smooth too.",
      "Transform functions: translate(x, y), rotate(deg), scale(n), skew(deg). transform-origin moves the pivot.",
      "Several transforms can be combined: transform: translateY(-5px) rotate(5deg) scale(1.1);",
      "For looping motion, @keyframes with animation-name, animation-duration and animation-iteration-count.",
    ],
    code: {
      lang: "css",
      src: `.card {
  transition: transform 0.3s ease, box-shadow 0.3s;
}
.card:hover {
  transform: translateY(-8px) scale(1.05) rotate(2deg);
  box-shadow: 0 10px 20px rgba(0,0,0,.3);
}
@keyframes spin { to { transform: rotate(360deg); } }
.loader { animation: spin 1s linear infinite; }`,
    },
    mnemonic: {
      title: "P-D-T-D & TRSS",
      line: "Property, Duration, Timing, Delay — and Translate, Rotate, Scale, Skew",
      decode: "Those are the four parts of a transition and the four transform functions. Without a trigger, a transition never fires.",
    },
    exam: {
      q: "Explain CSS transition and transform.",
      answer: [
        "A transition animates the change of a property value over time.",
        "Syntax: property, duration, timing-function, delay.",
        "Timing functions: ease, linear, ease-in, ease-out, ease-in-out.",
        "Transform: translate, rotate, scale, skew.",
        "Show an example with :hover.",
      ],
      keys: ["transition", "duration", "timing", "delay", "ease", "transform", "translate", "rotate", "scale", "skew", "hover"],
    },
  },
  {
    id: "c-responsive",
    unit: 3,
    title: "Responsive Design & Media Queries",
    emoji: "📱",
    hook: "One layout that fits every screen.",
    points: [
      "Responsive web design makes the layout adapt to phone, tablet and desktop without a separate site.",
      "Three pillars: fluid grids (%, fr, flex and grid), flexible images (max-width: 100%) and media queries.",
      "The viewport meta tag is mandatory: <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
      "Media query syntax: @media (max-width: 768px) { ... } applies that CSS when the screen is 768px or narrower.",
      "Common breakpoints: 480px for phones, 768px for tablets, 1024px for laptops and 1200px and above for desktops.",
      "Media types are screen and print; conditions include min-width, max-width and orientation.",
    ],
    code: {
      lang: "css",
      src: `img { max-width: 100%; height: auto; }
.cards { display: grid; grid-template-columns: repeat(3, 1fr); }

@media (max-width: 768px) {
  .cards { grid-template-columns: 1fr; }
}
@media print { nav { display: none; } }`,
    },
    mnemonic: {
      title: "FIM",
      line: "Fluid grid, Image flexible, Media query",
      decode: "Three ingredients, and never forget the viewport meta tag — without it a phone renders the desktop layout zoomed out.",
    },
    exam: {
      q: "Explain responsive web design and media queries.",
      answer: [
        "Responsive web design makes a site render correctly at every device size.",
        "Fluid layouts, flexible images and media queries.",
        "The viewport meta tag is required.",
        "@media (max-width: 768px) { } syntax, with standard breakpoints.",
        "Include a short example.",
      ],
      keys: ["responsive", "media query", "@media", "viewport", "breakpoint", "max-width", "min-width", "fluid", "flexible", "device"],
    },
  },
  {
    id: "c-mobilefirst",
    unit: 3,
    title: "Mobile-First Design",
    emoji: "📲",
    hot: true,
    hook: "Write the small-screen CSS first, then add rules upward with min-width.",
    points: [
      "Mobile-first means the base CSS targets phones; larger screens are handled by @media (min-width: ...) queries.",
      "Desktop-first is the reverse: the base CSS targets desktop and @media (max-width: ...) scales down.",
      "The benefits are a lighter payload on mobile, progressive enhancement, and priorities that match where most traffic comes from.",
      "It forces a content hierarchy: only what matters survives the small screen.",
      "A typical flow: one column on mobile, two at 768px, three or four at 1024px.",
    ],
    code: {
      lang: "css",
      src: `/* base = mobile */
.cards { display: grid; grid-template-columns: 1fr; gap: 12px; }

@media (min-width: 768px)  { .cards { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .cards { grid-template-columns: repeat(4, 1fr); } }`,
    },
    mnemonic: {
      title: "MIN = Mobile, Increasing",
      line: "Mobile-first uses min-width; desktop-first uses max-width",
      decode: "Build outward from the smallest screen. If the media queries grow with min-width, the approach is mobile-first.",
    },
    exam: {
      q: "What is the mobile-first approach? Write its benefits.",
      answer: [
        "Base CSS is written for mobile, then min-width media queries add rules for larger screens.",
        "Desktop-first instead uses max-width queries.",
        "Benefits: better performance, progressive enhancement, and alignment with the majority of users.",
        "Include a short example.",
      ],
      keys: ["mobile-first", "min-width", "base", "progressive", "performance", "media query", "desktop-first", "max-width", "small", "larger"],
    },
  },
  {
    id: "c-bootstrap",
    unit: 3,
    title: "Bootstrap (Practical Intro)",
    emoji: "🅱️",
    hot: true,
    hook: "Ready-made components on a twelve-column grid.",
    points: [
      "Bootstrap is the most widely used CSS framework, originally built at Twitter. It ships ready-made classes for buttons, cards, navbars, modals and alerts.",
      "Include the CDN <link> in the head, and the bundle <script> before the closing body tag for the JavaScript components.",
      "Grid: .container > .row > .col-*. It is a twelve-column system, so col-md-6 means half width from the medium breakpoint upward.",
      "Breakpoints: xs (<576), sm (≥576), md (≥768), lg (≥992), xl (≥1200), xxl (≥1400).",
      "Utility classes: m-3, p-2, text-center, d-flex, justify-content-between, bg-primary, rounded, shadow.",
      "Components: btn btn-primary, card, navbar navbar-expand-lg, alert alert-success, form-control.",
    ],
    code: {
      lang: "html",
      src: `<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

<div class="container">
  <div class="row">
    <div class="col-12 col-md-6">Left</div>
    <div class="col-12 col-md-6">Right</div>
  </div>
  <button class="btn btn-primary">Click</button>
</div>`,
    },
    mnemonic: {
      title: "12 columns, 576-768-992-1200-1400",
      line: "Container, Row, Column — then the breakpoint ascending",
      decode: "Bootstrap gives you furniture that is already built; you arrange it. Tailwind gives you the raw planks instead.",
    },
    exam: {
      q: "What is Bootstrap? Explain its grid system and components.",
      answer: [
        "An open-source CSS framework for responsive, mobile-first sites.",
        "It is included through a CDN link.",
        "Twelve-column grid: container, row and col-*, with the breakpoints sm, md, lg, xl and xxl.",
        "Components include buttons, navbar, cards, alerts and modals, plus utility classes.",
        "Add a short example.",
      ],
      keys: ["framework", "cdn", "grid", "container", "row", "col", "12", "breakpoint", "navbar", "btn", "responsive"],
    },
  },
  {
    id: "c-tailwind",
    unit: 3,
    title: "Tailwind CSS (Overview)",
    emoji: "🌬️",
    hot: true,
    hook: "Utility-first: compose the design in the markup.",
    points: [
      "Tailwind is a utility-first framework: small classes applied directly in the HTML, such as bg-blue-500 text-white p-4 rounded-lg.",
      "Little custom CSS is needed, and spacing and colour scales keep the design consistent.",
      "Responsive prefixes: md:flex, lg:grid-cols-3, following mobile-first order. State prefixes: hover:bg-blue-700, focus:, dark:.",
      "Bootstrap ships finished components; Tailwind supplies building blocks for a custom design.",
      "The trade-offs are long class lists in the markup and a learning curve for the utility names.",
      "Unused classes are stripped at build time, so the final CSS stays small.",
    ],
    code: {
      lang: "html",
      src: `<button class="bg-indigo-600 hover:bg-indigo-700 text-white
               font-semibold px-6 py-2 rounded-lg shadow
               md:px-10">
  Click me
</button>`,
    },
    mnemonic: {
      title: "Lego vs furniture",
      line: "Tailwind is the Lego box; Bootstrap is the showroom",
      decode: "Each utility does one thing — p-4 is one rem of padding — and prefixes such as md: or hover: make it conditional.",
    },
    exam: {
      q: "Give an overview of Tailwind CSS. How does it differ from Bootstrap?",
      answer: [
        "A utility-first CSS framework where styling lives in the markup.",
        "Example: bg-blue-500 text-white p-4.",
        "Responsive and state prefixes: md: and hover:.",
        "Bootstrap provides pre-built components; Tailwind provides low-level utilities.",
        "Pros: custom design and small CSS. Cons: long class names.",
      ],
      keys: ["utility", "utility-first", "class", "tailwind", "bootstrap", "responsive", "hover", "md:", "component", "custom"],
    },
  },
];
