import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// User site (ezrahbett07.github.io) is served from the domain root.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
})