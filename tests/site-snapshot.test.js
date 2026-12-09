const test = require("node:test");
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { runInNewContext } = require("node:vm");
const { existsSync, readFileSync, readdirSync } = require("node:fs");
const { join } = require("node:path");

const origin = "https://replica.test";
const curbe = "https://bajaj.contact.forms.curbe.com.ec";
const youtubeEmbed = "https://www.youtube-nocookie.com/embed/cM_bhYyDAcs";
const pages = readdirSync(".", { recursive: true }).filter(
  (file) => file.endsWith("index.html") && !file.startsWith("."),
);
const read = (file) => readFileSync(file, "utf8");

function* localResourceAttributes(html) {
  for (const [tag, name] of html.matchAll(/<([a-z][\w:-]*)\b(?:[^<>"']|"[^"]*"|'[^']*')*>/gi)) {
    if (name.toLowerCase() === "iframe") continue;
    for (const [, type, value] of tag.matchAll(/\b(src|srcset|poster|href)="([^"]+)"/g)) {
      yield [type, value];
    }
  }
}

test("the local resource scan skips iframe attributes without dropping image references", () => {
  const markup = '<iframe title="Width > 0" src="https://example.test/form"></iframe><img src="photo.webp">';
  assert.deepEqual([...localResourceAttributes(markup)], [["src", "photo.webp"]]);
});

test("includes the live motorcycle catalog and current editorial snapshot", () => {
  assert.match(read("index.html"), /Avanzar con\s*<br[^>]*>\s*seguridad y car(?:á|&aacute;)cter/);
  const models = pages.filter((file) => /^modelos\/[^/]+\/index\.html$/.test(file));
  assert.equal(models.length, 13);
  for (const path of [
    "blog/5-errores-que-ponen-en-riesgo-a-los-motociclistas-y-como-evitarlos",
    "blog/comprar-tu-bajaj-al-contado-o-financiado",
    "blog-categories/modelos-y-tecnologia",
    "seguro-antirrobo",
  ]) assert.ok(existsSync(join(path, "index.html")), path);
  assert.ok(pages.filter((file) => /^blog\/[^/]+\/index\.html$/.test(file)).length >= 22);
});

test("internal links and all referenced media resolve from the checkout", () => {
  let videos = 0;
  for (const file of pages) {
    const html = read(file);
    const base = new URL(file, origin);
    for (const [type, value] of localResourceAttributes(html)) {
      const urls = type === "srcset" ? value.split(/,\s*/).map((part) => part.split(/\s+/)[0]) : [value];
      for (const source of urls) {
        if (source.startsWith("data:") || source.startsWith("#")) continue;
        const url = new URL(source.replaceAll("&amp;", "&"), base);
        if (type === "href" && url.origin !== origin) continue;
        assert.equal(url.origin, origin, `${file}: ${source}`);
        const target = decodeURIComponent(url.pathname).slice(1);
        assert.ok(existsSync(target.endsWith("/") || !target ? join(target, "index.html") : target), `${file}: ${source}`);
        if (type === "src" && target.endsWith(".mp4")) videos += 1;
      }
    }
  }
  assert.ok(videos >= 9);
});

test("localized stylesheets retain valid integrity hashes", () => {
  for (const file of pages) {
    for (const [tag] of read(file).matchAll(/<link\b[^>]*integrity="[^"]+"[^>]*>/g)) {
      const [, href] = tag.match(/href="([^"]+)"/);
      const [, algorithm, expected] = tag.match(/integrity="(sha\d+)-([^"]+)"/);
      const path = decodeURIComponent(new URL(href, new URL(file, origin)).pathname).slice(1);
      assert.equal(createHash(algorithm).update(readFileSync(path)).digest("base64"), expected, path);
    }
  }
});

test("campaign video buttons open the embedded player without leaving the page", () => {
  let count = 0;
  for (const file of pages) {
    const html = read(file);
    for (const [button, config] of html.matchAll(/<a\b[^>]*\bclass="[^"]*play-pause-button[^"]*"[^>]*>([\s\S]*?)<\/a>/g)) {
      const openingTag = button.slice(0, button.indexOf(">"));
      assert.match(openingTag, /\bw-lightbox\b/, file);
      assert.match(openingTag, /href="#"/, file);
      assert.doesNotMatch(openingTag, /target=/, file);
      const json = config.match(/<script\b[^>]*class="w-json"[^>]*>([\s\S]+?)<\/script>/)?.[1];
      const { items: [item] } = JSON.parse(json);
      assert.equal(item.type, "video", file);
      assert.equal(item.width / item.height, 16 / 9, file);
      assert.equal(item.html.match(/<iframe\b[^>]*\bsrc="([^"]+)"/)?.[1], youtubeEmbed, file);
      count += 1;
    }
  }
  assert.equal(count, 15);
});

test("host pages cannot submit forms or embed unrelated providers", () => {
  for (const file of pages) {
    const html = read(file);
    assert.match(html, /form-action 'none'/, file);
    const frames = [...html.matchAll(/<iframe\b[^>]*>/g)];
    const policy = html.match(/frame-src ([^;]+)/)?.[1];
    const providers = frames.length ? [curbe] : [];
    if (html.includes(youtubeEmbed)) providers.push(new URL(youtubeEmbed).origin);
    assert.equal(policy, providers.join(" ") || "'none'", file);
    for (const [tag] of frames) {
      const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
      assert.equal(new URL(src).origin, curbe, file);
      assert.match(tag, /\btitle="[^"]+"/, file);
      assert.doesNotMatch(tag, /\bsrcdoc=/, file);
    }
    assert.doesNotMatch(html, /googletagmanager|js\.hs-scripts|hotjar/i, file);
  }
  assert.match(read("cotizar/index.html"), /<fieldset\b[^>]*\bdisabled\b/);
});

test("directory keeps the current lists, filters and location links", () => {
  const html = read("servicios/index.html");
  assert.equal((html.match(/fs-cmsfilter-element="list"/g) || []).length, 3);
  assert.match(html, /fs-cmsfilter-field="provincia"/);
  assert.match(html, /fs-cmsfilter-field="servicios"/);
  assert.match(html, /assets\/site\/cmsfilter\.js/);
  assert.match(html, /google\.com\/maps/);
});

test("the custom menu buttons respond to Enter and Space without scrolling", () => {
  let handle;
  let clicks = 0;
  let prevented = 0;
  runInNewContext(read("assets/site/snapshot-navigation.js"), {
    document: { addEventListener: (_name, listener) => { handle = listener; } },
  });
  for (const key of ["Enter", " ", "Escape"]) {
    handle({
      key,
      target: { matches: () => true, click: () => { clicks += 1; } },
      preventDefault: () => { prevented += 1; },
    });
  }
  assert.equal(clicks, 2);
  assert.equal(prevented, 2);
  assert.match(read("index.html"), /class="hamburger-menu" role="button" tabindex="0"/);
});

test("Webflow runtime chunks remain available locally", () => {
  for (const file of readdirSync("assets/site")
    .filter((name) => /^webflow\.a(?!chunk).+\.js$/.test(name))) {
    for (const [, hash] of read(`assets/site/${file}`)
      .matchAll(/\d+:"([a-f0-9]{16})"/g)) {
      assert.ok(existsSync(`assets/site/webflow.achunk.${hash}.js`), hash);
    }
  }
});
