import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** GitHub Pages serves the site from /<repository-name>/, so production builds need that prefix. */
const PAGES_BASE = '/SongsBook/';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? PAGES_BASE : '/',
  plugins: [react()],
  server: { host: true }, // reachable from phones on the same Wi-Fi
}));
