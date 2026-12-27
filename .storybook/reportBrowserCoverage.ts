import { createCoverageMap, type CoverageMapData } from "istanbul-lib-coverage";
import { CoverageReport } from "monocart-coverage-reports";

export async function reportBrowserCoverage(plays: CoverageMapData): Promise<void> {
  const coverage = createCoverageMap(await Bun.file(".tmp/coverage/native/coverage-final.json").json());
  coverage.merge(createCoverageMap(plays));
  const report = new CoverageReport({
    outputDir: ".tmp/coverage/combined",
    reports: ["text", "json-summary", "lcovonly", "html"],
    cleanCache: true,
  });
  try {
    // Monocart bundles its own Istanbul. Pass plain file data so it doesn't
    // wrap our FileCoverage instances again and try to rewrite a read-only path.
    await report.add(
      Object.fromEntries(coverage.files().map((file) => [file, coverage.fileCoverageFor(file).toJSON()])),
    );
    await report.generate();
  } finally {
    report.cleanCache();
  }
  const summary = coverage.getCoverageSummary();
  const failures: string[] = [];
  for (const metric of ["statements", "branches", "functions", "lines"] as const) {
    const pct = summary.data[metric].pct;
    if (typeof pct !== "number") failures.push(`Missing ${metric} coverage across runtime source`);
    else if (pct < 90) failures.push(`${metric} coverage across all runtime source: ${pct}% < 90%`);
  }
  if (failures.length) throw new Error(failures.join("\n"));
}
