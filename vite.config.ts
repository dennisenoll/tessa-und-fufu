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
      open: true,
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
