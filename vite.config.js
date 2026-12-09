import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  root: "src/",

  build: {
    outDir: "../dist",
    rollupOptions: {
      input: {
        // Add each new page here so it is included in the build
        main: resolve(__dirname, "src/index.html"),
        supplies: resolve(__dirname, "src/supplies/index.html"),
        cart: resolve(__dirname, "src/cart/index.html"),
        quote: resolve(__dirname, "src/quote/index.html"),
        services: resolve(__dirname, "src/services/index.html"),
        signup: resolve(__dirname, "src/signup/index.html"),
        checkout: resolve(__dirname, "src/checkout/index.html"),
      },
    },
  },
});
