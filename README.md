# iris-website

Source for the [Iris](https://github.com/Alpenl/iris) website and plugin documentation, published at <https://iris-plugins.github.io/iris-website/>.

This repository is the source of truth for plugin author docs. The iris repository keeps `docs/PLUGIN_V2_ARCHITECTURE.md` as the internal protocol contract.

Built with [Astro Starlight](https://starlight.astro.build). Chinese is the default language at `/`, English is under `/en/`.

## Develop

```bash
nvm use        # Node version from .nvmrc
npm ci
npm run dev    # http://localhost:4321/iris-website/
```

Before opening a PR:

```bash
npm run build
npm run check
```

`npm run check` fails if a Chinese page has no English page at the same path (or the other way round), if an internal link or anchor in the built site is broken, or if a page's Iris version is missing or inconsistent (see below).

## Rules

- **Both languages, same PR.** Every page lives at `src/content/docs/<path>` (Chinese) and `src/content/docs/en/<path>` (English). Change both together.
- **Facts come from the iris source, not from older docs.** Check fields, limits and defaults against the Iris release in `src/versions.json` (its tag), mainly `crates/iris-api`, `crates/iris-plugin-host/src/validation` and `crates/iris/src/theme`. UI labels come from `crates/iris/src/ui/strings`.
- **Internal links include the base path**, for example `/iris-website/en/reference/manifest/#permissions`.

## Which Iris version the docs describe

The docs describe one Iris release, never iris `main`. `src/versions.json` is the single source for it: `iris` (the release), `commit` (its tag commit), `checked` (the date), `protocol` and `abi`. The site shows it in three places:

- the header badge next to the site title;
- under each page title, from the page's own `iris:` frontmatter: the release that page was last checked against. When it is older than `src/versions.json`, the note turns orange and says the page hasn't been checked against the newer release;
- `<Since v="0.0.26" />` badges next to fields and features, linking to that release on the versions page (`reference/versions`).

`npm run check` fails if:

- a docs page has no `iris:` frontmatter, its version is newer than `src/versions.json`, or the Chinese and English pages differ;
- a page pins an Iris tag (`git clone --branch v…`, `tag = "v…"` or a link to `Alpenl/iris/tree/v…`) other than its own `iris:` version;
- a version badge links to a release with no entry on the versions page (the internal link check catches it).

`.github/workflows/iris-release.yml` checks every day for an Iris release newer than `src/versions.json` and opens an issue when there is one.

### Moving the docs to a new Iris release

1. Tag the current docs before changing them: `git tag iris-v<old version>` on `main`, and add the tag to the snapshot table on the versions page.
2. Read the release's changelog and `git diff v<old>..v<new>` of `crates/iris-api`, `crates/iris-plugin-sdk`, `crates/iris-plugin-host/src/validation`, `crates/iris/src/theme` and `docs/PLUGINS.md`.
3. Add the release to the versions page in both languages (`## v<version>`, with what changed for plugins), and update the compatibility table in `plugins/overview`.
4. For each page, check it against the new release, update it, and set its `iris:` to the new version, including pinned tags and source links. A page you haven't checked keeps its old `iris:` and shows as not yet checked.
5. Set `iris`, `commit` and `checked` in `src/versions.json`, then build, check, and open a PR.

## Deploy

Pushes to `main` build the site and deploy it to GitHub Pages (`.github/workflows/site.yml`). Pull requests only build and check.

## License

Licensed under either of [Apache License, Version 2.0](LICENSE-APACHE) or [MIT license](LICENSE-MIT) at your option.
