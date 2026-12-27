/** Stops a visual run where the committed baselines, which are drawn by Linux, cannot match. */
export function requireVisualPlatform(suite: string, platform: string = process.platform): void {
  if (suite !== "visual" || platform === "linux") return;
  throw new Error(
    "Visual baselines are drawn on Linux. Run this suite in the Linux container described in docs/internal/visual-regression.md.",
  );
}
