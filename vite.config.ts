// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

export default defineConfig(({ command }) => ({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },
  base: command === 'build' ? '/assets/build/' : '/',
  build: {
    outDir: path.resolve(__dirname, '../www/assets/build'),
    assetsDir: '',
    manifest: true,
    rollupOptions: {
      input: {
        'react/src/admin.tsx': path.resolve(__dirname, 'src/admin.tsx'),
        'react/src/users.tsx': path.resolve(__dirname, 'src/users.tsx'),
      },
    },
  },
}))
