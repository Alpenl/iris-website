// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const sidebar = [
	{
		label: '使用',
		translations: { en: 'Using Iris' },
		items: [
			{ label: '安装 Iris', translations: { en: 'Install Iris' }, slug: 'guide/install' },
			{ label: '安装与管理插件', translations: { en: 'Install and manage plugins' }, slug: 'guide/plugins' },
		],
	},
	{
		label: '插件开发',
		translations: { en: 'Plugin development' },
		items: [
			{ label: '概览与兼容性', translations: { en: 'Overview and compatibility' }, slug: 'plugins/overview' },
			{ label: '快速开始：主题', translations: { en: 'Quick start: theme' }, slug: 'plugins/theme-quickstart' },
			{ label: '快速开始：Rust 插件', translations: { en: 'Quick start: Rust plugin' }, slug: 'plugins/rust-quickstart' },
			{ label: '打包与发布', translations: { en: 'Package and publish' }, slug: 'plugins/publish' },
		],
	},
	{
		label: '参考',
		translations: { en: 'Reference' },
		items: [
			{ label: '清单与权限', translations: { en: 'Manifest and permissions' }, slug: 'reference/manifest' },
			{ label: '主题', translations: { en: 'Theme' }, slug: 'reference/theme' },
		],
	},
];

export default defineConfig({
	site: 'https://alpenl.github.io',
	base: '/iris-website',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'Iris',
			description: '基于 mpv 的跨平台照片、视频与音频播放器，支持 Wasm 沙箱插件。',
			defaultLocale: 'root',
			locales: {
				root: { label: '简体中文', lang: 'zh-CN' },
				en: { label: 'English', lang: 'en' },
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Alpenl/iris' }],
			editLink: { baseUrl: 'https://github.com/Alpenl/iris-website/edit/main/' },
			lastUpdated: true,
			sidebar,
		}),
	],
});
