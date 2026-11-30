import type { ReactElement } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CircleAlertIcon, TriangleAlertIcon } from "lucide-react";
import { expect, fn, userEvent, within } from "storybook/test";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "../../Alert";
import { Button } from "../../Button";
import { ButtonLink } from "../../ButtonLink";

const meta: Meta<typeof Alert> = {
  title: "@alexgorbatchev/shadcn/components/feedback/Alert",
  component: Alert,
  tags: ["autodocs", "test"],
  argTypes: {
    variant: { control: "select", options: ["default", "destructive", "success", "warning", "info"] },
    appearance: { control: "select", options: ["tint", "outline"] },
  },
  render: (args) => (
    <Alert {...args}>
      <CircleAlertIcon />
      <AlertTitle>Changes saved</AlertTitle>
      <AlertDescription>Your project is up to date.</AlertDescription>
    </Alert>
  ),
};
export default meta;
type Story = StoryObj<typeof Alert>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("alert")).toHaveTextContent(
      "Changes savedYour project is up to date.",
    );
  },
};
export const Destructive: Story = {
  args: { variant: "destructive" },
  play: async ({ canvasElement }) => {
    const alert = within(canvasElement).getByRole("alert");
    await expect(alert).toHaveTextContent("Changes savedYour project is up to date.");
    const style = getComputedStyle(alert);
    await expect(style.backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    await expect(style.borderTopColor).not.toBe("rgba(0, 0, 0, 0)");
  },
};
export const Success: Story = { ...Default, args: { variant: "success" } };
export const Info: Story = { ...Default, args: { variant: "info" } };
export const Compact: Story = { ...Default, args: { density: "compact" } };
const onUndo = fn();
export const WithAction: Story = {
  render: (args) => (
    <Alert {...args}>
      <AlertTitle>Message archived</AlertTitle>
      <AlertAction>
        <Button size="xs" onClick={onUndo}>
          Undo
        </Button>
      </AlertAction>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Undo" }));
    await expect(onUndo).toHaveBeenCalledOnce();
  },
};

export const Warning: Story = {
  render: (args) => (
    <Alert {...args} variant="warning">
      <TriangleAlertIcon aria-hidden="true" />
      <AlertTitle>Subscription expires soon</AlertTitle>
      <AlertDescription>Renew your subscription to keep access.</AlertDescription>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const title = canvas.getByText("Subscription expires soon");
    const description = canvas.getByText("Renew your subscription to keep access.");
    await expect(title).toBeVisible();
    await expect(description).toBeVisible();
    await expect(getComputedStyle(title).color).not.toBe("rgba(0, 0, 0, 0)");
    await expect(canvas.getByRole("alert").querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  },
};

export const RightToLeft: Story = {
  args: { dir: "rtl" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const title = canvas.getByText("Changes saved");
    const icon = canvas.getByRole("alert").querySelector("svg") as SVGElement;
    const range = canvasElement.ownerDocument.createRange();
    range.selectNodeContents(title);
    await expect(icon.getBoundingClientRect().left).toBeGreaterThan(title.getBoundingClientRect().right);
    await expect(range.getBoundingClientRect().right).toBeCloseTo(title.getBoundingClientRect().right, 0);
  },
};
export const RightToLeftAction: Story = {
  ...WithAction,
  args: { dir: "rtl" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const alert = canvas.getByRole("alert");
    const button = canvas.getByRole("button", { name: "Undo" });
    const title = canvas.getByText("Message archived");
    await expect(button.getBoundingClientRect().right).toBeLessThan(title.getBoundingClientRect().left);
    await expect(button.getBoundingClientRect().left - alert.getBoundingClientRect().left).toBeLessThan(
      alert.getBoundingClientRect().right - button.getBoundingClientRect().right,
    );
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(onUndo).toHaveBeenCalledOnce();
  },
};

const variants = ["default", "destructive", "success", "warning", "info"] as const;
const densities = ["comfortable", "compact"] as const;
const appearances = ["tint", "outline"] as const;

/** A computed CSS colour as 0-255 red, green and blue with a 0-1 alpha, whatever syntax the browser serialises it in. */
function getRgba(color: string): [number, number, number, number] {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("No canvas to resolve the colour with");
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red = 0, green = 0, blue = 0, alpha = 0] = context.getImageData(0, 0, 1, 1).data;
  return [red, green, blue, alpha / 255];
}

/** #4671: an alert in the outline appearance, its tone in the border, title, description and icon, with no fill. */
export const Outline: Story = {
  args: { appearance: "outline", variant: "success" },
  play: async ({ canvasElement }) => {
    const alert = within(canvasElement).getByRole("alert");
    const style = getComputedStyle(alert);
    await expect(alert).toHaveAttribute("data-appearance", "outline");
    await expect(getRgba(style.backgroundColor)[3]).toBe(0);
    await expect(getRgba(style.borderTopColor)).toEqual(getRgba(style.color));
  },
};

/**
 * #4671: every variant shares one weight scale. In the tint appearance each has a pale wash of its tone (at most 10%
 * opaque) behind text in that tone, so a routine success is no louder than a failure; in the outline appearance each
 * has no fill and a fully opaque border in its tone. Coloured variants colour the title, the description and the icon
 * alike; the default keeps the ordinary border and a muted description.
 */
export const TintAndOutlineScale: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-2">
      {appearances.map((appearance) =>
        variants.map((variant) => (
          <Alert key={`${appearance}-${variant}`} variant={variant} appearance={appearance} data-variant={variant}>
            <CircleAlertIcon />
            <AlertTitle>Changes saved</AlertTitle>
            <AlertDescription>Your project is up to date.</AlertDescription>
          </Alert>
        )),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const alerts = within(canvasElement).getAllByRole("alert");
    await expect(alerts).toHaveLength(appearances.length * variants.length);
    const tintAlphas: number[] = [];
    for (const alert of alerts) {
      const style = getComputedStyle(alert);
      const text = getRgba(style.color);
      const background = getRgba(style.backgroundColor);
      const border = getRgba(style.borderTopColor);
      const title = getRgba(getComputedStyle(getSlot(alert, "alert-title")).color);
      const description = getRgba(getComputedStyle(getSlot(alert, "alert-description")).color);
      const icon = getRgba(getComputedStyle(alert.querySelector("svg") as SVGElement).color);
      const isDefault = alert.dataset.variant === "default";
      await expect(title).toEqual(text);
      await expect(icon).toEqual(text);
      if (isDefault) await expect(description).not.toEqual(text);
      else await expect(description).toEqual(text);
      if (alert.dataset.appearance === "tint") {
        await expect(background[3]).toBeGreaterThan(0);
        await expect(background[3]).toBeLessThanOrEqual(0.1);
        // The wash is the text's own tone, not a neutral grey, for coloured variants. A canvas keeps a colour this
        // transparent at about 20 alpha levels, so its channels round to within 16 of the opaque tone.
        if (!isDefault) {
          await expect(Math.abs(background[0] - text[0])).toBeLessThanOrEqual(16);
          await expect(Math.abs(background[1] - text[1])).toBeLessThanOrEqual(16);
          await expect(Math.abs(background[2] - text[2])).toBeLessThanOrEqual(16);
          await expect(border[3]).toBeLessThan(1);
          tintAlphas.push(background[3]);
        }
      } else {
        await expect(background[3]).toBe(0);
        if (!isDefault) await expect(border).toEqual(text);
      }
    }
    // One scale: every coloured variant's wash has the same strength.
    await expect(Math.max(...tintAlphas) - Math.min(...tintAlphas)).toBeLessThanOrEqual(0.01);
  },
};
const wrappingDescription =
  "Your project is up to date, every pending change was written, and the next sync runs in a few minutes.";

/**
 * Where the first line of an element's text has its baseline: the top of the text's content box, which spans the font's
 * ascent and descent, plus the font's ascent.
 */
function getBaseline(element: HTMLElement): number {
  const walker = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const text = walker.nextNode();
  if (!text?.parentElement) throw new Error("The element has no text");
  const range = element.ownerDocument.createRange();
  range.setStart(text, 0);
  range.setEnd(text, 1);
  const context = element.ownerDocument.createElement("canvas").getContext("2d");
  if (!context) throw new Error("No canvas to measure the font with");
  context.font = getComputedStyle(text.parentElement).font;
  return range.getBoundingClientRect().top + context.measureText(text.textContent ?? "").fontBoundingBoxAscent;
}

function getCentre(rect: DOMRect): number {
  return rect.top + rect.height / 2;
}

function getSlot(alert: HTMLElement, slot: string): HTMLElement {
  const element = alert.querySelector<HTMLElement>(`[data-slot=${slot}]`);
  if (!element) throw new Error(`The alert has no ${slot}`);
  return element;
}

/** The vertical span of the alert's text: its title's top to its description's bottom, whichever are present. */
function getTextBlock(alert: HTMLElement): DOMRect {
  const parts = [...alert.querySelectorAll<HTMLElement>("[data-slot=alert-title], [data-slot=alert-description]")];
  const rects = parts.map((part) => part.getBoundingClientRect());
  const top = Math.min(...rects.map((rect) => rect.top));
  const bottom = Math.max(...rects.map((rect) => rect.bottom));
  return new DOMRect(0, top, 0, bottom - top);
}

/**
 * #4630: the icon is centred on the whole text block, title and description together, with a title only, a one-line
 * description and a wrapping one, in every variant and density.
 */
export const IconCentredOnText: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-2">
      {densities.map((density) =>
        variants.map((variant) => (
          <div key={`${density}-${variant}`} className="flex flex-col gap-2">
            <Alert variant={variant} density={density} data-case="title">
              <CircleAlertIcon />
              <AlertTitle>Changes saved</AlertTitle>
            </Alert>
            <Alert variant={variant} density={density} data-case="description">
              <CircleAlertIcon />
              <AlertTitle>Changes saved</AlertTitle>
              <AlertDescription>Your project is up to date.</AlertDescription>
            </Alert>
            <Alert variant={variant} density={density} data-case="wrapping">
              <CircleAlertIcon />
              <AlertTitle>Changes saved</AlertTitle>
              <AlertDescription>{wrappingDescription}</AlertDescription>
            </Alert>
          </div>
        )),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const alerts = within(canvasElement).getAllByRole("alert");
    await expect(alerts).toHaveLength(densities.length * variants.length * 3);
    for (const alert of alerts) {
      const icon = alert.querySelector("svg");
      if (!icon) throw new Error("The alert has no icon");
      const text = getTextBlock(alert);
      // The wrapping case really wraps, so the check covers a block taller than the icon's own line.
      if (alert.dataset.case === "wrapping")
        await expect(getSlot(alert, "alert-description").getBoundingClientRect().height).toBeGreaterThan(30);
      await expect(Math.abs(getCentre(icon.getBoundingClientRect()) - getCentre(text))).toBeLessThanOrEqual(1);
    }
  },
};

/**
 * #4630: an action's label shares the title's baseline, it adds no space between the title and the description, and a
 * title-only alert with an action is no taller than the action plus the alert's padding.
 */
export const ActionOnTitleBaseline: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-2">
      {densities.map((density) =>
        [true, false].map((hasAction) => (
          <div key={`${density}-${String(hasAction)}`} className="flex flex-col gap-2">
            <Alert density={density} data-case="title" data-action={hasAction}>
              <AlertTitle>Message archived</AlertTitle>
              {hasAction && (
                <AlertAction>
                  <Button size="xs">Undo</Button>
                </AlertAction>
              )}
            </Alert>
            <Alert density={density} data-case="description" data-action={hasAction}>
              <AlertTitle>Message archived</AlertTitle>
              <AlertDescription>It moved to the archive.</AlertDescription>
              {hasAction && (
                <AlertAction>
                  <Button size="xs">Undo</Button>
                </AlertAction>
              )}
            </Alert>
            <Alert density={density} data-case="wrapping" data-action={hasAction}>
              <AlertTitle>Message archived</AlertTitle>
              <AlertDescription>{wrappingDescription}</AlertDescription>
              {hasAction && (
                <AlertAction>
                  <Button size="xs">Undo</Button>
                </AlertAction>
              )}
            </Alert>
          </div>
        )),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const alerts = within(canvasElement).getAllByRole("alert");
    const gap = (alert: HTMLElement) =>
      getSlot(alert, "alert-description").getBoundingClientRect().top -
      getSlot(alert, "alert-title").getBoundingClientRect().bottom;
    for (const alert of alerts.filter((candidate) => candidate.dataset.action === "true")) {
      const title = getSlot(alert, "alert-title");
      const button = within(alert).getByRole("button", { name: "Undo" });
      await expect(Math.abs(getBaseline(button) - getBaseline(title))).toBeLessThanOrEqual(1);
      // The action sits at the end of the title's line, clear of the text.
      await expect(button.getBoundingClientRect().left).toBeGreaterThan(title.getBoundingClientRect().right);
      const twin = alerts.find(
        (candidate) =>
          candidate.dataset.action === "false" &&
          candidate.dataset.case === alert.dataset.case &&
          candidate.dataset.density === alert.dataset.density,
      );
      if (!twin) throw new Error("No alert without an action to compare with");
      if (alert.dataset.case === "title") {
        const style = getComputedStyle(alert);
        const chrome =
          Number.parseFloat(style.paddingTop) +
          Number.parseFloat(style.paddingBottom) +
          Number.parseFloat(style.borderTopWidth) +
          Number.parseFloat(style.borderBottomWidth);
        const content = Math.max(button.getBoundingClientRect().height, title.getBoundingClientRect().height);
        await expect(alert.getBoundingClientRect().height).toBeLessThanOrEqual(content + chrome + 0.5);
      } else await expect(Math.abs(gap(alert) - gap(twin))).toBeLessThanOrEqual(0.5);
    }
  },
};

const lineCounts = [1, 2, 3] as const;

function renderMessage(lines: number): ReactElement {
  return (
    <p data-message={lines}>
      {Array.from({ length: lines }, (_, line) => (
        <span key={line} className="block">
          The update failed. Line {line + 1}.
        </span>
      ))}
    </p>
  );
}

/** Ways to put a message and what to do about it into one description. `hasAction` says whether the action is there. */
const actionLayouts: Record<string, (lines: number, hasAction: boolean) => ReactElement> = {
  siblings: (lines, hasAction) => (
    <>
      {renderMessage(lines)}
      {hasAction && <Button>Retry</Button>}
    </>
  ),
  column: (lines, hasAction) => (
    <div className="flex flex-col gap-2">
      {renderMessage(lines)}
      {hasAction && <Button>Retry</Button>}
    </div>
  ),
  nested: (lines, hasAction) => (
    <div className="flex flex-col gap-4">
      <div>{renderMessage(lines)}</div>
      {hasAction && (
        <div>
          <div>
            <Button>Retry</Button>
          </div>
        </div>
      )}
    </div>
  ),
  several: (lines, hasAction) => (
    <>
      {renderMessage(lines)}
      {hasAction && (
        <>
          <Button>Retry</Button> <Button variant="outline">Dismiss</Button>
        </>
      )}
    </>
  ),
  panel: (lines, hasAction) => (
    <div className="flex flex-col gap-2">
      {renderMessage(lines)}
      {hasAction && (
        <div className="contents">
          <ul>
            <li>First change</li>
            <li>Second change</li>
          </ul>
          <Button>Review changes</Button>
          <span>Both changes stay as they are.</span>
        </div>
      )}
      {hasAction && <Button>Retry</Button>}
    </div>
  ),
  link: (lines, hasAction) => (
    <>
      {renderMessage(lines)}
      {hasAction && <ButtonLink href="#details">Show details</ButtonLink>}
    </>
  ),
};

const iconFollowsMessage: NonNullable<Story["play"]> = async ({ canvasElement }) => {
  const alerts = within(canvasElement).getAllByRole("alert");
  await expect(alerts).toHaveLength(densities.length * Object.keys(actionLayouts).length * lineCounts.length * 2 * 2);
  for (const alert of alerts) {
    const name = `${alert.dataset.layout}, ${alert.dataset.case}, ${alert.dataset.density}`;
    const icon = (alert.querySelector("svg") as SVGElement).getBoundingClientRect();
    const message = alert.querySelector<HTMLElement>("[data-message]");
    if (!message) throw new Error("The alert has no message");
    const messageRect = message.getBoundingClientRect();
    const lineHeight = Number.parseFloat(getComputedStyle(message).lineHeight);
    await expect(Math.round(messageRect.height / lineHeight)).toBe(Number(message.dataset.message));
    const title = alert.querySelector("[data-slot=alert-title]");
    const top = (title ?? message).getBoundingClientRect().top;
    const offset = Math.abs(getCentre(icon) - (top + messageRect.bottom) / 2);
    await expect(offset, name).toBeLessThanOrEqual(1);
    // The icon keeps its column, as far from the text as in any alert.
    await expect(messageRect.left - icon.right, name).toBeCloseTo(8, 0);
    for (const action of alert.querySelectorAll("[data-slot=button], [data-slot=button-link]"))
      await expect(icon.bottom, name).toBeLessThanOrEqual(action.getBoundingClientRect().top);
  }
};

/**
 * In a description that holds an action, the icon is centred on the text above the action, with a title and without,
 * for one, two and three lines and however the two are nested. Without an action it is centred on the whole text.
 */
export const IconCentredOnMessageLight: Story = {
  globals: { theme: "light" },
  render: () => (
    <div className="flex flex-col gap-2">
      {densities.flatMap((density) =>
        Object.entries(actionLayouts).flatMap(([layout, renderLayout]) =>
          [true, false].flatMap((hasTitle) =>
            [true, false].flatMap((hasAction) =>
              lineCounts.map((lines) => (
                <Alert
                  key={`${density}-${layout}-${String(hasTitle)}-${String(hasAction)}-${lines}`}
                  variant="destructive"
                  density={density}
                  data-layout={layout}
                  data-case={`${lines} lines, ${hasTitle ? "title" : "no title"}, ${hasAction ? "action" : "no action"}`}
                >
                  <CircleAlertIcon aria-hidden="true" />
                  {hasTitle && <AlertTitle>Update failed</AlertTitle>}
                  <AlertDescription>{renderLayout(lines, hasAction)}</AlertDescription>
                </Alert>
              )),
            ),
          ),
        ),
      )}
    </div>
  ),
  play: iconFollowsMessage,
};
export const IconCentredOnMessageDark: Story = { ...IconCentredOnMessageLight, globals: { theme: "dark" } };

/**
 * Text that stands directly beside an action has no box of its own to centre on, so the icon is centred on the first
 * line. A button inside a paragraph is part of the text and leaves the icon centred on it.
 */
export const IconBesideInlineAction: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-2">
      <Alert variant="destructive" data-case="bare">
        <CircleAlertIcon aria-hidden="true" />
        <AlertDescription>
          The update failed.
          <Button fullWidth>Retry</Button>
        </AlertDescription>
      </Alert>
      <Alert variant="destructive" data-case="paragraph">
        <CircleAlertIcon aria-hidden="true" />
        <AlertDescription>
          <p>
            The update failed because the server did not answer in time. Check the connection and{" "}
            <Button variant="link">try again</Button> when it is back.
          </p>
        </AlertDescription>
      </Alert>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const alerts = within(canvasElement).getAllByRole("alert");
    await expect(alerts).toHaveLength(2);
    for (const alert of alerts) {
      const icon = getCentre((alert.querySelector("svg") as SVGElement).getBoundingClientRect());
      const description = getSlot(alert, "alert-description").getBoundingClientRect();
      const lineHeight = Number.parseFloat(getComputedStyle(getSlot(alert, "alert-description")).lineHeight);
      const expected = alert.dataset.case === "bare" ? description.top + lineHeight / 2 : getCentre(description);
      await expect(description.height).toBeGreaterThan(lineHeight * 1.5);
      await expect(Math.abs(icon - expected), alert.dataset.case).toBeLessThanOrEqual(1);
    }
  },
};
