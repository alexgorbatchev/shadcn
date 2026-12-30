import type { BrowserCommand } from "@alexgorbatchev/bun-browser-test/commands";

type ForcedColors = "active" | "none" | null;

// Emulation is page-wide; each browser test session owns its page, so tests reset it with `null` when they finish.
export const emulateForcedColors: BrowserCommand<[forcedColors: ForcedColors]> = async (
  context,
  forcedColors,
): Promise<void> => {
  await context.page.emulateMedia({ forcedColors });
};
