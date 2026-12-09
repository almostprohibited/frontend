import type { Plugin } from 'vite';

const metaTags = [
	// {
	// 	title: 'Almost Prohibited - Browse items from your favourite retailers',
	// },
	{
		name: 'description',
		content: "Canada's aggregator for firearms, parts, and accessories",
	},
	{
		name: 'viewport',
		content: 'width=device-width, initial-scale=1.0',
	},
	{
		charSet: 'UTF-8',
	},
	{
		name: 'theme-color',
		content: '#364fc7',
	},
	{
		property: 'og:title',
		content:
			'Almost Prohibited - Browse items from your favourite retailers',
	},
	{
		property: 'og:url',
		content: 'https://almostprohibited.ca',
	},
	{
		property: 'og:description',
		content: "Canada's aggregator for firearms, parts, and accessories",
	},
	{
		property: 'og:image',
		content: 'https://almostprohibited.ca/favicon.svg',
	},
	{
		property: 'og:type',
		content: 'website',
	},
];

const linkTags = [
	{
		rel: 'shortcut icon',
		href: '/favicon.ico',
	},
	{
		rel: 'icon',
		type: 'image/png',
		href: '/favicon-96x96.png',
		sizes: '96x96',
	},
	{
		rel: 'icon',
		type: 'image/svg+xml',
		href: '/favicon.svg',
	},
	{
		rel: 'apple-touch-icon',
		href: '/apple-touch-icon.png',
		sizes: '180x180',
	},
	{
		rel: 'manifest',
		href: '/site.webmanifest',
	},
	{
		rel: 'preconnect',
		href: 'https://fonts.googleapis.com',
	},
	{
		rel: 'preconnect',
		href: 'https://fonts.gstatic.com',
	},
	{
		rel: 'stylesheet',
		href: 'https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap',
	},
];

function generateTags(
	elementType: string,
	tagAttributes: Array<object>,
): Array<string> {
	return tagAttributes.map((tag) => {
		const attributes = Object.entries(tag).map(
			([key, value]) => `${key}="${value}"`,
		);

		return `<${elementType} ${attributes.join(' ')} />`;
	});
}

export function insertTags(): Plugin {
	return {
		name: 'insert-tags',
		transformIndexHtml(html, _) {
			const tags = [
				'<title>Almost Prohibited - Browse items from your favourite retailers</title>',
				...generateTags('meta', metaTags),
				...generateTags('link', linkTags),
			];

			return html.replace('</head>', `${tags.join('\n')}\n</head>`);
		},
	};
}
