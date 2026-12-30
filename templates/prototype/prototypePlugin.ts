import { buildPrototypeCatalog } from "./buildPrototypeCatalog";

function createPrototypePlugin(loadCatalog: (path: string) => string): Bun.BunPlugin {
  return {
    name: "prototype-workbench",
    setup(builder) {
      builder.onLoad({ filter: /\/src\/prototypeCatalog\.ts$/ }, ({ path }) => ({
        contents: loadCatalog(path),
        loader: "ts",
      }));
    },
  };
}

export const prototypeBuildPlugin = createPrototypePlugin(buildPrototypeCatalog);

// Keeping the generated module in Bun's graph lets its HMR watch recipe additions and removals.
export default createPrototypePlugin(() => 'export { prototypes } from "../.cache/prototypeCatalog";');
