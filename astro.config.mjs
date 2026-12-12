// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { inlineScript as langRedirect } from './src/lang-redirect.js';

const sidebar = [
	{
		label: '开始',
		translations: { en: 'Start here' },
		items: [
			{ label: '安装 Iris', translations: { en: 'Install Iris' }, slug: 'guide/install' },
			{ label: '快速上手', translations: { en: 'Getting started' }, slug: 'guide/getting-started' },
			{ label: '每个版本加了什么', translations: { en: 'What each release added' }, slug: 'guide/whats-new' },
		],
	},
	{
		label: '使用',
		translations: { en: 'Using Iris' },
		items: [
			{ label: '播放视频与音频', translations: { en: 'Play video and audio' }, slug: 'guide/playback' },
			{ label: '字幕与音频', translations: { en: 'Subtitles and audio' }, slug: 'guide/subtitles-audio' },
			{ label: '看照片', translations: { en: 'View photos' }, slug: 'guide/photos' },
			{ label: '侧栏：播放列表与浏览', translations: { en: 'Sidebar: Playlist and Browse' }, slug: 'guide/sidebar' },
			{ label: '外观与预设', translations: { en: 'Appearance and presets' }, slug: 'guide/appearance' },
			{ label: '快捷键与鼠标', translations: { en: 'Shortcuts and mouse' }, slug: 'guide/shortcuts' },
			{ label: '安装与管理插件', translations: { en: 'Install and manage plugins' }, slug: 'guide/plugins' },
			{ label: '常用插件', translations: { en: 'Featured plugins' }, slug: 'guide/featured-plugins' },
			{ label: '数据、隐私与备份', translations: { en: 'Data, privacy and backup' }, slug: 'guide/privacy' },
			{ label: '故障排查', translations: { en: 'Troubleshooting' }, slug: 'guide/troubleshooting' },
		],
	},
	{
		label: '插件开发',
		translations: { en: 'Plugin development' },
		items: [
			{ label: '概览与兼容性', translations: { en: 'Overview and compatibility' }, slug: 'plugins/overview' },
			{ label: '快速开始：主题', translations: { en: 'Quick start: theme' }, slug: 'plugins/theme-quickstart' },
			{ label: '快速开始：Rust 插件', translations: { en: 'Quick start: Rust plugin' }, slug: 'plugins/rust-quickstart' },
			{ label: '侧栏', translations: { en: 'Sidebar' }, slug: 'plugins/sidebar' },
			{ label: '打包与发布', translations: { en: 'Package and publish' }, slug: 'plugins/publish' },
		],
	},
	{
		label: '参考',
		translations: { en: 'Reference' },
		items: [
			{ label: '清单与权限', translations: { en: 'Manifest and permissions' }, slug: 'reference/manifest' },
			{ label: '主题', translations: { en: 'Theme' }, slug: 'reference/theme' },
			{ label: '工作区预设', translations: { en: 'Workspace presets' }, slug: 'reference/presets' },
			{ label: '版本与变更', translations: { en: 'Versions and changes' }, slug: 'reference/versions' },
		],
	},
	{
		label: '社区',
		translations: { en: 'Community' },
		items: [
			{ label: '社区与参与', translations: { en: 'Community and contributing' }, slug: 'community' },
		],
	},
];

export default defineConfig({
	site: 'https://iris-plugins.github.io',
	base: '/iris-website',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'Iris',
			logo: { src: './src/assets/logo.png', alt: 'Iris' },
			favicon: '/favicon.png',
			head: [
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/iris-website/apple-touch-icon.png' } },
				{ tag: 'script', content: langRedirect },
			],
			customCss: [
				'@fontsource/ia-writer-quattro/400.css',
				'@fontsource/ia-writer-quattro/400-italic.css',
				'@fontsource/ia-writer-quattro/700.css',
				'@fontsource/ibm-plex-serif/300-italic.css',
				'@fontsource/ibm-plex-serif/400.css',
				'@fontsource/ibm-plex-serif/400-italic.css',
				'@fontsource/ibm-plex-serif/500.css',
				'@fontsource/ibm-plex-mono/400.css',
				'@fontsource/ibm-plex-mono/500.css',
				'@fontsource/noto-serif-sc/400.css',
				'@fontsource/noto-serif-sc/500.css',
				'./src/styles/theme.css',
			],
			components: {
				Hero: './src/components/Landing.astro',
				SiteTitle: './src/components/SiteTitle.astro',
				LanguageSelect: './src/components/LanguageSelect.astro',
				PageTitle: './src/components/PageTitle.astro',
			},
			expressiveCode: {
				themes: ['vitesse-dark', 'vitesse-light'],
				styleOverrides: {
					borderColor: 'var(--iris-rule)',
					borderRadius: '0.5rem',
					codeBackground: 'var(--iris-panel)',
					codeFontFamily: 'var(--__sl-font-mono)',
					codeFontSize: '0.84rem',
					uiFontFamily: 'var(--__sl-font-mono)',
					uiFontSize: '0.75rem',
					frames: {
						editorTabBarBackground: 'var(--sl-color-gray-7)',
						editorActiveTabBackground: 'var(--iris-panel)',
						editorActiveTabIndicatorTopColor: 'var(--sl-color-accent)',
						editorActiveTabIndicatorBottomColor: 'transparent',
						editorTabBarBorderBottomColor: 'var(--iris-rule)',
						terminalTitlebarBackground: 'var(--sl-color-gray-7)',
						terminalTitlebarBorderBottomColor: 'var(--iris-rule)',
						terminalBackground: 'var(--iris-panel)',
						frameBoxShadowCssValue: 'none',
					},
				},
			},
			description: '基于 mpv 的跨平台照片、视频与音频播放器，支持 Wasm 沙箱插件。',
			defaultLocale: 'root',
			locales: {
				root: { label: '简体中文', lang: 'zh-CN' },
				en: { label: 'English', lang: 'en' },
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Alpenl/iris' }],
			editLink: { baseUrl: 'https://github.com/iris-plugins/iris-website/edit/main/' },
			lastUpdated: true,
			sidebar,
		}),
	],
});
