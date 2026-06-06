/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from "path"; 

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Mapowanie znaku @ na folder src
      "@": path.resolve(__dirname, "./src")
    }
  }
});