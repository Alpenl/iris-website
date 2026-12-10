// Site checks run in CI after `npm run build`:
// 1. Every Chinese page has an English page at the same path, and vice versa.
// 2. Every docs page says which Iris release it was checked against (`iris:` in its
//    frontmatter), no newer than src/versions.json, and the same in both languages.
//    Iris tags pinned in a page (`--branch v…`, `tag = "v…"`, source links to
//    Alpenl/iris/tree/v…) match that version, so commands and code links never point
//    at a release the page wasn't checked against.
// 3. Every internal link in the built site points to an existing page and anchor. The
//    version badges link to their release on the versions page, so this also catches a
//    release with no entry there.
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

const target = JSON.parse(readFileSync('src/versions.json', 'utf8')).iris;
const older = (a, b) => {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i];
  return false;
};
const checkedAgainst = new Map();
for (const file of walk(DOCS).filter((p) => /\.mdx?$/.test(p))) {
  const text = readFileSync(file, 'utf8');
  const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  if (/^template:\s*splash\s*$/m.test(front)) continue;
  const v = front.match(/^iris:\s*['"]?(\d+\.\d+\.\d+)['"]?\s*$/m)?.[1];
  const key = pageKey(file);
  if (!v) errors.push(`${key}: no \`iris:\` version in frontmatter`);
  else if (older(target, v)) errors.push(`${key}: iris ${v} is newer than src/versions.json (${target})`);
  checkedAgainst.set(key, v);
  for (const [, pinned] of text.matchAll(/(?:--branch |tag = "|Alpenl\/iris\/(?:tree|blob)\/)v(\d+\.\d+\.\d+)/g)) {
    if (v && pinned !== v) errors.push(`${key}: pins Iris v${pinned} but is checked against v${v}`);
  }
}
for (const p of zh) {
  const [a, b] = [checkedAgainst.get(p), checkedAgainst.get(`en/${p}`)];
  if (a && b && a !== b) errors.push(`${p}: checked against ${a} in Chinese but ${b} in English`);
}
const stale = [...checkedAgainst].filter(([k, v]) => !k.startsWith('en/') && v && older(v, target));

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
console.log(`ok: ${zh.size} page pairs for Iris v${target}, internal links and anchors resolve`);
if (stale.length) console.log(`not yet checked against v${target}: ${stale.map(([k, v]) => `${k} (v${v})`).join(', ')}`);
