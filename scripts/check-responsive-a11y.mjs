import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const directory = join(root, "out");
const read = (file) => readFileSync(file, "utf8");
const json = (file) => JSON.parse(read(join(root, "content", file)));
const home = json("home.json");
const caseFiles = readdirSync(join(root, "content", "cases"))
  .filter((name) => name.endsWith(".json"))
  .map((name) => json("cases/" + name));
const cases = caseFiles.filter((item) => item.published !== false);
const paths = [
  "/",
  "/cases",
  "/pricing",
  "/materials",
  "/formats/project-implementation",
  "/formats/regular-support",
  "/apps/ai/finance-ai",
  "/apps/ai/finance-ai/privacy",
  ...cases.map((item) => "/cases/" + item.slug),
];
const errors = [];
const has = (ok, label) => {
  if (!ok) errors.push(label);
};
const urls = new Map();
const fileFor = (path) => join(directory, path === "/" ? "index.html" : path.slice(1) + ".html");

for (const route of paths) {
  const filename = fileFor(route);
  if (!existsSync(filename)) {
    errors.push("Missing " + route);
    continue;
  }
  const html = read(filename).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  urls.set(route, html);
  for (const needle of [
    '<html lang="ru"',
    'name="viewport"',
    '<main id="main-content"',
    'href="#main-content"',
    'id="toggle"',
    'aria-controls="navigation"',
    'id="navigation"',
    'aria-label="' + home.site.navigationLabel + '"',
    'rel="canonical"',
    'property="og:url"',
  ]) {
    has(html.includes(needle), route + ": missing " + needle);
  }
  has((html.match(/<h1\b/g) || []).length === 1, route + ": expected one h1");
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  has(canonical && new URL(canonical).href === new URL(route, "https://andrew-cfo.ru").href, route + ": wrong canonical URL");
  if (process.env.VERCEL_ENV === "preview")
    has(/name="robots" content="noindex, nofollow"/.test(html), route + ": missing preview noindex");
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    const src = match[0].match(/src="([^"]+)"/)?.[1];
    has(match[0].includes('alt="'), route + ": missing alt");
    has(src?.startsWith("/") && existsSync(join(directory, src)), route + ": missing image " + src);
  }
}
for (const [route, html] of urls) {
  for (const [, href] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const target = new URL(href, "https://andrew-cfo.ru" + route);
    const destination = urls.get(target.pathname);
    has(!!destination, route + ": no page for " + href);
    if (target.hash)
      has(destination?.includes('id="' + target.hash.slice(1) + '"'), route + ": broken " + href);
  }
}
const front = urls.get("/") || "";
let previous = -1;
for (const section of ["hero", "calculator", "cases", "aqliro", "cta"]) {
  if (section === "cases" && !cases.length) continue;
  const index = front.indexOf('data-r3="' + section + '"');
  has(index > previous, "Home section missing or out of order: " + section);
  previous = index;
}
for (const needle of [
  'id="andrey-cut"',
  'type="range"',
  'id="fall"',
  'data-r3="result"',
  'id="aqliro-puzzle"',
  'data-puzzle-scene',
  'data-puzzle-replay',
  'id="mode0"',
  'id="panel0"',
]) {
  has(front.includes(needle), "Home: missing " + needle);
}
for (const part of ["core", "deals", "operations", "receivables", "client", "bi"]) {
  has(front.includes('data-piece="' + part + '"'), "Missing Aqliro piece: " + part);
}
for (const item of caseFiles) {
  const path = "/cases/" + item.slug;
  has(existsSync(fileFor(path)) === (item.published !== false), "Case visibility mismatch: " + path);
  if (item.published !== false) has(front.includes('href="' + path + '"'), "Missing home case: " + path);
}
const chunks = join(directory, "_next", "static", "chunks");
const css = readdirSync(chunks, { recursive: true })
  .filter((x) => x.endsWith(".css"))
  .map((file) => read(join(chunks, file)))
  .join("");
for (const needle of [
  ":focus-visible",
  ".top.expanded nav",
  "prefers-reduced-motion",
  "clip-path:url(#andrey-cut)",
  "max-width:760px",
  "max-width:360px",
]) {
  has(css.includes(needle), "Missing CSS for " + needle);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  "Checked " +
    urls.size +
    " routes: responsive navigation, landmarks, SEO, links, image files, case visibility and motion styles.",
);
