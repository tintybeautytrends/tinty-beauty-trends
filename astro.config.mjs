import { defineConfig } from 'astro/config';

// Static-first blog: no server adapter is needed for this site.
export default defineConfig({
  site: 'https://tintybeautytrends.example',
  output: 'static'
});
