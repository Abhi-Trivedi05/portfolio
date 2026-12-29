import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { Readable } from "node:stream";
import { chat } from "./netlify/functions/chat.js";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [tailwindcss(), react(), {
      name: "portfolio-chat",
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (!["/api/chat", "/.netlify/functions/chat"].includes(req.url)) return next();
          const controller = new AbortController();
          res.on("close", () => controller.abort());
          try {
            const request = new Request("http://localhost/api/chat", {
              method: req.method, signal: controller.signal,
              ...(req.method === "POST" ? { body: req, duplex: "half" } : {})
            });
            const response = await chat(request, env, req.socket.remoteAddress);
            res.writeHead(response.status, Object.fromEntries(response.headers));
            if (!response.body) return res.end();
            Readable.fromWeb(response.body).on("error", () => res.destroy()).pipe(res);
          } catch {
            if (!res.headersSent) res.writeHead(503);
            res.end();
          }
        });
      }
    }]
  };
});
