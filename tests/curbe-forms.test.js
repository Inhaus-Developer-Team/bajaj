const assert = require("node:assert/strict");
const { readFileSync, readdirSync } = require("node:fs");
const { runInNewContext } = require("node:vm");
const test = require("node:test");

const curbe = "https://bajaj.contact.forms.curbe.com.ec";
const quotes = {
  "pulsar-n125": ["PULSAR-N-125", "10006968", "2027"],
  "pulsar-ns-200-fi": ["PULSAR-200-NS-FI", "10001947", "2026"],
  "dominar-400": ["DOMINAR-400-2.0", "10001527", "2026"],
  "dominar-250": ["DOMINAR-250", "7860003187", "2026"],
  "pulsar-n250": ["PULSAR-N250", "16", "2026"],
  "pulsar-ns-200": ["PULSAR-200-NS", "12", "2027"],
  "pulsar-ns-160": ["PULSAR-NS-160", "10001528", "2027"],
  "pulsar-180-fi": ["PULSAR-180-FI", "10006013", "2026"],
  "pulsar-ls-125": ["PULSAR-LS-125", "10005688", "2026"],
  "discover-125-st": ["DISCOVER-125-ST", "7", "2026"],
  "ct-100-es": ["CT-100-ES", "10002789", "2026"],
  "platina-100": ["PLATINA-100-ES", "6060001254", "2026"],
  "pulsar-ns400z": ["PULSAR-NS400Z", "10006368", "2027"],
  "ct-125-pro": ["CT-125", "10002170", "2026"]
};
const html = (route) => readFileSync(route + "index.html", "utf8");
const frames = (page) => [...page.matchAll(/<iframe\s[^>]*\bsrc="([^"]+)"[^>]*>/g)].map((match) => match[1]);

test("Curbe provides the newsletter on every content page and the insurance form", () => {
  for (const file of readdirSync(".", { recursive: true }).filter(
    (path) => path.endsWith("index.html") && !path.startsWith("."),
  )) {
    const page = readFileSync(file, "utf8");
    if (/http-equiv="refresh"/.test(page)) continue;
    const urls = frames(page);
    assert.equal(urls.filter((src) => src === curbe + "/news-letter").length, 1, file);
    assert.ok(urls.every((src) => new URL(src).origin === curbe), file);
    assert.doesNotMatch(page, /snapshot-(external|newsletter)/, file);
  }
  assert.ok(frames(html("seguro-antirrobo/")).includes(curbe + "/"));
});

test("all documented direct quote URLs and current model pages use matching Curbe IDs", () => {
  for (const [slug, [product, id, year]] of Object.entries(quotes)) {
    const spec = `${curbe}/techical-specifications/${product}/${id}/${year}`;
    assert.ok(frames(html(`cotizar/${slug}/`)).includes(spec), slug);
    const modelSlug = { "pulsar-n125": "pulsar-n-125", "pulsar-ns-200": "pulsar-ns-200-2" }[slug] || slug;
    const model = slug === "pulsar-ls-125" ? html(`cotizar/${slug}/`) : html(`modelos/${modelSlug}/`);
    assert.ok(frames(model).includes(spec), slug);
    assert.ok(frames(model).includes(`${curbe}/quote-model/${product}/${id}`), slug);
  }
  const navLinks = [...html("").matchAll(
    /<a\b[^>]*class="[^"]*\b(?:navlink|navigation|menu-link)\b[^"]*"[^>]*href="([^"]+)"/g,
  )];
  assert.ok(navLinks.some(([, href]) => href === "cotizar/"));
  for (const [, href] of navLinks) assert.doesNotMatch(href, /cotizar\/[a-z0-9-]+\//);
  assert.doesNotMatch(html("modelos/"), /href="[^"]*pulsar-ls-125/);
});

test("only messages from the corresponding Curbe frame can change its height", () => {
  const newsletter = { src: curbe + "/news-letter", contentWindow: {}, style: {} };
  const quote = { src: curbe + "/quote-model/MODEL/1", contentWindow: {}, style: {} };
  let listener;
  runInNewContext(readFileSync("assets/site/curbe-forms.js", "utf8"), {
    window: { addEventListener: (type, fn) => { if (type === "message") listener = fn; } },
    document: { querySelectorAll: () => [newsletter, quote] },
  });
  const resize = (source, origin, data) => listener({ source, origin, data });
  resize(quote.contentWindow, "https://untrusted.test", { type: "resize", value: 500 });
  resize({}, curbe, { type: "resize", value: 500 });
  for (const value of [null, {}, true, "invalid", 0, -200, 5000.1, Infinity]) {
    resize(quote.contentWindow, curbe, { type: "resize", value });
  }
  assert.equal(quote.style.height, undefined);
  resize(quote.contentWindow, curbe, { type: "resize", value: "735" });
  resize(newsletter.contentWindow, curbe, { frameHeight: 260 });
  assert.equal(quote.style.height, "735px");
  assert.equal(newsletter.style.height, "195px");
});
