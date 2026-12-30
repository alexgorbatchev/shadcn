import type { ReactElement, ReactNode } from "react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { ApprovalCard } from "../assistant-ui/elements/ApprovalCard";
import { CanvasSplit, CanvasSplitHeader } from "../assistant-ui/elements/CanvasSplit";
import { Diagram } from "../assistant-ui/elements/Diagram";
import { DraftRestore } from "../assistant-ui/elements/DraftRestore";
import { ImageGallery } from "../assistant-ui/elements/ImageGallery";
import { ModelSelector } from "../assistant-ui/elements/ModelSelector";
import { QuestionFlow } from "../assistant-ui/elements/QuestionFlow";
import { AudioPlayer } from "../AudioPlayer";
import { DensityProvider } from "../DensityProvider";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../DropdownMenu";
import { Button } from "../Button";
import { ThemeProvider } from "../ThemeProvider";
import type { Density } from "../../density/types";
import image from "../stories/assistant-ui/elements/fixtures/sample.svg?url";
import audio from "../stories/assistant-ui/elements/fixtures/sample.wav?url";
import "../../../.storybook/preview.css";

const DENSITIES: Density[] = ["comfortable", "compact", "touch"];

interface IPhoneProps {
  children: ReactNode;
  density?: Density;
  theme?: "light" | "dark";
}

/** The content width of a 390px phone with ordinary page margins. */
function Phone({ children, density = "touch", theme = "dark" }: IPhoneProps): ReactElement {
  return (
    <ThemeProvider forcedTheme={theme}>
      <DensityProvider density={density}>
        <div style={{ width: 342 }}>{children}</div>
      </DensityProvider>
    </ThemeProvider>
  );
}

function box(element: Element): DOMRect {
  return element.getBoundingClientRect();
}

function closest(element: Element, selector: string): Element {
  const match = element.closest(selector);
  if (!match) throw new Error(`Nothing matches ${selector}`);
  return match;
}

/** The box of the first line of text in an element, without the space around its block. */
function firstLine(element: Element): DOMRect {
  const range = document.createRange();
  range.selectNodeContents(element);
  const [line] = range.getClientRects();
  if (!line) throw new Error("The element has no text");
  return line;
}

/** The space between two boxes, whether they share a row or one wrapped below the other. */
function separation(first: DOMRect, second: DOMRect): number {
  return Math.max(second.left - first.right, second.top - first.bottom);
}

function centre(rect: DOMRect): number {
  return rect.top + rect.height / 2;
}

test("a phone shows the titles of assistant cards whole, with their metadata on one line", async () => {
  await page.viewport(390, 844);
  await render(
    <Phone>
      <CanvasSplit>
        <CanvasSplitHeader title="Service guide" version={2} saved onCopy={() => {}} onClose={() => {}} />
      </CanvasSplit>
      <Diagram title="Request lifecycle" zoom={1} onZoomIn={() => {}} onZoomOut={() => {}} onReset={() => {}}>
        Chart
      </Diagram>
      <DraftRestore draft="Review the release" savedAt="09:30" onRestore={() => {}} onDiscard={() => {}} />
    </Phone>,
  );
  for (const title of ["Service guide", "Request lifecycle", "Review the release"]) {
    const element = page.getByText(title, { exact: true }).element();
    expect(element.scrollWidth, title).toBeLessThanOrEqual(element.clientWidth);
  }
  const savedAt = page.getByText("unsent draft · 09:30").element();
  expect(box(savedAt).height).toBeLessThan(box(page.getByRole("button", { name: "Restore" }).element()).height);
  expect(savedAt.scrollWidth).toBeLessThanOrEqual(savedAt.clientWidth);
});

test("a phone keeps the seek bar and the time of an audio player at full use beside artwork", async () => {
  await page.viewport(390, 844);
  await render(
    <Phone>
      <AudioPlayer src={audio} title="Weekly recording" artwork={image} />
    </Phone>,
  );
  const title = page.getByText("Weekly recording").element();
  await expect.element(page.getByText(/0:00.*0:03/)).toBeVisible();
  const time = page.getByText(/0:00.*0:03/).element();
  expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth);
  expect(time.getClientRects()).toHaveLength(1);
  expect(box(time).height).toBeLessThan(box(page.getByRole("button", { name: /Play/ }).element()).height);
  const track = closest(page.getByRole("slider", { name: "Seek" }).element(), '[data-slot="slider"]');
  expect(box(track).width).toBeGreaterThanOrEqual(128);
  expect(box(track).right).toBeLessThanOrEqual(box(closest(track, '[data-slot="audio-player"]')).right);
});

test.each(DENSITIES)("a question's checkboxes sit on the first line of their labels at %s density", async (density) => {
  await page.viewport(390, 844);
  await render(
    <Phone density={density}>
      <QuestionFlow
        steps={[
          {
            id: "checks",
            question: "Which checks should run?",
            selectionMode: "multiple",
            options: [
              { id: "short", label: "Types" },
              { id: "long", label: "Every browser test that covers the changed components and their stories" },
              { id: "described", label: "Accessibility", description: "Text contrast in both themes and densities" },
            ],
          },
          { id: "when", question: "When?", options: [{ id: "now", label: "Now" }] },
        ]}
        onComplete={() => {}}
      />
    </Phone>,
  );
  for (const label of ["Types", /^Every browser test/, /^Accessibility\b/]) {
    const text = page.getByText(label).element();
    const checkbox = page.getByRole("checkbox", { name: label }).element();
    expect(Math.abs(centre(box(checkbox)) - centre(firstLine(text))), String(label)).toBeLessThanOrEqual(1);
  }
  await expect
    .element(page.getByRole("progressbar", { name: "Question progress" }))
    .toHaveAttribute("aria-valuetext", "Question 1 of 2");
});

test.each(DENSITIES)("approval buttons leave room for a focus ring between them at %s density", async (density) => {
  await page.viewport(800, 600);
  await render(
    <ThemeProvider forcedTheme="dark">
      <DensityProvider density={density}>
        <div style={{ width: 700 }}>
          <ApprovalCard
            state="request"
            title="Run the command"
            subtitle="Codex requests permission"
            onDeny={() => {}}
            onAlwaysAllow={() => {}}
            onAllowOnce={() => {}}
          />
        </div>
      </DensityProvider>
    </ThemeProvider>,
  );
  const [deny, always, once] = ["Deny", "Always allow", "Allow once"].map((name) =>
    box(page.getByRole("button", { name }).element()),
  );
  // A filled button's focus ring reaches 4px beyond its edge, so more than that separates neighbours in a row or column.
  expect(separation(deny!, always!)).toBeGreaterThan(4);
  expect(separation(always!, once!)).toBeGreaterThan(4);
});

test("the count over the last gallery image looks the same in the light and the dark theme", async () => {
  const images = ["one", "two"].map((id) => ({ id, src: image, alt: id }));
  const readScrim = (): string[] => {
    const style = getComputedStyle(page.getByText("+1").element());
    return [style.backgroundColor, style.color];
  };
  const gallery = <ImageGallery images={images} maxVisible={1} />;
  const view = await render(<Phone theme="dark">{gallery}</Phone>);
  await expect.element(page.getByText("+1")).toBeVisible();
  const dark = readScrim();
  await view.rerender(<Phone theme="light">{gallery}</Phone>);
  await expect.poll(() => document.documentElement.dataset.theme).toBe("light");
  expect(readScrim()).toEqual(dark);
});

test("the model list sits as close to its popup's frame as a menu does", async () => {
  await page.viewport(800, 600);
  await render(
    <Phone density="comfortable">
      <ModelSelector
        models={[
          { id: "fast", name: "Fast", description: "Quick responses" },
          { id: "deep", name: "Deep" },
        ]}
      />
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Open menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Rename</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Phone>,
  );
  const inset = (row: Element, popup: string): number => box(row).left - box(closest(row, popup)).left;

  await userEvent.click(page.getByRole("combobox"));
  await expect.element(page.getByRole("option", { name: /Fast/ })).toBeVisible();
  const modelInset = inset(
    page.getByRole("option", { name: /Fast/ }).element(),
    '[data-slot="model-selector-content"]',
  );
  await userEvent.keyboard("{Escape}");
  await expect.poll(() => page.getByRole("option").elements()).toHaveLength(0);

  await userEvent.click(page.getByRole("button", { name: "Open menu" }));
  await expect.element(page.getByRole("menuitem", { name: "Rename" })).toBeVisible();
  const menuInset = inset(page.getByRole("menuitem", { name: "Rename" }).element(), '[role="menu"]');
  expect(Math.abs(modelInset - menuInset)).toBeLessThanOrEqual(1);
});

test("approval actions that do not fit on one line continue on the next with their labels whole", async () => {
  await page.viewport(390, 844);
  const screen = await render(
    <DensityProvider density="touch">
      <div style={{ width: 342 }}>
        <ApprovalCard
          state="request"
          title="Update the selected component"
          subtitle="Codex requests permission"
          onDeny={() => undefined}
          onAlwaysAllow={() => undefined}
          onAllowOnce={() => undefined}
        />
      </div>
    </DensityProvider>,
  );
  const boxes = ["Deny", "Always allow", "Allow once"].map((name) =>
    screen.getByRole("button", { name }).element().getBoundingClientRect(),
  );
  const card = screen.getByTestId("ApprovalCard").element().getBoundingClientRect();
  for (const box of boxes) {
    expect(box.height).toBe(boxes[0]!.height);
    expect(box.height).toBeLessThan(45);
    expect(box.right).toBeLessThan(card.right);
  }
  expect(boxes[2]!.top).toBeGreaterThan(boxes[0]!.top);
});
