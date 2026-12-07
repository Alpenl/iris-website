// Language preference: 'auto' (follow the browser, default), 'zh' or 'en'.
// Shared by the language select and the inline <head> script built in astro.config.mjs.

const BASE = '/iris-website/';

/** Resolve a preference to a locale: 'zh' or 'en'. */
export function pick(pref) {
	if (pref === 'zh' || pref === 'en') return pref;
	const lang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
	return /^zh\b/i.test(lang) ? 'zh' : 'en';
}

/** The URL of this page in `locale`, or null if already there. */
export function targetFor(locale, loc) {
	const path = loc.pathname;
	if (path.indexOf(BASE) !== 0) return null;
	const rest = path.slice(BASE.length);
	const isEn = rest === 'en' || rest.indexOf('en/') === 0;
	if (isEn === (locale === 'en')) return null;
	const to = locale === 'en' ? BASE + 'en/' + rest : BASE + rest.replace(/^en\/?/, '');
	return to + loc.search + loc.hash;
}

// Runs before the page renders. Crawlers are left on the page they asked for,
// so both languages stay indexable.
export const inlineScript = `(function(){try{
var pick=${pick.toString()};
var targetFor=${targetFor.toString()};
var BASE=${JSON.stringify(BASE)};
if(/bot|crawl|spider|slurp/i.test(navigator.userAgent))return;
var to=targetFor(pick(localStorage.getItem('iris-lang')||'auto'),location);
if(to)location.replace(to);
}catch(e){}})();`;
