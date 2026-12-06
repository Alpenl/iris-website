// Site checks run in CI after `npm run build`:
// 1. Every Chinese page has an English page at the same path, and vice versa.
// 2. Every internal link in the built site points to an existing page and anchor.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DOCS = 'src/content/docs';
const DIST = 'dist';
const BASE = '/iris-website/';
const errors = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const pageKey = (path) => relative(DOCS, path).replace(/\.mdx?$/, '');
const pages = walk(DOCS).filter((p) => /\.mdx?$/.test(p)).map(pageKey);
const zh = new Set(pages.filter((p) => !p.startsWith('en/')));
const en = new Set(pages.filter((p) => p.startsWith('en/')).map((p) => p.slice(3)));
for (const p of zh) if (!en.has(p)) errors.push(`missing English page for ${p}`);
for (const p of en) if (!zh.has(p)) errors.push(`missing Chinese page for en/${p}`);

if (!existsSync(DIST)) {
  errors.push('dist/ not found: run `npm run build` first');
} else {
  const htmlFiles = walk(DIST).filter((p) => p.endsWith('.html'));
  const ids = new Map();
  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8');
    ids.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8');
    for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
      if (!href.startsWith(BASE) && !href.startsWith('#')) continue;
      const [rawPath, rawHash] = href.split('#');
      let target = file;
      if (rawPath) {
        const path = decodeURI(rawPath.slice(BASE.length));
        if (/\.[a-z0-9]+$/i.test(path)) {
          if (!existsSync(join(DIST, path))) errors.push(`${relative(DIST, file)}: broken link ${href}`);
          continue;
        }
        target = join(DIST, path, 'index.html');
        if (!ids.has(target)) {
          errors.push(`${relative(DIST, file)}: broken link ${href}`);
          continue;
        }
      }
      if (rawHash && !ids.get(target).has(decodeURIComponent(rawHash))) {
        errors.push(`${relative(DIST, file)}: missing anchor ${href}`);
      }
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`ok: ${zh.size} page pairs, internal links and anchors resolve`);
