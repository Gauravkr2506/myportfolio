import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// GitHub Pages serves the site from /myportfolio/.
export default defineConfig({
  base: "/myportfolio/",
  plugins: [react()],
});
