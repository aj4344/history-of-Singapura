import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths so the build works on any static host.
  base: './',
  server: { port: 5173 },
  build: {
    rolldownOptions: { input: ['index.html', 'case-study.html'] },
  },
});
