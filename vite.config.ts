import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/profile-page-react",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: ["index.html", "cover-letter/index.html"],
    },
  },
});
