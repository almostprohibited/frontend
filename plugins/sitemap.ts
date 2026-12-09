import { loadEnv, type Plugin } from 'vite';

const DOMAIN_REPLACE = '{{domain}}';
const LASTMOD_REPLACE = '{{lastmod}}';

const sitemap = `
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>https://${DOMAIN_REPLACE}/</loc>
        <lastmod>${LASTMOD_REPLACE}</lastmod>
    </url>
    <url>
        <loc>https://${DOMAIN_REPLACE}/contact</loc>
        <lastmod>${LASTMOD_REPLACE}</lastmod>
    </url>
    <url>
        <loc>https://${DOMAIN_REPLACE}/privacy</loc>
        <lastmod>${LASTMOD_REPLACE}</lastmod>
    </url>
</urlset>
`;

let env: Record<string, string>;

export function outputSitemap(): Plugin {
	return {
		name: 'generate-sitemap',
		configResolved(config) {
			env = loadEnv(config.mode, config.root, 'VITE_');
		},
		generateBundle() {
			const domain =
				env.VITE_STAGE === 'release'
					? 'almostprohibited.ca'
					: 'beta.almostprohibited.ca';

			const timestamp = new Date().toISOString();

			this.emitFile({
				type: 'asset',
				fileName: 'sitemap.xml',
				source: sitemap
					.trim()
					.replaceAll(LASTMOD_REPLACE, timestamp)
					.replaceAll(DOMAIN_REPLACE, domain),
			});
		},
	};
}
