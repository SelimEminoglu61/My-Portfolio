import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import { createThundermanHandler } from "./api/thunderman-request.js";
import { createContactHandler } from "./api/contact-message.js";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "portfolio-mail",
      configureServer(server) {
        const backendEnvDir = fileURLToPath(new URL("../backend/", import.meta.url));
        const mailEnv = {
          ...loadEnv(server.config.mode, backendEnvDir, "EMAIL_"),
          ...loadEnv(server.config.mode, server.config.envDir, ["EMAIL_", "UPSTASH_", "KV_REST_"]),
        };
        server.middlewares.use("/api/thunderman-request", createThundermanHandler(mailEnv));
        server.middlewares.use("/api/contact-message", (request, response) => {
          const address = server.httpServer?.address();
          const port = address?.port ?? server.config.server.port ?? 5173;
          const handler = createContactHandler(mailEnv, { siteOrigin: `http://localhost:${port}` });
          return handler(request, response);
        });
      },
    },
  ],
  server: {
    proxy: {
      "/api/myprojects": "http://127.0.0.1:3000",
    },
  },
});
