import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Builds the npm package into dist/. The demo uses vite.config.ts.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    lib: { entry: 'src/lib/index.ts', formats: ['es', 'cjs'], fileName: 'index', cssFileName: 'styles' },
    rollupOptions: { external: ['react', 'react-dom', 'react/jsx-runtime'] },
    sourcemap: true,
  },
})
