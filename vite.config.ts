import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig(({ mode }) => {
  const isSingle = mode === 'single';
  return {
    base: './',
    plugins: [react(), ...(isSingle ? [viteSingleFile()] : [])],
    server: {
      port: 5173,
      open: false,
      // Packaging locks temporary Windows files; these are never app sources.
      watch: { ignored: ['**/release/**', '**/dist/**', '**/dist-single/**', '**/tmp/**', '**/.firecrawl/**', '**/src/assets/world/originals/**'] },
      host: true,
      allowedHosts: true,
    },
    preview: {
      port: 4173,
      host: true,
      allowedHosts: true,
    },
    build: {
      outDir: isSingle ? 'dist-single' : 'dist',
      emptyOutDir: true,
      assetsInlineLimit: isSingle ? 100_000_000 : 4096,
      cssCodeSplit: !isSingle,
      rollupOptions: {
        output: {
          inlineDynamicImports: isSingle,
        },
      },
    },
  };
});
