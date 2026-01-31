import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path" // Importuj moduł path

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Mapowanie znaku @ na folder src
      "@": path.resolve(__dirname, "./src"),
    },
  },
})