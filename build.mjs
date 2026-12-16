import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(join(dist, "server"), { recursive: true });

await Promise.all([
  cp(join(root, "index.html"), join(dist, "index.html")),
  cp(join(root, "styles.css"), join(dist, "styles.css")),
  cp(join(root, "script.js"), join(dist, "script.js")),
  cp(join(root, "content.js"), join(dist, "content.js")),
  cp(join(root, "gallery-data.js"), join(dist, "gallery-data.js")),
  cp(join(root, "assets"), join(dist, "assets"), { recursive: true })
]);

const server = `export default {
  async fetch(request, env) {
    if (!env || !env.ASSETS) {
      return new Response("Static assets are unavailable.", { status: 500 });
    }

    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) {
      return response;
    }

    const url = new URL(request.url);
    if (url.pathname.startsWith("/assets/")) {
      return response;
    }

    return env.ASSETS.fetch(new Request(new URL("/index.html", url), request));
  }
};
`;

await writeFile(join(dist, "server", "index.js"), server);
