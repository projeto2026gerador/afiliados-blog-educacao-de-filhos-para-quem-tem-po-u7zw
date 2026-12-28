import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://afiliados-blog-educacao-de-filhos-para-quem-tem-po-u7zw.pages.dev',
	integrations: [sitemap()],
});