import type { BrowserCommand } from "@alexgorbatchev/bun-browser-test/commands";

type Contrast = "more" | "no-preference" | null;

// Emulation is page-wide; each Vitest browser session owns its page, so tests reset it with `null` when they finish.
export const emulateContrast: BrowserCommand<[contrast: Contrast]> = async (context, contrast): Promise<void> => {
  await context.page.emulateMedia({ contrast });
};
