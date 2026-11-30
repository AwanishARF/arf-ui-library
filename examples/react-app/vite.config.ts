import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  root: path.resolve(__dirname),
  plugins: [react()],
  resolve: {
    alias: {
      '@airawat/ar-ui-components/style.css': path.resolve(__dirname, '../../packages/ar-ui-components/dist/style.css'),
      '@airawat/ar-ui-components': path.resolve(__dirname, '../../packages/ar-ui-components/dist/index.js'),
    },
  },
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true,
  },
})
