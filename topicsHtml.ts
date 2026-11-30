import type { Topic } from "./types";

export const htmlTopics: Topic[] = [
  {
    id: "h-intro",
    unit: 1,
    title: "HTML Intro & Basic Structure",
    emoji: "🧱",
    hook: "HTML = web page ka skeleton (haddi ka dhancha).",
    points: [
      "HTML = HyperText Markup Language. Ye programming language nahi, MARKUP language hai.",
      "HyperText = links jo ek page ko doosre se jodte hain. Markup = tags se content ko meaning dena.",
      "Tim Berners-Lee ne 1991 mein banayi. Latest version = HTML5.",
      "Element = <opening tag> + content + </closing tag>. Attribute = tag ki extra info (name=\"value\").",
      "Empty (void) tags: <br>, <hr>, <img>, <input>, <meta>, <link> — inka closing tag nahi hota.",
      "Basic structure: <!DOCTYPE html> → <html> → <head> (title, meta, link) → <body> (jo screen par dikhta hai).",
      "Block elements (div, p, h1) poori line lete hain; Inline elements (span, a, b) sirf apni jagah.",
    ],
    code: {
      lang: "html",
      src: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello Rungta!</h1>
    <p>Ye mera pehla page hai.</p>
  </body>
</html>`,
    },
    mnemonic: {
      title: "D-H-H-B",
      line: "Doctor ne Head phir Body check ki",
      decode: "DOCTYPE → html → head → body. Head = dimaag (title/meta, dikhta nahi), Body = jism (sab kuch dikhta hai).",
    },
    exam: {
      q: "HTML kya hai? Iska basic structure code ke saath explain karo.",
      answer: [
        "HTML = HyperText Markup Language; web pages banane ki standard markup language.",
        "Tags se content ko structure milta hai; browser tags padh kar page render karta hai.",
        "Structure: <!DOCTYPE html>, <html>, <head> (title, meta), <body> (visible content).",
        "Element = start tag + content + end tag; Attribute extra information deta hai.",
        "Example code likho (skeleton).",
      ],
      keys: ["markup", "hypertext", "doctype", "head", "body", "tag", "element", "attribute", "browser"],
    },
  },
  {
    id: "h-text",
    unit: 1,
    title: "Headings, Text Formatting & Lists",
    emoji: "📝",
    hook: "h1–h6, p, strong/em aur ul/ol/dl — text ka toolkit.",
    points: [
      "Headings: <h1> (sabse bada, ek page par ek) se <h6> (sabse chhota). Paragraph: <p>. Line break: <br>. Line: <hr>.",
      "<b>/<strong> = bold (strong = IMPORTANT meaning), <i>/<em> = italic (em = emphasis), <u> underline, <mark> highlight.",
      "<sub> = H₂O jaisa neeche, <sup> = x² jaisa upar, <del> strike, <ins> inserted, <small> chhota text.",
      "Entities: &nbsp; (space), &lt; (<), &gt; (>), &amp; (&), &copy; (©).",
      "Unordered list <ul> (bullets), Ordered list <ol> (numbers; type=\"A/a/I/i/1\", start=\"5\"), Description list <dl> (<dt> term, <dd> definition).",
      "Har item <li> mein jata hai. Lists nested (list ke andar list) ho sakti hain.",
    ],
    code: {
      lang: "html",
      src: `<h1>Main Heading</h1>
<p>H<sub>2</sub>O aur x<sup>2</sup> — <strong>important</strong>, <em>stress</em>.</p>
<ul>
  <li>HTML</li>
  <li>CSS
    <ol type="a"><li>Flexbox</li><li>Grid</li></ol>
  </li>
</ul>
<dl><dt>DOM</dt><dd>Document Object Model</dd></dl>`,
    },
    mnemonic: {
      title: "UL / OL / DL",
      line: "UL = Unplanned bullets, OL = Order wale numbers, DL = Dictionary List",
      decode: "ul → bullet •, ol → 1 2 3 (order), dl → dt (word) + dd (meaning) jaise dictionary.",
    },
    exam: {
      q: "HTML mein lists ke types likho with example.",
      answer: [
        "Unordered list <ul> — bullets, items <li> mein.",
        "Ordered list <ol> — numbers/letters (type, start attribute).",
        "Description list <dl> — <dt> term aur <dd> description.",
        "Nested list possible hai; example code likho.",
      ],
      keys: ["ul", "ol", "dl", "li", "dt", "dd", "unordered", "ordered", "type", "nested"],
    },
  },
  {
    id: "h-links-img",
    unit: 1,
    title: "Links (Anchor) & Images",
    emoji: "🔗",
    hook: "<a href> se jodo, <img src alt> se dikhao.",
    points: [
      "Link: <a href=\"url\">text</a>. target=\"_blank\" naye tab mein kholta hai (saath mein rel=\"noopener\").",
      "Absolute URL = poora address (https://google.com). Relative URL = file ka path (pages/about.html).",
      "Internal link (same page): <a href=\"#section\"> aur target par id=\"section\". mailto: aur tel: bhi chalte hain.",
      "Image: <img src=\"pic.jpg\" alt=\"description\" width=\"300\" height=\"200\"> — empty tag hai.",
      "alt = image na aaye to text + screen readers + SEO ke liye zaroori.",
      "<figure> + <figcaption> image ko caption deta hai. Image ko link banane ke liye <a> ke andar <img>.",
    ],
    code: {
      lang: "html",
      src: `<a href="https://rungta.ac.in" target="_blank" rel="noopener">Rungta</a>
<a href="#contact">Jump to contact</a>
<a href="mailto:me@mail.com">Email</a>

<figure>
  <img src="campus.jpg" alt="Rungta campus" width="300">
  <figcaption>Our campus</figcaption>
</figure>`,
    },
    mnemonic: {
      title: "HREF & SRC",
      line: "HREF = Hamesha Redirect (jaao), SRC = Source (laao)",
      decode: "<a href> = kahan JAANA hai. <img src> = kahan se image LAANI hai. alt = Alternate text.",
    },
    exam: {
      q: "Anchor tag aur image tag ko attributes ke saath explain karo.",
      answer: [
        "<a> hyperlink banata hai; href destination deta hai; target=\"_blank\" naya tab.",
        "Absolute vs relative URL; internal link #id.",
        "<img> empty tag; src (path), alt (alternate text), width, height.",
        "Example code.",
      ],
      keys: ["href", "target", "_blank", "src", "alt", "absolute", "relative", "anchor", "width"],
    },
  },
  {
    id: "h-table",
    unit: 2,
    title: "HTML Tables",
    emoji: "📊",
    hook: "table > tr > th/td — rows aur columns ka khel.",
    points: [
      "<table> poori table. <tr> = table row (horizontal). <th> = heading cell (bold + center). <td> = data cell.",
      "Sections: <thead>, <tbody>, <tfoot>. Title ke liye <caption>.",
      "colspan=\"2\" → cell horizontally 2 columns lega. rowspan=\"2\" → vertically 2 rows lega.",
      "Border HTML se: border=\"1\" (old). Modern: CSS se border, border-collapse.",
      "cellpadding / cellspacing old attributes hain — ab CSS padding aur border-spacing use karo.",
    ],
    code: {
      lang: "html",
      src: `<table border="1">
  <caption>Marks</caption>
  <thead><tr><th>Subject</th><th colspan="2">Marks</th></tr></thead>
  <tbody>
    <tr><td>HTML</td><td>40</td><td>50</td></tr>
    <tr><td rowspan="2">CSS</td><td>38</td><td>50</td></tr>
    <tr><td>45</td><td>50</td></tr>
  </tbody>
</table>`,
    },
    mnemonic: {
      title: "TR-TH-TD",
      line: "TR = Train ki patri (row, aadi), TH = Title Heading, TD = Table Data",
      decode: "colspan → column ko Cross (→ aadha), rowspan → row ko neeche (↓) failana.",
    },
    exam: {
      q: "HTML table banane ke tags likho. colspan aur rowspan kya hain?",
      answer: [
        "<table>, <tr>, <th>, <td>, <caption>, <thead>, <tbody>, <tfoot>.",
        "colspan = cell kai columns merge karta hai (horizontal).",
        "rowspan = cell kai rows merge karta hai (vertical).",
        "Example table code.",
      ],
      keys: ["table", "tr", "th", "td", "colspan", "rowspan", "caption", "thead", "tbody", "merge"],
    },
  },
  {
    id: "h-form",
    unit: 2,
    title: "HTML Forms & Input Types",
    emoji: "📮",
    hook: "User se data lene ka tarika: form + input + button.",
    points: [
      "<form action=\"url\" method=\"GET/POST\"> — data kahan aur kaise bhejna hai.",
      "GET = data URL mein dikhta hai (search). POST = data body mein chhupa hota hai (login/password).",
      "<input type=\"text | password | email | number | date | radio | checkbox | file | submit | reset | color | range\">.",
      "<label for=\"id\"> input se link hota hai (label click = input focus). <textarea> multi-line. <select><option> dropdown.",
      "Radio buttons: same name = sirf ek select. Checkbox = multiple select.",
      "Attributes: name, value, placeholder, required, maxlength, min/max, pattern, disabled, readonly, autofocus.",
      "<fieldset> + <legend> form ke groups banate hain. <button type=\"submit\"> bhi submit karta hai.",
    ],
    code: {
      lang: "html",
      src: `<form action="/register" method="POST">
  <label for="n">Name</label>
  <input type="text" id="n" name="name" placeholder="Your name" required>

  <input type="radio" name="g" value="m"> Male
  <input type="radio" name="g" value="f"> Female

  <select name="course">
    <option>BCA</option><option>BBA</option>
  </select>

  <textarea name="msg" rows="3"></textarea>
  <input type="submit" value="Register">
</form>`,
    },
    mnemonic: {
      title: "GET vs POST",
      line: "GET = Gaadi ki number plate (sabko dikhti), POST = Pocket ka paisa (chhupa)",
      decode: "GET → URL mein data (bookmark ho sakta), limited. POST → hidden, secure, large data. Radio = FM radio: ek time par ek hi channel!",
    },
    exam: {
      q: "HTML form ke elements aur GET/POST ka difference likho.",
      answer: [
        "<form> tag: action aur method attributes.",
        "Elements: input (text, password, radio, checkbox...), textarea, select/option, button, label.",
        "GET: data URL mein visible, limited size. POST: data body mein hidden, secure.",
        "Validation attributes: required, pattern, maxlength.",
        "Example form.",
      ],
      keys: ["form", "action", "method", "get", "post", "input", "radio", "checkbox", "textarea", "select", "label", "required"],
    },
  },
  {
    id: "h-semantic",
    unit: 2,
    title: "Semantic Tags & HTML5",
    emoji: "🏛️",
    hook: "Tag ka naam hi uska matlab batata hai.",
    points: [
      "Semantic tag = jisse browser aur developer ko meaning pata chale: <header>, <nav>, <main>, <section>, <article>, <aside>, <footer>, <figure>.",
      "Non-semantic: <div>, <span> — koi meaning nahi.",
      "Faayde: SEO better, accessibility (screen reader), code readable.",
      "HTML5 new: semantic tags, <audio>, <video>, <canvas>, <svg>, form inputs (email, date, range), localStorage, geolocation.",
      "<header> intro/logo, <nav> menu links, <main> mukhya content (ek hi), <aside> sidebar, <footer> end info.",
    ],
    code: {
      lang: "html",
      src: `<header><h1>My Blog</h1></header>
<nav><a href="#">Home</a> <a href="#">About</a></nav>
<main>
  <article><h2>Post</h2><p>...</p></article>
  <aside>Ads / links</aside>
</main>
<footer>© 2025 Rungta</footer>`,
    },
    mnemonic: {
      title: "HNMSAAF",
      line: "Hum Naye Mobile Sasta Aur Accha Final lenge",
      decode: "Header · Nav · Main · Section · Article · Aside · Footer",
    },
    exam: {
      q: "Semantic elements kya hain? Examples aur benefits likho.",
      answer: [
        "Jo tag apne naam se content ka meaning batate hain.",
        "header, nav, main, section, article, aside, footer.",
        "div/span non-semantic hain.",
        "Benefits: SEO, accessibility, readability.",
      ],
      keys: ["semantic", "header", "nav", "main", "section", "article", "aside", "footer", "seo", "accessibility"],
    },
  },
  {
    id: "h-media",
    unit: 2,
    title: "Audio, Video & iFrame",
    emoji: "🎬",
    hook: "Plugin ke bina media: <audio>, <video>, <iframe>.",
    points: [
      "<audio controls> aur <video controls width=\"400\"> — andar <source src type> (fallback text bhi).",
      "Attributes: controls, autoplay (muted ke saath chalta hai), loop, muted, poster (video thumbnail), preload.",
      "<iframe src=\"url\" width height> doosra web page/YouTube/Google Map embed karta hai. title attribute do.",
      "Formats: mp3, wav, ogg (audio); mp4, webm, ogg (video).",
    ],
    code: {
      lang: "html",
      src: `<video controls width="400" poster="thumb.jpg">
  <source src="movie.mp4" type="video/mp4">
  Your browser does not support video.
</video>
<audio controls loop><source src="song.mp3" type="audio/mpeg"></audio>
<iframe src="https://www.youtube.com/embed/ID" width="400" height="250" title="demo"></iframe>`,
    },
    mnemonic: {
      title: "CALM-P",
      line: "Video ko CALM rakho: Controls, Autoplay, Loop, Muted + Poster",
      decode: "Ye 5 attributes audio/video ke sabse important hain.",
    },
    exam: {
      q: "HTML5 mein audio, video aur iframe ka use likho.",
      answer: [
        "<audio> sound, <video> movie — controls, autoplay, loop, muted attributes.",
        "<source> multiple formats deta hai.",
        "<iframe> doosre page ko embed karta hai (src, width, height).",
        "Code example.",
      ],
      keys: ["audio", "video", "controls", "autoplay", "loop", "source", "iframe", "src", "embed", "muted"],
    },
  },
];
