import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(fileURLToPath(import.meta.url));

// Runs the Vercel functions in api/ during `npm run dev`, so the AI tools work
// locally. Reads GEMINI_API_KEY from .env.local in the repo root.
function devApi(): Plugin {
  return {
    name: "dev-api",
    configureServer(server) {
      Object.assign(process.env, loadEnv("development", root, ""));
      server.middlewares.use(async (req, res, next) => {
        const route = req.url?.match(/^\/api\/(chat|generate)(\?|$)/)?.[1];
        if (!route) return next();
        try {
          let raw = "";
          for await (const chunk of req) raw += chunk;
          const r = res as any;
          (req as any).body = raw ? JSON.parse(raw) : {};
          r.status = (code: number) => ((res.statusCode = code), r);
          r.json = (body: unknown) => {
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(body));
          };
          const mod = await server.ssrLoadModule(path.resolve(root, "api", `${route}.ts`));
          await mod.default(req, res);
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), devApi()],
  resolve: { alias: { "@": path.resolve(root, "client/src") } },
  root: path.resolve(root, "client"),
  build: {
    outDir: path.resolve(root, "dist"),
    emptyOutDir: true,
    // Two pages: the portfolio at / and the free resources at /resources/.
    rollupOptions: {
      input: {
        main: path.resolve(root, "client/index.html"),
        resources: path.resolve(root, "client/resources/index.html"),
      },
    },
  },
});
