import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import { createThundermanHandler } from "./api/thunderman-request.js";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "thunderman-request",
      configureServer(server) {
        const backendEnvDir = fileURLToPath(new URL("../backend/", import.meta.url));
        const mailEnv = loadEnv(server.config.mode, backendEnvDir, "EMAIL_");
        server.middlewares.use("/api/thunderman-request", createThundermanHandler(mailEnv));
      },
    },
  ],
  server: {
    proxy: {
      "/api/myprojects": "http://127.0.0.1:3000",
    },
  },
});
