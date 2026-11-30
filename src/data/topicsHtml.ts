import type { Topic } from "./types";

export const htmlTopics: Topic[] = [
  {
    id: "h-intro",
    unit: 1,
    title: "HTML Intro & Basic Structure",
    emoji: "🧱",
    hook: "HTML is the skeleton of a web page — structure before styling.",
    points: [
      "HTML stands for HyperText Markup Language. It is a markup language, not a programming language: it describes structure, it does not compute.",
      "HyperText refers to links that connect one page to another; markup means wrapping content in tags so the browser knows what each part is.",
      "Created by Tim Berners-Lee in 1991. The current version is HTML5.",
      "An element is an opening tag, its content and a closing tag. An attribute adds information inside the opening tag (name=\"value\").",
      "Void elements have no closing tag: <br>, <hr>, <img>, <input>, <meta>, <link>.",
      "Basic structure: <!DOCTYPE html> → <html> → <head> (title, meta, link) → <body> (everything visible on screen).",
      "Block elements (div, p, h1) take the full width; inline elements (span, a, b) take only the space of their content.",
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
    <p>This is my first page.</p>
  </body>
</html>`,
    },
    mnemonic: {
      title: "D-H-H-B",
      line: "Doctype, Head, then Body — the order never changes",
      decode: "DOCTYPE → html → head → body. Head holds the title and meta information and is never displayed; body holds everything the user sees.",
    },
    exam: {
      q: "What is HTML? Explain its basic structure with code.",
      answer: [
        "HTML is HyperText Markup Language, the standard markup language for building web pages.",
        "Tags give structure to the content; the browser reads the tags and renders the page.",
        "Structure: <!DOCTYPE html>, <html>, <head> (title, meta), <body> (visible content).",
        "An element is a start tag, content and an end tag; attributes carry extra information.",
        "Close with a short code snippet of the skeleton page.",
      ],
      keys: ["markup", "hypertext", "doctype", "head", "body", "tag", "element", "attribute", "browser"],
    },
  },
  {
    id: "h-text",
    unit: 1,
    title: "Headings, Text Formatting & Lists",
    emoji: "📝",
    hook: "h1–h6, p, strong/em and ul/ol/dl — the text toolkit.",
    points: [
      "Headings run from <h1> (largest, one per page) to <h6> (smallest). Paragraph: <p>. Line break: <br>. Horizontal rule: <hr>.",
      "<b> and <strong> make text bold, but <strong> also marks it as important. <i> and <em> italicise, and <em> marks emphasis. <u> underlines, <mark> highlights.",
      "<sub> lowers text (H₂O), <sup> raises it (x²), <del> strikes it out, <ins> marks inserted text, <small> reduces the size.",
      "Entities: &nbsp; for a space, &lt; for <, &gt; for >, &amp; for &, &copy; for ©.",
      "Lists: <ul> for bullets, <ol> for numbers (type=\"A/a/I/i/1\", start=\"5\"), <dl> for a description list of <dt> terms and <dd> definitions.",
      "Every list item sits inside <li>, and lists can be nested inside one another.",
    ],
    code: {
      lang: "html",
      src: `<h1>Main Heading</h1>
<p>H<sub>2</sub>O and x<sup>2</sup> — <strong>important</strong>, <em>stress</em>.</p>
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
      line: "UL = plain bullets, OL = ordered numbers, DL = dictionary list",
      decode: "ul → • bullets, ol → 1 2 3 in order, dl → dt (the word) plus dd (its meaning), exactly like a dictionary.",
    },
    exam: {
      q: "Write the types of lists in HTML with an example.",
      answer: [
        "Unordered list <ul> — bullet points, each item inside <li>.",
        "Ordered list <ol> — numbers or letters, controlled by the type and start attributes.",
        "Description list <dl> — <dt> for the term and <dd> for its description.",
        "Lists can be nested, and a short example should be written for full marks.",
      ],
      keys: ["ul", "ol", "dl", "li", "dt", "dd", "unordered", "ordered", "type", "nested"],
    },
  },
  {
    id: "h-links-img",
    unit: 1,
    title: "Links (Anchor) & Images",
    emoji: "🔗",
    hook: "Connect with <a href>, display with <img src alt>.",
    points: [
      "Link: <a href=\"url\">text</a>. target=\"_blank\" opens a new tab and should be paired with rel=\"noopener\".",
      "An absolute URL is the full address (https://google.com); a relative URL is a path inside the project (pages/about.html).",
      "Internal link on the same page: <a href=\"#section\"> with id=\"section\" on the target. mailto: and tel: also work in href.",
      "Image: <img src=\"pic.jpg\" alt=\"description\" width=\"300\" height=\"200\"> — a void element.",
      "alt is required: it shows when the image fails, and it is read by screen readers and search engines.",
      "<figure> with <figcaption> adds a caption. To make an image clickable, place the <img> inside an <a>.",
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
      line: "href sends the visitor away, src pulls the file in",
      decode: "<a href> is where you go; <img src> is where the image comes from. alt is the alternate text shown when the image cannot load.",
    },
    exam: {
      q: "Explain the anchor tag and the image tag with their attributes.",
      answer: [
        "<a> creates a hyperlink; href gives the destination and target=\"_blank\" opens a new tab.",
        "Absolute against relative URLs, plus internal links using #id.",
        "<img> is an empty tag; src is the path, alt the alternate text, with width and height for size.",
        "Finish with a short example.",
      ],
      keys: ["href", "target", "_blank", "src", "alt", "absolute", "relative", "anchor", "width"],
    },
  },
  {
    id: "h-table",
    unit: 2,
    title: "HTML Tables",
    emoji: "📊",
    hook: "table > tr > th/td — rows, columns and merges.",
    points: [
      "<table> is the whole grid, <tr> a table row, <th> a heading cell (bold and centred) and <td> a data cell.",
      "Group rows with <thead>, <tbody> and <tfoot>; add a title with <caption>.",
      "colspan=\"2\" makes a cell span two columns horizontally; rowspan=\"2\" makes it span two rows vertically.",
      "The border=\"1\" attribute is obsolete; draw borders in CSS with border-collapse on the table.",
      "cellpadding and cellspacing are deprecated too — use CSS padding and border-spacing instead.",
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
      line: "TR is the rail the cells sit on, TH is the title, TD is the data",
      decode: "colspan spreads a cell across columns (→); rowspan stretches it down the rows (↓).",
    },
    exam: {
      q: "Write the tags used to create an HTML table. What are colspan and rowspan?",
      answer: [
        "<table>, <tr>, <th>, <td>, <caption>, <thead>, <tbody> and <tfoot>.",
        "colspan merges a cell across several columns horizontally.",
        "rowspan merges a cell across several rows vertically.",
        "Include a short table example showing both attributes.",
      ],
      keys: ["table", "tr", "th", "td", "colspan", "rowspan", "caption", "thead", "tbody", "merge"],
    },
  },
  {
    id: "h-form",
    unit: 2,
    title: "HTML Forms & Input Types",
    emoji: "📮",
    hook: "form + input + button — how the page collects data.",
    points: [
      "<form action=\"url\" method=\"GET/POST\"> decides where and how the data is sent.",
      "GET puts the data in the URL (searches); POST sends it in the request body (logins, passwords).",
      "<input type=\"text | password | email | number | date | radio | checkbox | file | submit | reset | color | range\">.",
      "<label for=\"id\"> is linked to its input, so tapping the label focuses the field. <textarea> is multi-line; <select> with <option> is a dropdown.",
      "Radio buttons share one name so only one can be chosen; checkboxes allow several.",
      "Attributes: name, value, placeholder, required, maxlength, min, max, pattern, disabled, readonly, autofocus.",
      "<fieldset> and <legend> group related fields; <button type=\"submit\"> submits as well.",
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
      line: "GET is the number plate — public; POST is the wallet — private",
      decode: "GET appends data to the URL, so it is visible and bookmarkable but size-limited. POST hides it in the body and can carry large or sensitive data. Radio works like a radio: one station at a time.",
    },
    exam: {
      q: "List the elements of an HTML form and the difference between GET and POST.",
      answer: [
        "The <form> tag carries the action and method attributes.",
        "Elements: input (text, password, radio, checkbox and others), textarea, select with option, button, label.",
        "GET shows the data in the URL and is size-limited; POST hides it in the body and is safer for credentials.",
        "Validation attributes: required, pattern, maxlength.",
        "End with a short example form.",
      ],
      keys: ["form", "action", "method", "get", "post", "input", "radio", "checkbox", "textarea", "select", "label", "required"],
    },
  },
  {
    id: "h-semantic",
    unit: 2,
    title: "Semantic Tags & HTML5",
    emoji: "🏛️",
    hook: "A tag whose name already explains what it holds.",
    points: [
      "Semantic tags describe their content to both the browser and the developer: <header>, <nav>, <main>, <section>, <article>, <aside>, <footer>, <figure>.",
      "<div> and <span> are non-semantic: they carry no meaning at all.",
      "The benefits are better SEO, better accessibility for screen readers, and code that another person can read.",
      "HTML5 added semantic tags, <audio>, <video>, <canvas>, <svg>, new input types (email, date, range), localStorage and geolocation.",
      "<header> holds the intro and logo, <nav> the menu, <main> the primary content (only once per page), <aside> the sidebar, <footer> the closing information.",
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
      line: "Header, Nav, Main, Section, Article, Aside, Footer",
      decode: "Read it as one sentence top to bottom: the page starts with header and nav, carries main, section and article, supports them with aside, and closes with footer.",
    },
    exam: {
      q: "What are semantic elements? Give examples and their benefits.",
      answer: [
        "Tags whose names describe the meaning of the content they contain.",
        "header, nav, main, section, article, aside and footer.",
        "div and span are non-semantic, used only as styling containers.",
        "Benefits: better SEO, better accessibility, more readable code.",
      ],
      keys: ["semantic", "header", "nav", "main", "section", "article", "aside", "footer", "seo", "accessibility"],
    },
  },
  {
    id: "h-media",
    unit: 2,
    title: "Audio, Video & iFrame",
    emoji: "🎬",
    hook: "Media without plugins: <audio>, <video>, <iframe>.",
    points: [
      "<audio controls> and <video controls width=\"400\"> take one or more <source src type> children plus fallback text.",
      "Attributes: controls, autoplay (only runs when muted), loop, muted, poster (the thumbnail for video) and preload.",
      "<iframe src=\"url\" width height> embeds another page, such as YouTube or Google Maps, and should always carry a title.",
      "Common formats: mp3, wav and ogg for audio; mp4, webm and ogg for video.",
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
      line: "Keep the video CALM: Controls, Autoplay, Loop, Muted, plus Poster",
      decode: "These five attributes cover almost every audio and video question in the paper.",
    },
    exam: {
      q: "Explain the use of audio, video and iframe in HTML5.",
      answer: [
        "<audio> plays sound and <video> plays film; both take controls, autoplay, loop and muted.",
        "<source> supplies the same media in several formats so the browser can pick one.",
        "<iframe> embeds another page through src, width and height.",
        "Include a short code example.",
      ],
      keys: ["audio", "video", "controls", "autoplay", "loop", "source", "iframe", "src", "embed", "muted"],
    },
  },
];
