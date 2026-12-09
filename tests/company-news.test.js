const assert = require("node:assert/strict");
const { existsSync, readFileSync } = require("node:fs");
const test = require("node:test");

test("the first news card on Empresa opens the new maintenance article locally", () => {
  const slug = "como-prolongar-la-vida-util-de-tu-bajaj";
  const company = readFileSync("empresa/index.html", "utf8");
  const [card] = company.match(
    /<a\b[^>]*class="blog---block[^"]*"[^>]*href="\.\.\/blog\/[^"]+"[^>]*>[\s\S]*?<\/a>/,
  );
  assert.ok(card.includes(`href="../blog/${slug}/"`));
  const cover = card.match(/<img\b[^>]*src="\.\.\/([^"]+)"/)?.[1];
  assert.ok(cover && existsSync(decodeURIComponent(cover)), "Missing local cover");

  const article = readFileSync(`blog/${slug}/index.html`, "utf8");
  assert.match(article, /<h1[^>]*>C(?:ó|&oacute;)mo prolongar la vida (?:ú|&uacute;)til de tu Bajaj<\/h1>/);
  assert.match(article, /Preguntas frecuentes/);
});
