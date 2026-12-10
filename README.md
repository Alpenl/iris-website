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

`npm run check` fails if a Chinese page has no English page at the same path (or the other way round), or if an internal link or anchor in the built site is broken.

## Rules

- **Both languages, same PR.** Every page lives at `src/content/docs/<path>` (Chinese) and `src/content/docs/en/<path>` (English). Change both together.
- **Facts come from the iris source, not from older docs.** Check fields, limits and defaults against the Iris commit in `src/iris-pin.ts`, mainly `crates/iris-api`, `crates/iris-plugin-host/src/validation` and `crates/iris/src/theme`. UI labels come from `crates/iris/src/ui/strings`.
- **Internal links include the base path**, for example `/iris-website/en/reference/manifest/#permissions`.

## Which Iris version the docs describe

`src/iris-pin.ts` records the Iris commit the docs were checked against (`commit`) and the release that contains it (`release`). Every page that uses `<VersionNote />` shows that version. If `release` is `null`, the note instead says the page describes an unreleased commit and links to the compatibility table.

The docs describe the latest release, not iris `main`. When an iris PR changes the plugin API, update the pages once a release contains it:

1. Check the changed fields, limits and defaults against the release tag.
2. Update the pages in both languages, including the compatibility table in `plugins/overview` and the SDK `tag` in the Rust quick start.
3. Set `commit`, `release`, `latestRelease` and `checkedOn` in `src/iris-pin.ts`.
4. Build, check, and open a PR.

## Deploy

Pushes to `main` build the site and deploy it to GitHub Pages (`.github/workflows/site.yml`). Pull requests only build and check.

## License

Licensed under either of [Apache License, Version 2.0](LICENSE-APACHE) or [MIT license](LICENSE-MIT) at your option.
