import { defineConfig } from '@tanstack/start/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  tsr: {
    appDirectory: 'app',
    autoCodeSplitting: true,
  },
  vite: {
    plugins: [tsconfigPaths()],
  },
  server: {
    preset: 'cloudflare-pages',
  },
});
