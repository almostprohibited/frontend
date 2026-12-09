import { URL, fileURLToPath } from 'node:url';
import { readdirSync } from 'node:fs';

import type { Plugin } from 'vite';

const MAX_PRELOADED_IMAGES = 5;

function generateImageRetailerPreloads(): Array<string> {
	const retailerImagePath = fileURLToPath(
		new URL('./public/retailers', import.meta.url),
	);

	let imageCount = 0;

	const preloadTags = readdirSync(retailerImagePath)
		.filter((__) => {
			// this should work out since retailers are displayed
			// in alphabetical order
			return imageCount++ < MAX_PRELOADED_IMAGES;
		})
		.map((imageName) => {
			return `<link rel="preload" href="/retailers/${imageName}" as="image" />`;
		});

	return preloadTags;
}

export function preloadAssets(): Plugin {
	return {
		name: 'preload-images',
		transformIndexHtml(html, _) {
			const tags = [...generateImageRetailerPreloads()];

			return html.replace('</head>', `${tags.join('\n')}\n</head>`);
		},
	};
}
