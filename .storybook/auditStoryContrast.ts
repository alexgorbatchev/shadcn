import type { Page } from "@playwright/test";
import type axe from "axe-core";

declare global {
  interface Window {
    axe: typeof axe;
  }
}

export async function auditStoryContrast(
  page: Page,
  colorPresets: string[],
): Promise<{ failures: string[]; scans: number }> {
  return page.evaluate(async (presets) => {
    const root = document.documentElement;
    const original = root.dataset.themePreset;
    // A story may have already selected one of the colour presets during its play.
    const targets = new Set([original, ...presets]);
    const failures: string[] = [];
    try {
      for (const preset of targets) {
        if (preset !== undefined && preset !== original) {
          root.dataset.themePreset = preset;
          // Components such as terminal text observe the attribute, measure the theme and render again.
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          for (const animation of document.getAnimations()) {
            if (animation instanceof CSSTransition) animation.finish();
          }
        }
        const { violations } = await window.axe.run(document.body, {
          runOnly: { type: "rule", values: ["color-contrast"] },
          resultTypes: ["violations"],
        });
        for (const { nodes } of violations) {
          for (const node of nodes) {
            failures.push(`${preset ?? "default"}: ${node.html}: ${node.failureSummary ?? node.any[0]?.message ?? ""}`);
          }
        }
      }
    } finally {
      if (original === undefined) delete root.dataset.themePreset;
      else if (root.dataset.themePreset !== original) root.dataset.themePreset = original;
    }
    return { failures, scans: targets.size };
  }, colorPresets);
}
