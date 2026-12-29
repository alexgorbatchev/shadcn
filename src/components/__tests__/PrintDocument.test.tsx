import { expect, onTestFinished, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { commands } from "@alexgorbatchev/bun-browser-test/browser";
import { Dialog, DialogContent, DialogTitle } from "../Dialog";
import { PrintDocument, PrintEntry, PrintNote, PrintSection } from "../PrintDocument";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

async function printMedia(): Promise<void> {
  await commands.emulatePrint(true);
  onTestFinished(() => commands.emulatePrint(false));
}

function printedDocument(): HTMLElement {
  const element = document.querySelector<HTMLElement>("[data-slot=print-document]");
  if (!element) throw new Error("Missing print document");
  return element;
}

/** The colour a canvas paints, so differently written colours compare equal. */
function luminance(color: string): number {
  const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Missing canvas context");
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red = 0, green = 0, blue = 0] = context.getImageData(0, 0, 1, 1).data;
  return (red + green + blue) / (3 * 255);
}

test("prints the document alone, and shows only the page on screen", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <button type="button">Save</button>
      <Dialog open>
        <DialogContent>
          <DialogTitle>Share</DialogTitle>
        </DialogContent>
      </Dialog>
      <PrintDocument title="Packing list" />
    </ThemeProvider>,
  );
  const button = screen.container.querySelector("button");
  const dialog = document.querySelector("[role=dialog]");
  expect(button).toBeVisible();
  expect(dialog).toBeVisible();
  expect(printedDocument()).not.toBeVisible();

  await printMedia();
  expect(button).not.toBeVisible();
  expect(dialog).not.toBeVisible();
  expect(printedDocument()).toBeVisible();
});

test("prints dark text on white paper from a dark app", async () => {
  await render(
    <ThemeProvider forcedTheme="dark">
      <PrintDocument title="Packing list" description="Two bags" />
    </ThemeProvider>,
  );
  expect(luminance(getComputedStyle(document.body).backgroundColor)).toBeLessThan(0.2);

  await printMedia();
  for (const element of [document.documentElement, document.body]) {
    expect(luminance(getComputedStyle(element).backgroundColor)).toBe(1);
    expect(getComputedStyle(element).colorScheme).toBe("light");
  }
  for (const element of printedDocument().querySelectorAll("h1, header > div")) {
    expect(luminance(getComputedStyle(element).color)).toBeLessThan(0.4);
  }
});

test("prints every page of a long document from an app that fills the screen", async () => {
  document.documentElement.style.cssText += "height: 100%; overflow: hidden;";
  document.body.style.cssText = "height: 100%; overflow: hidden; position: fixed;";
  onTestFinished(() => {
    document.documentElement.style.height = "";
    document.documentElement.style.overflow = "";
    document.body.style.cssText = "";
  });
  await render(
    <PrintDocument title="Packing list">
      <PrintSection title="Bags">
        <div className="h-[250cm]" />
      </PrintSection>
    </PrintDocument>,
  );
  expect(await commands.printedPageCount()).toBe(10);
});

test("moves an entry that does not fit to the next page whole", async () => {
  await render(
    <PrintDocument title="Packing list">
      <PrintSection title="Bags">
        <PrintEntry title="Tent">
          <div className="h-[15cm]" />
        </PrintEntry>
        <PrintNote>Same bag</PrintNote>
        <PrintEntry title="Stove">
          <div className="h-[15cm]" />
        </PrintEntry>
        <PrintEntry title="Lamp">
          <div className="h-[15cm]" />
        </PrintEntry>
      </PrintSection>
    </PrintDocument>,
  );
  // Split across pages, the three would fill two sheets.
  expect(await commands.printedPageCount()).toBe(3);
});

test("keeps a section's title and opening note on the page of its first entry", async () => {
  await render(
    <PrintDocument title="Packing list">
      <PrintSection title="Bags">
        <PrintEntry title="Tent">
          <div className="h-[18cm]" />
        </PrintEntry>
      </PrintSection>
      <PrintSection title="Food">
        <PrintNote>Shop on the way</PrintNote>
        <PrintEntry title="Rice">
          <div className="h-[18cm]" />
        </PrintEntry>
        <PrintEntry title="Beans">
          <div className="h-[6.3cm]" />
        </PrintEntry>
      </PrintSection>
    </PrintDocument>,
  );
  // Left behind on the first sheet, the title and the note would make room for both entries on the second.
  expect(await commands.printedPageCount()).toBe(3);
});
