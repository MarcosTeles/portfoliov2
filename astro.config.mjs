import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  site: 'https://marcosteles.digital',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
