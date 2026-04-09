import { defineConfig } from 'vite';

// https://vitejs.dev/config
export default defineConfig({
  build: {
    outDir: '.vite/build',
    lib: {
      entry: 'src/main/index.js',
      formats: ['cjs'],
      fileName: 'main'
    },
    rollupOptions: {
      // external: [
      //   'electron',
      //   // Node.js built-ins
      //   'path', 'fs', 'os', 'net', 'http', 'https', 'url', 'util', 'events',
      //   'stream', 'crypto', 'child_process', 'worker_threads', 'assert',
      //   // Native/Node-only dependencies that should not be bundled
      //   'portfinder'
      // ]
      external: ['portfinder', 'electron'], // 显式告诉 Vite 不要打包这些模块
    }
  }
});
