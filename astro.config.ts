import { defineConfig } from 'astro/config';

declare const process: { env: Record<string, string | undefined> };

/** Set SITE_URL in the build once the address exists, so the share preview gets absolute links. */
export default defineConfig({
	site: process.env.SITE_URL || 'http://localhost:4321',
	base: process.env.BASE_PATH || '/',
});
