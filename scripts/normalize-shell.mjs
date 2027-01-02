import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
async function pages(dir) {
  const output = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "dist"].includes(item.name)) continue;
    const full = path.join(dir, item.name);
    if (item.isDirectory()) output.push(...await pages(full));
    else if (item.name === "index.html") output.push(full);
  }
  return output;
}

for (const file of await pages(root)) {
  const relative = path.relative(root, file).split(path.sep).join("/");
  const depth = relative === "index.html" ? 0 : relative.split("/").length - 1;
  const base = depth ? "../".repeat(depth) : "./";
  const active = relative.startsWith("about/") ? "about" : relative.startsWith("experience/") || relative.startsWith("resume/") ? "resume" : relative.startsWith("contact/") || relative.startsWith("connect/") ? "connect" : relative.startsWith("projects/") ? "projects" : relative.startsWith("certificates/") ? "certificates" : relative.startsWith("accomplishments/") ? "accomplishments" : "home";
  let html = await readFile(file, "utf8");
  const header = `<header class="site-head"><a class="brand" href="${base}" aria-label="Anubhav Sengupta home">AS<span> / ARCHIVE</span></a><nav class="primary-nav" aria-label="Main navigation"><a ${active === "home" ? 'aria-current="page"' : ""} href="${base}">Home</a><a ${active === "about" ? 'aria-current="page"' : ""} href="${base}about/">About</a><a ${active === "resume" ? 'aria-current="page"' : ""} href="${base}resume/">Resume</a><a ${active === "connect" ? 'aria-current="page"' : ""} href="${base}connect/">Connect</a></nav><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span><span></span><b>Menu</b></button><nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" hidden><a href="${base}">Home</a><a href="${base}about/">About</a><a href="${base}resume/">Resume</a><a href="${base}connect/">Connect</a></nav></header>`;
  const footer = `<footer class="site-foot"><a class="brand" href="${base}">AS<span> / PORTFOLIO</span></a><nav aria-label="Footer navigation"><a href="${base}">Home</a><a href="${base}about/">About</a><a href="${base}resume/">Resume</a><a href="${base}connect/">Connect</a></nav><a class="foot-mail" href="mailto:anubhavsengupta618@gmail.com">EMAIL ANUBHAV ↗</a><small>BHUBANESWAR · INDIA</small></footer>`;
  const headerPattern = /<header class="site-head">[\s\S]*?<\/header>/;
  const footerPattern = /<footer class="site-foot">[\s\S]*?<\/footer>/;
  const headerWithTheme = header.replace('<button class="menu-toggle"', '<button class="theme-toggle" type="button" aria-label="Switch to light mode">Light mode</button><button class="menu-toggle"');
  html = headerPattern.test(html) ? html.replace(headerPattern, headerWithTheme) : html.replace(/<body\b[^>]*>/, (opening) => `${opening}${headerWithTheme}`);
  const themeInit = `<script id="theme-init">try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')==='light'?'light':'dark'}catch{document.documentElement.dataset.theme='dark'}</script>`;
  html = html.replace(/<script id="theme-init">[\s\S]*?<\/script>/g, '').replace('<head>', `<head>${themeInit}`);
  html = footerPattern.test(html) ? html.replace(footerPattern, footer) : html.replace("</body>", `${footer}</body>`);
  html = html.replace(/<body(?![^>]*data-root)([^>]*)>/, `<body data-root="${base}"${"$1"}>`);
  const page = relative === "index.html" ? "home" : relative.startsWith("projects/") ? "projects" : relative.startsWith("experience/") ? "experience" : relative.startsWith("about/") ? "about" : relative.startsWith("resume/") ? "resume" : relative.startsWith("connect/") || relative.startsWith("contact/") ? "connect" : relative.startsWith("certificates/") ? "certificates" : relative.startsWith("accomplishments/") ? "accomplishments" : "home";
  html = html.replace(/<body\b[^>]*>/, (opening) => opening.includes("data-route=") ? opening : opening.replace(">", ` data-route="${page}">`));
  html = html.replace(/<script src="[^" ]*site\.js[^" ]*"(?: defer)?><\/script>/, `<script type="module" src="${base}site.js"></script>`);
  html = html.replace(/<script src="[^" ]*script\.js[^" ]*"><\/script>/g, "");
  if (relative === "index.html" || relative === "connect/index.html" || relative === "contact/index.html") {
    html = html.replace(/<link rel="stylesheet" href="[^"]*volvelle\.css">/g, "").replace(/<script type="module" src="[^"]*contact\/main\.tsx"><\/script>/g, "");
    html = html.replace("</head>", `<link rel="stylesheet" href="${base}src/contact/volvelle.css"></head>`);
    html = html.replace("</body>", `<script type="module" src="${base}src/contact/main.tsx"></script></body>`);
  }
  await writeFile(file, `${html.trimEnd()}\n`, "utf8");
}
