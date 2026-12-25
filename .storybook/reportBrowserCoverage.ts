import { createCoverageMap, type CoverageMapData } from "istanbul-lib-coverage";
import { createSourceMapStore } from "istanbul-lib-source-maps";
import { CoverageReport } from "monocart-coverage-reports";

export async function reportBrowserCoverage(plays: CoverageMapData): Promise<void> {
  const coverage = createCoverageMap(await Bun.file(".tmp/coverage/native/coverage-final.json").json());
  const sourceMaps = createSourceMapStore();
  const remapped = await sourceMaps.transformCoverage(createCoverageMap(plays));
  // Native JSON serializes source-map Infinity columns as null. Use that same
  // representation before Istanbul matches statement and branch locations.
  const browserCoverage = createCoverageMap(JSON.parse(JSON.stringify(remapped.toJSON())));
  for (const file of browserCoverage.files()) {
    if (
      coverage.files().includes(file) &&
      Object.values(coverage.fileCoverageFor(file).data.s).every((hits) => hits === 0)
    ) {
      // Vitest's unexecuted-file inventory has a different transform from live
      // browser modules. Replace that zero map while retaining the source file.
      coverage.filter((candidate) => candidate !== file);
    }
  }
  coverage.merge(browserCoverage);
  const report = new CoverageReport({
    outputDir: ".tmp/coverage/combined",
    reports: ["text", "json-summary", "lcovonly", "html"],
    cleanCache: true,
  });
  try {
    await report.add(coverage.toJSON());
    await report.generate();
  } finally {
    report.cleanCache();
  }
  const summary = coverage.getCoverageSummary();
  const failures: string[] = [];
  for (const metric of ["statements", "branches", "functions", "lines"] as const) {
    const pct = summary.data[metric].pct;
    if (pct < 90) failures.push(`${metric} coverage across all runtime source: ${pct}% < 90%`);
  }
  if (failures.length) throw new Error(failures.join("\n"));
}
