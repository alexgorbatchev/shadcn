import { watch } from "node:fs";
import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import tailwind from "bun-plugin-tailwind";

const gallery = import.meta.dirname;
const project = resolve(gallery, "../..");
const stories = resolve(project, "src/components/stories");
const snapshots = new Bun.Glob("**/__screenshots__/**/*.png");
const componentFiles = new Bun.Glob("src/components/**/*.tsx");

async function compileGallery(minify: boolean) {
  const paths = [...snapshots.scanSync({ cwd: stories, onlyFiles: true })].sort();
  const sources = [...componentFiles.scanSync({ cwd: project, onlyFiles: true })]
    .filter((file) => !/\/(stories|__tests__)\//.test(file))
    .sort();
  const result = await Bun.build({
    entrypoints: [resolve(gallery, "index.html")],
    root: gallery,
    target: "browser",
    minify,
    splitting: true,
    naming: { entry: "[name].[ext]", chunk: "assets/[name]-[hash].[ext]", asset: "assets/[name]-[hash].[ext]" },
    define: { __SNAPSHOT_PATHS__: JSON.stringify(paths), __SNAPSHOT_SOURCES__: JSON.stringify(sources) },
    plugins: [tailwind],
  });
  return { paths: new Set(paths), assets: new Map(result.outputs.map((file) => [file.path.slice(2), file])) };
}

async function buildGallery(output: string) {
  const { paths, assets } = await compileGallery(true);
  await rm(output, { recursive: true, force: true });
  await Promise.all([
    ...Array.from(assets, async ([path, file]) => {
      await Bun.write(join(output, path), file);
    }),
    ...Array.from(paths, async (path) => {
      const target = join(output, "images", path);
      await mkdir(dirname(target), { recursive: true });
      await cp(join(stories, path), target);
    }),
  ]);
}

export function serveGallery(port: number) {
  let compiled: ReturnType<typeof compileGallery> | undefined;
  const allowedHosts = (process.env.SNAPSHOT_GALLERY_ALLOWED_HOSTS ?? "")
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean);
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port,
    development: false,
    async fetch(request, devServer) {
      const url = new URL(request.url);
      if (!["127.0.0.1", "localhost", ...allowedHosts].includes(url.hostname)) {
        return new Response("Host is not allowed", { status: 403 });
      }
      if (url.pathname === "/__gallery_reload") {
        if (devServer.upgrade(request)) return;
        return new Response("WebSocket upgrade required", { status: 426 });
      }
      const { paths, assets } = await (compiled ??= compileGallery(false));
      if (url.pathname === "/") {
        const html = await assets.get("index.html")!.text();
        return new Response(
          html.replace(
            "</body>",
            `<script>
          const scheme = location.protocol === "https:" ? "wss:" : "ws:";
          const changes = new WebSocket(scheme + "//" + location.host + "/__gallery_reload");
          changes.onmessage = () => location.reload();
        </script></body>`,
          ),
          {
            headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
          },
        );
      }
      const path = decodeURIComponent(url.pathname.slice(1));
      const image = path.startsWith("images/") ? path.slice(7) : "";
      const file = paths.has(image) ? Bun.file(join(stories, image)) : assets.get(path || "index.html");
      if (!file) return new Response("Not found", { status: 404 });
      return new Response(file, { headers: { "Cache-Control": "no-store" } });
    },
    websocket: {
      open(socket) {
        socket.subscribe("reload");
      },
      message() {},
    },
  });
  const watchers = [gallery, join(project, "src")].map((directory) =>
    watch(directory, { recursive: true }, () => {
      compiled = undefined;
      server.publish("reload", "changed");
    }),
  );
  return {
    url: server.url,
    async stop() {
      for (const watcher of watchers) watcher.close();
      await server.stop(true);
    },
  };
}

if (import.meta.main) {
  const {
    positionals: [command],
    values,
  } = parseArgs({
    args: Bun.argv.slice(2),
    allowPositionals: true,
    options: { port: { type: "string" } },
  });
  if (command === "build") {
    await buildGallery(process.env.SNAPSHOT_GALLERY_OUT_DIR ?? resolve(project, ".tmp/snapshot-gallery"));
  } else {
    const server = serveGallery(Number(values.port ?? "3000"));
    console.log(`Snapshot gallery ready at ${server.url}`);
  }
}
