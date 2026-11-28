import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/Personal-Site/",
  plugins: [react()],
  server: {
    port: 8173,
    open: true,
  },
});
