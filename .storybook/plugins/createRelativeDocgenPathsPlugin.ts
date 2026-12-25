import { basename, resolve } from "node:path";
import { normalizePath, type Plugin } from "vite";

// Docgen emits absolute component paths and prefixes declaration names with the checkout's
// directory name. Keep the public metadata independent of the machine that built the site.
export function createRelativeDocgenPathsPlugin(directory: string): Plugin {
  const root = normalizePath(resolve(directory)) + "/";
  const checkout = basename(root) + "/";
  return {
    name: "storybook:relative-docgen-paths",
    apply: "build",
    enforce: "post",
    transform(code) {
      if (!code.includes(".__docgenInfo")) return;
      const relative = code.replace(
        /(\bfile(?:Path|Name)["']?\s*:\s*["'`])([^"'`\r\n]+)/g,
        (match, key: string, path: string) => {
          if (path.startsWith(root)) return key + path.slice(root.length);
          if (path.startsWith(checkout)) return key + path.slice(checkout.length);
          return match;
        },
      );
      return { code: relative, map: null };
    },
  };
}
