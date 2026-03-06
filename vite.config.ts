import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  /**
   * Padrão de Roteamento Híbrido Agressivo
   * Configura a base como './' para garantir que os assets sejam carregados
   * com caminhos relativos, essencial para proxies de preview.
   */
  base: './',
  server: {
    port: 3000,
  },
});
