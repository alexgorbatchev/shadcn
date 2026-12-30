import { resolve } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: { port: { type: "string", short: "p" }, host: { type: "string" } },
});
const server = Bun.serve({
  hostname: values.host ?? "127.0.0.1",
  port: Number(values.port ?? process.env.PORT ?? "3000"),
  routes: { "/*": { dir: resolve(import.meta.dirname, "../../.tmp/site") } },
});
console.log(`Documentation preview at ${server.url}`);
