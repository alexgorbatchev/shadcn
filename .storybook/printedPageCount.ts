import type { BrowserCommand } from "@alexgorbatchev/bun-browser-test/commands";

/** Prints the page to an A4 PDF and counts its sheets. Chromium writes one uncompressed `/Type /Page` object for each. */
export const printedPageCount: BrowserCommand<[]> = async (context): Promise<number> => {
  const pdf = await context.page.pdf({
    format: "A4",
    margin: { top: "1cm", right: "1cm", bottom: "1cm", left: "1cm" },
  });
  return pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
};
