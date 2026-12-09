import { URL, fileURLToPath } from 'node:url';

import { defineConfig } from 'vite';
import viteReact from '@vitejs/plugin-react';
import preload from 'vite-plugin-preload';
import { insertTags } from './plugins/tag.ts';
import { outputSitemap } from './plugins/sitemap.ts';
import { outputRobots } from './plugins/robots.ts';

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		viteReact(),
		preload(),
		insertTags(),
		outputSitemap(),
		outputRobots(),
	],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
		},
	},
});
