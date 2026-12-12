import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Cada tradução da Bíblia (~4 MB) é um arquivo próprio, carregado sob demanda.
    chunkSizeWarningLimit: 4500,
  },
});
