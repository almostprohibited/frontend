import { loadEnv, type Plugin } from 'vite';

const DOMAIN_REPLACE = '{{domain}}';

const robots = `
User-Agent: *
Disallow: /retailers/*
Crawl-delay: 10

Sitemap: https://${DOMAIN_REPLACE}/sitemap.xml
`;

let env: Record<string, string>;

export function outputRobots(): Plugin {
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

			this.emitFile({
				type: 'asset',
				fileName: 'robots.txt',
				source: robots.trim().replaceAll(DOMAIN_REPLACE, domain),
			});
		},
	};
}
