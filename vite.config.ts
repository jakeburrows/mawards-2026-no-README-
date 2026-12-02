import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Project Pages URL: https://jakeburrows.github.io/mawards-2026-no-README-/
export default defineConfig({
  plugins: [react()],
  base: "/mawards-2026-no-README-/",
});
