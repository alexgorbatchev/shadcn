import { createCoverageMap, type CoverageMap, type CoverageMapData } from "@vitest/istanbul-lib-coverage";
import { createSourceMapStore } from "@vitest/istanbul-lib-source-maps";
import { CoverageReport } from "monocart-coverage-reports";

/** Align SWC (Rsbuild) and Oxc (Vitest) remapped locations so Istanbul merge does not double-count identical items. */
export function alignBrowserCoverage(coverage: CoverageMap, browserCoverage: CoverageMap): void {
  for (const file of browserCoverage.files()) {
    if (!coverage.files().includes(file)) continue;
    const nativeData = coverage.fileCoverageFor(file).data;
    if (Object.values(nativeData.s).every((hits) => hits === 0)) {
      // Vitest's unexecuted-file inventory has a different transform from live
      // browser modules. Replace that zero map while retaining the source file.
      coverage.filter((candidate) => candidate !== file);
      continue;
    }
    const browserData = browserCoverage.fileCoverageFor(file).data;
    const nativeFunctionsByDecl = new Map(
      Object.values(nativeData.fnMap).map((fn) => [JSON.stringify(fn.decl), fn.loc]),
    );
    for (const fn of Object.values(browserData.fnMap)) {
      const nativeLoc = nativeFunctionsByDecl.get(JSON.stringify(fn.decl));
      if (nativeLoc) fn.loc = nativeLoc;
    }
    const nativeBranchesByKey = new Map<string, (typeof nativeData.branchMap)[string][]>();
    for (const branch of Object.values(nativeData.branchMap)) {
      const key = `${branch.type}:${branch.line}:${branch.locations.length}`;
      const list = nativeBranchesByKey.get(key) ?? [];
      list.push(branch);
      nativeBranchesByKey.set(key, list);
    }
    for (const branch of Object.values(browserData.branchMap)) {
      const key = `${branch.type}:${branch.line}:${branch.locations.length}`;
      const matches = nativeBranchesByKey.get(key);
      if (matches?.length === 1) {
        branch.loc = matches[0].loc;
        branch.locations = matches[0].locations;
      }
    }
  }
}

export async function reportBrowserCoverage(plays: CoverageMapData): Promise<void> {
  const coverage = createCoverageMap(await Bun.file(".tmp/coverage/native/coverage-final.json").json());
  // Use Vitest's source mapper in both suites. Mixing mappers gives the same
  // branch different end columns, so the merge counts it twice.
  const sourceMaps = createSourceMapStore();
  const remapped = await sourceMaps.transformCoverage(createCoverageMap(plays));
  // Native JSON serializes source-map Infinity columns as null. Use that same
  // representation before Istanbul matches statement and branch locations.
  const browserCoverage = createCoverageMap(JSON.parse(JSON.stringify(remapped.toJSON())));
  alignBrowserCoverage(coverage, browserCoverage);
  coverage.merge(browserCoverage);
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
    if (pct === "Unknown") failures.push(`Missing ${metric} coverage across runtime source`);
    else if (pct < 90) failures.push(`${metric} coverage across all runtime source: ${pct}% < 90%`);
  }
  if (failures.length) throw new Error(failures.join("\n"));
}
