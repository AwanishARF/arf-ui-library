import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  root: path.resolve(__dirname),
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    lib: {
      entry: {
        index: path.resolve(__dirname, 'src/index.ts'),
        'components/Button/index': path.resolve(__dirname, 'src/components/Button/index.ts'),
        'components/Input/index': path.resolve(__dirname, 'src/components/Input/index.ts'),
        'components/Select/index': path.resolve(__dirname, 'src/components/Select/index.ts'),
        'components/Modal/index': path.resolve(__dirname, 'src/components/Modal/index.ts'),
        'components/Table/index': path.resolve(__dirname, 'src/components/Table/index.ts'),
        'theme/index': path.resolve(__dirname, 'src/theme/index.ts'),
      },
      name: 'AirawatUIComponents',
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => (format === 'es' ? `${entryName}.js` : `${entryName}.cjs`),
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'leaflet',
      ],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          leaflet: 'L',
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'style.css'
          }
          return assetInfo.name || 'asset-[hash][extname]'
        },
      },
    },
    sourcemap: true,
    emptyOutDir: true,
  },
})
