import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { trackingHead } from "./src/data/tracking";

// Adds the analytics snippet and verification tags from src/data/tracking.ts to the app shell.
// Every prerendered route is built from that shell, so one injection covers them all.
const trackingPlugin = () => ({
  name: "summit-tracking",
  transformIndexHtml(html: string) {
    const head = trackingHead();
    return head ? html.replace("</head>", `${head}</head>`) : html;
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    trackingPlugin(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
