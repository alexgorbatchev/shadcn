import type { BrowserCommand } from "@alexgorbatchev/bun-browser-test/commands";

// Emulation is page-wide; each browser session owns its page, so tests turn it off again when they finish.
export const emulatePrint: BrowserCommand<[isPrinting: boolean]> = async (context, isPrinting): Promise<void> => {
  await context.page.emulateMedia({ media: isPrinting ? "print" : null });
};
