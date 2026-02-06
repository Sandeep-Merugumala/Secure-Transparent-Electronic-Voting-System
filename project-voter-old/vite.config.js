import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), basicSsl()],
  server: {
    host: true
  },
  test: {
    name: 'project-voter', // or 'frontend-ui', 'client-side', etc.
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/tests/setup.js',
  }
})
