import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/shop-with-wishlist/',

  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        favourites: resolve(__dirname, 'favourite.html'),
        checkout: resolve(__dirname, 'checkout.html'),
      },
    },
  },
});
