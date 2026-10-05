import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: './',
  server: {
    port: 3000,
    open: false,
    host: '0.0.0.0',
    strictPort: true,
    fs: {
      // Keep local credentials and tooling private when sharing on the LAN.
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.tools/**', '**/.firebase/**']
    }
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/')) return 'three';
          if (id.includes('node_modules/@firebase/') || id.includes('node_modules/firebase/')) return 'firebase';
        }
      },
      input: {
        main: resolve(__dirname, 'index.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        notFound: resolve(__dirname, '404.html')
      }
    },
    sourcemap: true
  }
});
