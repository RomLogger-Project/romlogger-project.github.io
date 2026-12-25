import { existsSync, readdirSync, readFileSync } from 'node:fs';

// 日本語と英語のページが対になっていて、言語とサイト内リンクが正しいことを確かめる。
const docs = new URL('../src/content/docs/', import.meta.url);
const dist = new URL('../dist/', import.meta.url);
const names = (dir) =>
  readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.mdx') && !f.startsWith('en/')).sort();
const ja = names(docs);
const en = names(new URL('en/', docs));
if (ja.join() !== en.join()) throw new Error(`Page mismatch: ja=${ja} en=${en}`);

for (const [prefix, lang] of [['', 'ja'], ['en/', 'en']]) {
  for (const file of ja) {
    const slug = file.replace(/(index)?\.mdx$/, (_, index) => (index ? '' : '/'));
    const html = readFileSync(new URL(`${prefix}${slug}index.html`, dist), 'utf8');
    if (!html.includes(`lang="${lang}"`)) throw new Error(`Wrong language: ${prefix}${slug}`);
    for (const [, path] of html.matchAll(/href="\/([^"#?]*)/g)) {
      const target = path === '' || path.endsWith('/') ? `${path}index.html` : path;
      if (!existsSync(new URL(target, dist))) throw new Error(`Broken link /${path} in ${prefix}${slug}`);
    }
  }
}
console.log(`${ja.length * 2} pages checked.`);
