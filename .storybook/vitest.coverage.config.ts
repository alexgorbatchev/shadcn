import { defineConfig } from "vitest/config";
import nativeConfig from "./vitest.native.config.ts";

export default defineConfig({
  ...nativeConfig,
  test: {
    ...nativeConfig.test,
    coverage: {
      provider: "istanbul",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/stories/**", "src/**/__tests__/**", "src/**/types.ts", "scripts/**"],
      reportsDirectory: ".tmp/coverage/native",
      reporter: ["json"],
      reportOnFailure: true,
    },
  },
});
