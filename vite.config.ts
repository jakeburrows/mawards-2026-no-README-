import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Netlify Functions are configured via netlify.toml.
// Use `npx netlify dev` for local functions + Blobs.
export default defineConfig({
  plugins: [react()],
});
