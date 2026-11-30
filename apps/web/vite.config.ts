
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { defineConfig } from 'vite';

const reactNativeWebPath = fileURLToPath(
  import.meta.resolve('react-native-web'),
);

const reactPath = fileURLToPath(import.meta.resolve('react'));
const reactDomPath = fileURLToPath(import.meta.resolve('react-dom'));

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    // Exclude React Native packages from Vite's dependency optimization scanner
    exclude: ['react-native-vector-icons'],
  },
  define: {
  global: 'globalThis',
  },
  resolve: {
    alias: [
      {
        find: /^react-native$/,
        replacement: reactNativeWebPath,
      },
      {
        find: /^react$/,
        replacement: reactPath,
      },
      {
        find: /^react-dom$/,
        replacement: reactDomPath,
      },
      {
        find: /^react-native-vector-icons(\/.*)?$/,
        replacement: resolve(
          import.meta.dirname,
          './src/utils/vector-icons-mock.tsx',
        ),
      },
    ],
    dedupe: ['react', 'react-dom'],
  },
});
