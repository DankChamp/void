import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Project site: https://px-void.github.io/void
export default defineConfig({
  site: 'https://px-void.github.io',
  base: '/void',
  integrations: [tailwind()],
  output: 'static',
});
