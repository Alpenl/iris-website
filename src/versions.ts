// The Iris release these docs describe. `src/versions.json` is the single source:
// the header badge, the note under each page title, <Since> and the versions page
// read it here, and `scripts/check.mjs` and the release-watch workflow read the JSON.
import docs from './versions.json';

export const DOCS = docs;

/** `"0.0.26"` → `[0, 0, 26]`. */
export const parseVersion = (v: string) => v.split('.').map(Number);

/** Negative when `a` is older than `b`. */
export function compareVersions(a: string, b: string) {
	const [x, y] = [parseVersion(a), parseVersion(b)];
	for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
	return 0;
}

/** URL of the versions page, or of one version's entry on it. */
export function versionsUrl(locale: string | undefined, version?: string) {
	const page = `${import.meta.env.BASE_URL}${locale === 'en' ? 'en/' : ''}reference/versions/`;
	return version ? `${page}#v${version.replaceAll('.', '')}` : page;
}
