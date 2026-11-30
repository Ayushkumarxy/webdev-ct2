import type { Topic } from "./types";

export const cssTopics: Topic[] = [
  {
    id: "c-intro",
    unit: 3,
    title: "Intro to CSS, Types & Syntax",
    emoji: "🎨",
    hook: "HTML = skeleton, CSS = kapde + makeup.",
    points: [
      "CSS = Cascading Style Sheets. Web page ka look (color, layout, font) control karti hai. Content aur design alag rakhti hai.",
      "Syntax: selector { property: value; } — jaise p { color: red; }. Comment: /* ... */",
      "3 Types: (1) Inline — tag ke andar style=\"\" (2) Internal — <style> tag, <head> mein (3) External — alag .css file, <link rel=\"stylesheet\" href=\"style.css\"> (BEST practice).",
      "Cascading = kaun si rule jeetegi? Specificity: Inline (1000) > ID (100) > Class (10) > Element (1). Barabar ho to LAST rule jeetti hai. !important sabko harata hai.",
      "Inheritance: kuch properties (color, font) child ko parent se mil jaati hain.",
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
      line: "Indian Idli Chutney Egg = Inline ID Class Element",
      decode: "Inline(1000) > ID(100) > Class(10) > Element(1). Sabse bhaari jeetta hai!",
    },
    exam: {
      q: "CSS kya hai? CSS ke types example ke saath likho.",
      answer: [
        "CSS = Cascading Style Sheets, HTML ko style karne ke liye.",
        "Syntax: selector { property: value; }",
        "Inline CSS — style attribute; Internal — <style> in head; External — .css file with <link>.",
        "External sabse best: reuse, maintain easily.",
        "Priority: inline > ID > class > element.",
      ],
      keys: ["cascading", "style", "selector", "property", "value", "inline", "internal", "external", "link", "specificity"],
    },
  },
  {
    id: "c-selectors",
    unit: 3,
    title: "CSS Selectors",
    emoji: "🎯",
    hook: "Selector = 'kis element ko style karna hai' ka nishana.",
    points: [
      "Universal: * {} (sab). Element: p {}. Class: .btn {} (dot). ID: #hero {} (hash, page mein unique).",
      "Group: h1, h2, p {} — comma se kai selectors ek saath.",
      "Descendant: div p (div ke andar koi bhi p). Child: div > p (sirf seedha bachcha).",
      "Adjacent sibling: h1 + p (h1 ke turant baad wala p). General sibling: h1 ~ p (h1 ke baad ke sab p).",
      "Attribute: input[type=\"text\"], a[href^=\"https\"] (starts with), [href$=\".pdf\"] (ends with).",
      "Pseudo-class (:hover) aur pseudo-element (::before) bhi selectors hain.",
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
      line: "Class mein Dot (.), ID mein Hash (#)",
      decode: "Class = Classroom mein bahut bachche (reuse, dot jaise kai). ID = Identity card (unique, #hashtag unique hota hai).",
    },
    exam: {
      q: "CSS selectors ke types explain karo.",
      answer: [
        "Universal (*), Element (p), Class (.name), ID (#name).",
        "Group (a, b), Descendant (a b), Child (a > b).",
        "Sibling: adjacent (+), general (~).",
        "Attribute selector [type=\"text\"].",
        "Har ek ka ek example.",
      ],
      keys: ["universal", "class", "id", "element", "group", "descendant", "child", "sibling", "attribute", "selector"],
    },
  },
  {
    id: "c-colors-fonts",
    unit: 3,
    title: "Colors, Backgrounds, Fonts & Text",
    emoji: "🌈",
    hook: "color + background + font = style ka rang-roop.",
    points: [
      "Colors: name (red), HEX #ff0000 (#RRGGBB), rgb(255,0,0), rgba(255,0,0,0.5) (a = alpha/transparency 0–1), hsl(0,100%,50%).",
      "Background: background-color, background-image: url(), background-repeat (no-repeat), background-position (center), background-size (cover/contain), background-attachment (fixed).",
      "Font: font-family (fallback list), font-size, font-weight (bold/700), font-style (italic), font-variant.",
      "Text: color, text-align (left/center/right/justify), text-decoration (none/underline), text-transform (uppercase), line-height, letter-spacing, word-spacing, text-shadow, text-indent.",
      "Google Fonts @import ya <link> se custom fonts aate hain.",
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
      line: "RGB = 0–255 ki teen batti; A = Alpha = 'Aarpaar' dikhna (transparency)",
      decode: "HEX = # + 6 digits (RR GG BB). Alpha 0 = bilkul gayab, 1 = poora rang.",
    },
    exam: {
      q: "CSS mein color, background aur font properties likho.",
      answer: [
        "Color formats: name, HEX, RGB, RGBA, HSL.",
        "Background: color, image, repeat, position, size, attachment.",
        "Font: family, size, weight, style.",
        "Text: align, decoration, transform, line-height, shadow.",
        "Example CSS.",
      ],
      keys: ["hex", "rgb", "rgba", "background", "repeat", "font-family", "font-size", "font-weight", "text-align", "text-decoration"],
    },
  },
  {
    id: "c-box",
    unit: 3,
    title: "Box Model, Borders, Margin, Padding",
    emoji: "📦",
    hook: "Har element ek dabba hai: content → padding → border → margin.",
    points: [
      "Box Model layers (andar se bahar): Content → Padding → Border → Margin.",
      "Padding = content aur border ke beech ki jagah (andar). Margin = border ke bahar, doosre elements se doori.",
      "Shorthand: margin: 10px 20px 30px 40px → Top Right Bottom Left (clockwise). 2 values = top/bottom, left/right. 'margin: 0 auto' = block ko center.",
      "Total width = width + padding(L+R) + border(L+R) + margin(L+R). box-sizing: border-box → width mein padding + border bhi shamil.",
      "Border: border: 2px solid red; styles: solid, dashed, dotted, double. border-radius = gol kone (50% = circle).",
      "Width/Height: width, height, min-width, max-width. Vertical margins collapse hote hain (bada wala jeetta hai).",
    ],
    code: {
      lang: "css",
      src: `.box {
  width: 200px;
  padding: 20px;
  border: 5px solid navy;
  margin: 10px auto;        /* center */
  border-radius: 12px;
  box-sizing: border-box;   /* width = 200 total */
}`,
    },
    mnemonic: {
      title: "CPBM & TRBL",
      line: "Chhota Packet Bada Mazaa (Content Padding Border Margin) · TRouBLe (Top Right Bottom Left)",
      decode: "Andar se bahar: C-P-B-M. Margin/padding ke 4 values clockwise: T-R-B-L = TRouBLe.",
    },
    exam: {
      q: "CSS Box Model diagram ke saath explain karo.",
      answer: [
        "Har HTML element ek rectangular box hai.",
        "4 parts: Content, Padding, Border, Margin (andar se bahar).",
        "Padding andar ki space; margin bahar ki space.",
        "Total width formula; box-sizing: border-box.",
        "Diagram banao + code.",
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
    hook: "px fixed; baaki sab relative.",
    points: [
      "px = pixel, absolute/fixed size (screen ke hisaab se nahi badalta).",
      "% = PARENT element ke size ka percent. width: 50% → parent ka aadha.",
      "em = PARENT ke font-size ka multiple (nested mein compound hota hai!). Parent 16px, 2em = 32px.",
      "rem = ROOT (<html>) ke font-size ka multiple. Default 16px, to 2rem = 32px. Compound nahi hota → predictable.",
      "vw = viewport width ka 1%. vh = viewport height ka 1%. 100vh = poori screen height. vmin/vmax bhi hote hain.",
      "Absolute units: px, pt, cm, mm, in. Relative: %, em, rem, vw, vh. Responsive design ke liye relative units use karo.",
    ],
    code: {
      lang: "css",
      src: `html   { font-size: 16px; }
.a { font-size: 2rem; }     /* 32px (root x2) */
.b { font-size: 1.5em; }    /* parent x1.5   */
.c { width: 50%; }          /* parent ka 50% */
.hero { height: 100vh; width: 100vw; }`,
    },
    mnemonic: {
      title: "EM = Mummy, REM = Root",
      line: "EM = Mummy (parent) ka size · REM = Root (html) ka size",
      decode: "vw = View Width ka 1%, vh = View Height ka 1%. % = Parent ka hissa.",
    },
    exam: {
      q: "CSS units explain karo: px, %, em, rem, vh, vw.",
      answer: [
        "px — fixed/absolute unit.",
        "% — parent element ke relative.",
        "em — parent font-size ke relative; rem — root (html) font-size ke relative.",
        "vw/vh — viewport width/height ka 1%.",
        "Absolute vs relative units; relative units responsive design mein useful.",
      ],
      keys: ["px", "percent", "em", "rem", "vw", "vh", "viewport", "relative", "absolute", "root", "parent"],
    },
  },
  {
    id: "c-display-pos",
    unit: 3,
    title: "Display & Basic Positioning",
    emoji: "📌",
    hook: "display = behaviour, position = jagah.",
    points: [
      "display: block (poori line, width/height milti), inline (sirf content jitna, width/height nahi), inline-block (inline + width/height), none (gayab, jagah bhi khali), flex, grid.",
      "visibility: hidden → gayab par jagah ghire rehti hai. display: none → jagah bhi nahi.",
      "position: static (default, normal flow), relative (apni original jagah se offset), absolute (nearest positioned parent ke hisaab se), fixed (viewport ke hisaab se, scroll par bhi wahin), sticky (scroll hone tak normal, phir chipak jata hai).",
      "top / right / bottom / left sirf positioned elements (static ke alawa) par kaam karte hain.",
      "Absolute use karna ho to parent par position: relative lagao.",
      "float: left/right + clear: both (purana layout tareeka).",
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
      line: "Shahrukh Rocks, Aamir Fabulous, Salman Super",
      decode: "Static · Relative · Absolute · Fixed · Sticky — 5 position values order mein.",
    },
    exam: {
      q: "CSS position property ki values example ke saath likho.",
      answer: [
        "static — default.",
        "relative — original position se shift.",
        "absolute — nearest positioned ancestor ke relative.",
        "fixed — viewport ke relative, scroll par nahi hilta.",
        "sticky — scroll threshold tak relative, phir fixed.",
        "top/right/bottom/left se offset.",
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
    hook: "z-index = kaun upar (layer), overflow = bahar nikle content ka kya hoga.",
    points: [
      "z-index: elements ka stacking order (screen ki taraf depth). Bada number = upar. Negative bhi allowed.",
      "z-index SIRF positioned elements par kaam karta hai (relative/absolute/fixed/sticky) — static par nahi. (Flex/grid items par bhi chalta hai.)",
      "Stacking context: parent ka z-index child ko limit karta hai; child parent se bahar upar nahi ja sakta.",
      "overflow: visible (default, bahar nikalta), hidden (kaat do), scroll (hamesha scrollbar), auto (zaroorat par scrollbar), clip.",
      "overflow-x / overflow-y alag alag. text-overflow: ellipsis (...) ke saath white-space: nowrap + overflow: hidden.",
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
      title: "Z = Zyada upar · VHSA",
      line: "Z-index: Zyada number = Zyada upar · Overflow: 'Vaah Hamari Sahi Answer' = Visible Hidden Scroll Auto",
      decode: "z-index ko position chahiye (static pe zero kaam). Overflow default = visible.",
    },
    exam: {
      q: "z-index aur overflow property explain karo.",
      answer: [
        "z-index overlapping elements ka stack order decide karta hai; bada number upar.",
        "Positioned elements par hi kaam karta hai.",
        "overflow content box se bahar jaye to handle karta hai.",
        "Values: visible, hidden, scroll, auto.",
        "Example code.",
      ],
      keys: ["z-index", "stack", "position", "overflow", "visible", "hidden", "scroll", "auto", "overlap", "layer"],
    },
  },
  {
    id: "c-lists-tables",
    unit: 3,
    title: "Styling Lists & Tables",
    emoji: "📋",
    hook: "list-style aur border-collapse yaad rakho.",
    points: [
      "list-style-type: disc, circle, square, decimal, lower-alpha, upper-roman, none. list-style-image: url(). list-style-position: inside/outside.",
      "Navbar banane ke liye: ul { list-style: none; padding: 0; } aur li { display: inline-block; }.",
      "Table: border, padding, text-align, width: 100%. border-collapse: collapse → double border ek ho jata hai. border-spacing → cells ke beech gap.",
      "Zebra stripes: tr:nth-child(even) { background: #eee; }. Hover row: tr:hover. caption-side, table-layout: fixed.",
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
      title: "Collapse = Ek ho gaya",
      line: "border-collapse: collapse → do lines collapse ho kar ek",
      decode: "nth-child(even) = zebra. list-style: none = bullets gayab (navbar trick).",
    },
    exam: {
      q: "CSS se list aur table kaise style karte hain?",
      answer: [
        "list-style-type, list-style-image, list-style-position, list-style shorthand.",
        "Table: border, padding, border-collapse, border-spacing, text-align.",
        "nth-child(even) se alternate row color.",
        "Example code.",
      ],
      keys: ["list-style", "list-style-type", "border-collapse", "border-spacing", "nth-child", "padding", "border", "none", "hover"],
    },
  },
  {
    id: "c-pseudo",
    unit: 3,
    title: "Pseudo-classes & Pseudo-elements",
    emoji: "👻",
    hook: "Single colon = state, double colon = part.",
    points: [
      "Pseudo-class (: ek colon) = element ki special STATE: :hover, :active, :focus, :visited, :link, :first-child, :last-child, :nth-child(n), :not(x), :checked, :disabled.",
      "Pseudo-element (:: do colon) = element ka ek HISSA: ::before, ::after (content property zaroori), ::first-letter, ::first-line, ::selection, ::placeholder.",
      "Link states ka order: a:link → a:visited → a:hover → a:active (LVHA).",
      "::before / ::after se decorative content bina HTML badle add hota hai.",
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
      line: "LoVe HAte = Link, Visited, Hover, Active",
      decode: "Link styles ka sahi order (LVHA). Pseudo-CLASS = 1 colon (state), Pseudo-ELEMENT = 2 colons (part).",
    },
    exam: {
      q: "Pseudo-class aur pseudo-element mein difference likho with examples.",
      answer: [
        "Pseudo-class: special state ko select karta hai, ek colon — :hover, :focus, :first-child.",
        "Pseudo-element: element ke part ko style karta hai, double colon — ::before, ::after, ::first-line.",
        "::before/::after mein content property chahiye.",
        "Link order LVHA.",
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
    hook: "Ek dimension (row ya column) ka layout — center karna ho to flex!",
    points: [
      "Parent par display: flex lagao → children flex items ban jaate hain.",
      "2 axes: Main axis (default horizontal / row) aur Cross axis (uske perpendicular).",
      "flex-direction: row | row-reverse | column | column-reverse.",
      "justify-content (MAIN axis): flex-start, center, flex-end, space-between, space-around, space-evenly.",
      "align-items (CROSS axis): stretch (default), center, flex-start, flex-end, baseline.",
      "flex-wrap: nowrap | wrap. gap: items ke beech space. align-content: wrapped lines ki alignment.",
      "Item properties: flex-grow (bachi jagah lena), flex-shrink, flex-basis, flex: 1 (shorthand), order, align-self.",
      "Perfect center: display:flex; justify-content:center; align-items:center;",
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
.item { flex: 1; }   /* sab barabar chaude */`,
    },
    mnemonic: {
      title: "JAM + AC",
      line: "JAM = Justify → Main · AC = Align → Cross",
      decode: "Justify-content = Main axis. Align-items = Cross axis. Direction column ho to axes ulat jaate hain!",
    },
    exam: {
      q: "CSS Flexbox kya hai? Important properties explain karo.",
      answer: [
        "Flexbox 1-D layout model hai (row ya column); responsive layout asaan.",
        "Container: display:flex, flex-direction, justify-content, align-items, flex-wrap, gap.",
        "Items: flex-grow, flex-shrink, flex-basis, order, align-self.",
        "Main axis & cross axis concept.",
        "Example code.",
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
    hook: "2-D layout: rows + columns dono ek saath.",
    points: [
      "Parent par display: grid. Flexbox = 1-D (ek line), Grid = 2-D (rows AUR columns).",
      "grid-template-columns: 200px 1fr 1fr; ya repeat(3, 1fr). grid-template-rows bhi.",
      "fr = fraction unit (bachi hui jagah ka hissa). gap / row-gap / column-gap.",
      "Item placement: grid-column: 1 / 3 ya span 2. grid-row. grid-area + grid-template-areas se naam wale layout.",
      "Responsive trick: grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));",
      "justify-items / align-items cell ke andar alignment; place-items: center.",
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
      title: "Flex = Line, Grid = Graph paper",
      line: "FLEX = ek Line · GRID = Graph paper (do dimension)",
      decode: "fr = 'fraction'. repeat(3, 1fr) = 3 barabar columns. Page layout → Grid, component andar ka alignment → Flex.",
    },
    exam: {
      q: "CSS Grid layout explain karo. Flexbox se difference?",
      answer: [
        "Grid 2-dimensional layout system hai (rows + columns).",
        "display:grid, grid-template-columns/rows, gap, fr unit, repeat().",
        "grid-column / grid-row / grid-area se placement.",
        "Flexbox 1-D hota hai; Grid 2-D.",
        "Example code.",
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
    hook: "--naam: value; aur var(--naam) se use.",
    points: [
      "Declare: --main-color: #6366f1; (do dash se shuru). Use: color: var(--main-color);",
      "Global variables :root { } mein likhte hain (root = html element).",
      "Fallback: var(--x, blue) — variable na mile to blue.",
      "Scope: jis selector mein declare, usi ke andar (aur children mein) kaam karta hai; override ho sakta hai.",
      "Faayde: ek jagah badlo, sab jagah badal jaye; dark/light theme asaan; JS se bhi badal sakte hain: el.style.setProperty('--main-color', 'red').",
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
      title: "Do Dash + var()",
      line: "'Do daash' (--) se banao, 'var()' se bulao",
      decode: "Variable = TV ka remote: ek baar badlo, poora ghar (website) badal jaye. Global jagah = :root.",
    },
    exam: {
      q: "CSS Variables kya hain? Syntax aur faayde likho.",
      answer: [
        "Custom properties jo values store karte hain, reuse ke liye.",
        "Declaration: --name: value; ; use: var(--name).",
        ":root mein global; fallback value var(--x, default).",
        "Faayde: maintainability, theming, JS se change.",
        "Example.",
      ],
      keys: ["custom propert", "--", "var(", ":root", "fallback", "global", "reuse", "theme", "scope"],
    },
  },
  {
    id: "c-transition",
    unit: 3,
    title: "Transitions & Transformations",
    emoji: "✨",
    hot: true,
    hook: "Smooth badlav (transition) + hilna-ghoomna (transform).",
    points: [
      "transition: property duration timing-function delay; — jaise transition: all 0.3s ease 0s;",
      "Timing functions: ease (default), linear, ease-in, ease-out, ease-in-out, cubic-bezier().",
      "Transition ko trigger chahiye: :hover, :focus, class change (JS). Original element par likho, hover par nahi, tabhi wapas bhi smooth aayega.",
      "transform functions: translate(x,y), rotate(deg), scale(n), skew(deg). transform-origin se pivot badalta hai.",
      "Kai transforms ek saath: transform: translateY(-5px) rotate(5deg) scale(1.1);",
      "Basic animation: @keyframes + animation-name, animation-duration, animation-iteration-count.",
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
      line: "Pyaar Dil Tak Delay (Property, Duration, Timing, Delay) · TRSS = Translate Rotate Scale Skew",
      decode: "Transition ke 4 parts + Transform ke 4 functions. Transition bina trigger (hover) ke nahi chalta.",
    },
    exam: {
      q: "CSS transition aur transform explain karo.",
      answer: [
        "Transition property value ke change ko smoothly animate karta hai.",
        "Syntax: property, duration, timing-function, delay.",
        "Timing: ease, linear, ease-in, ease-out, ease-in-out.",
        "Transform: translate, rotate, scale, skew.",
        "Example with :hover.",
      ],
      keys: ["transition", "duration", "timing", "delay", "ease", "transform", "translate", "rotate", "scale", "skew", "hover"],
    },
  },
  {
    id: "c-responsive",
    unit: 3,
    title: "Responsive Design & Media Queries",
    emoji: "📱",
    hook: "Ek website, har screen par fit.",
    points: [
      "Responsive Web Design (RWD): layout phone, tablet, desktop sab par apne aap adjust ho.",
      "3 pillars: Fluid grids (%, fr, flex/grid) + Flexible images (max-width: 100%) + Media Queries.",
      "Viewport meta tag zaroori: <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
      "Media query syntax: @media (max-width: 768px) { ... } — screen 768px ya chhoti ho to ye CSS lagao.",
      "Common breakpoints: 480px (phone), 768px (tablet), 1024px (laptop), 1200px+ (desktop).",
      "Media types: screen, print. Conditions: min-width, max-width, orientation: landscape/portrait.",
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
      line: "FIM = Fluid grid + Image flexible + Media query",
      decode: "'FIM' (film) dekho har screen par! Aur viewport meta tag mat bhoolna.",
    },
    exam: {
      q: "Responsive web design aur media queries explain karo.",
      answer: [
        "RWD = website har device size par sahi dikhe.",
        "Fluid layouts, flexible images, media queries.",
        "Viewport meta tag.",
        "@media (max-width: 768px) { } syntax; breakpoints.",
        "Example code.",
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
    hook: "Pehle mobile ka CSS, phir bade screen ke liye min-width se badhao.",
    points: [
      "Mobile-First = base CSS chhote (mobile) screen ke liye likho, bade screen ke liye @media (min-width: ...) se upgrade karo.",
      "Desktop-First = base desktop ke liye, @media (max-width) se chhota karo. Mobile-first mein MIN-width use hota hai.",
      "Faayde: faster load on mobile (kam CSS), better performance, progressive enhancement, kyunki zyada users mobile par hain.",
      "Content priority sochni padti hai — sirf zaroori cheezein pehle.",
      "Flow: 1 column (mobile) → 2 columns (≥768px) → 3-4 columns (≥1024px).",
    ],
    code: {
      lang: "css",
      src: `/* base = mobile */
.cards { display: grid; grid-template-columns: 1fr; gap: 12px; }

@media (min-width: 768px)  { .cards { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .cards { grid-template-columns: repeat(4, 1fr); } }`,
    },
    mnemonic: {
      title: "MIN = Mobile se Increase",
      line: "Mobile-first = MIN-width · Desktop-first = MAX-width",
      decode: "Chhote se bade ki taraf badhte jao (min se). Chhota → Bada = Mobile → Desktop.",
    },
    exam: {
      q: "Mobile-first approach kya hai? Faayde likho.",
      answer: [
        "Pehle mobile ke liye base CSS, phir bade screens ke liye min-width media queries.",
        "Desktop-first mein max-width use hota hai.",
        "Faayde: performance, progressive enhancement, mobile users zyada.",
        "Example code.",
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
    hook: "Ready-made CSS + JS components, 12-column grid.",
    points: [
      "Bootstrap = sabse popular CSS framework (Twitter ne banaya). Ready-made classes: buttons, cards, navbar, modal, alerts.",
      "Use: CDN <link> head mein + (JS ke liye) bundle <script> body ke end mein.",
      "Grid: .container > .row > .col-*. 12-column system. col-md-6 = medium screen par 6/12 (aadha).",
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
      title: "12 + SM MD LG XL XXL",
      line: "Bootstrap = 12 mahine ki grid · 576-768-992-1200-1400",
      decode: "Container → Row → Col (CRC). Size order: sm < md < lg < xl < xxl. Bootstrap = ready furniture.",
    },
    exam: {
      q: "Bootstrap kya hai? Grid system aur components likho.",
      answer: [
        "Open-source CSS framework for responsive, mobile-first sites.",
        "CDN link se include karte hain.",
        "12-column grid: container, row, col-*; breakpoints sm, md, lg, xl, xxl.",
        "Components: buttons, navbar, card, alert, modal; utilities.",
        "Example.",
      ],
      keys: ["framework", "cdn", "grid", "container", "row", "col", "12", "breakpoint", "navbar", "btn", "responsive"],
    },
  },
  {
    id: "c-tailwind",
    unit: 3,
    title: "Tailwind CSS (Overview)",
    emoji: "🌬️",
    hook: "Utility-first: class se hi design, CSS file kam likho.",
    points: [
      "Tailwind = utility-first CSS framework. Chhoti chhoti classes seedhe HTML mein: bg-blue-500 text-white p-4 rounded-lg.",
      "Custom CSS bahut kam likhna padta hai; design consistency (spacing, colors scale).",
      "Responsive prefixes: md:flex, lg:grid-cols-3 (mobile-first). State prefixes: hover:bg-blue-700, focus:, dark:.",
      "Bootstrap = ready-made components (btn, card). Tailwind = building blocks (utilities) — apna design banao.",
      "Cons: HTML mein lambi class list; seekhne mein classes yaad rakhni padti hain.",
      "Unused CSS build time par hata deta hai → chhoti file.",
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
      title: "Lego vs Furniture",
      line: "Tailwind = Lego blocks · Bootstrap = ready-made furniture",
      decode: "Tailwind: class = ek chhoti property (p-4 = padding 1rem). Prefix md: / hover: se condition.",
    },
    exam: {
      q: "Tailwind CSS ka overview likho. Bootstrap se difference?",
      answer: [
        "Utility-first CSS framework; classes HTML mein.",
        "Example: bg-blue-500 text-white p-4.",
        "Responsive/state prefixes: md:, hover:.",
        "Bootstrap pre-built components deta hai; Tailwind low-level utilities.",
        "Pros: custom design, chhoti CSS; Cons: lambi class names.",
      ],
      keys: ["utility", "utility-first", "class", "tailwind", "bootstrap", "responsive", "hover", "md:", "component", "custom"],
    },
  },
];
