import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/personal-site/",
  plugins: [react()],
  server: {
    port: 8173,
    open: true,
  },
});
