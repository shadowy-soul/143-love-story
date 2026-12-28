import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite serves the app locally and creates the optimized production build.
export default defineConfig({
  plugins: [react()],
});