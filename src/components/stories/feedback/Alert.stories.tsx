import type { ReactElement } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CircleAlertIcon, DownloadIcon, TriangleAlertIcon } from "lucide-react";
import { expect, fn, userEvent, within } from "storybook/test";
import { Alert, AlertAction, AlertActions, AlertDescription, AlertTitle } from "../../Alert";
import { Button } from "../../Button";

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

/** An alert in the outline appearance, its tone in the border, title, description and icon, with no fill. */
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
 * Every variant shares one weight scale. In the tint appearance each has an opaque pale wash of its tone (at most 10%
 * of it) behind text in that tone, so a routine success is no louder than a failure; in the outline appearance each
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
    const card = getRgba(getComputedStyle(canvasElement).getPropertyValue("--card"));
    const tintShares: number[] = [];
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
        // Opaque, so the surface behind the alert never changes the contrast of its text.
        await expect(background[3]).toBe(1);
        if (!isDefault) {
          // How far each channel has moved from the card colour towards the tone; the same share in all of them means
          // the wash is the text's own tone, not a neutral grey. Channels where the two are close round too coarsely.
          const shares = [0, 1, 2]
            .filter((channel) => Math.abs(text[channel] - card[channel]) > 60)
            .map((channel) => (background[channel] - card[channel]) / (text[channel] - card[channel]));
          await expect(shares.length).toBeGreaterThan(0);
          for (const share of shares) {
            await expect(share).toBeGreaterThan(0.05);
            await expect(share).toBeLessThanOrEqual(0.1);
          }
          await expect(border[3]).toBeLessThan(1);
          tintShares.push(...shares);
        }
      } else {
        await expect(background[3]).toBe(0);
        if (!isDefault) await expect(border).toEqual(text);
      }
    }
    // One scale: every coloured variant's wash has the same strength.
    await expect(Math.max(...tintShares) - Math.min(...tintShares)).toBeLessThanOrEqual(0.02);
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
 * The icon is centred on the whole text block, title and description together, with a title only, a one-line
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
 * An action's label shares the title's baseline, it adds no space between the title and the description, and a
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

const allDensities = ["compact", "comfortable", "desktop", "touch"] as const;

/**
 * On a phone, an action taller than the title's line never covers the text beside or below it, at every density, with
 * an icon or without, with a title or without.
 */
export const ActionClearOfText: Story = {
  render: () => (
    <div className="flex w-[342px] flex-col gap-2">
      {allDensities.flatMap((density) =>
        [true, false].flatMap((hasIcon) =>
          [true, false].map((hasTitle) => (
            <Alert
              key={`${density}-${hasIcon}-${hasTitle}`}
              density={density}
              data-case={`${density}, icon ${hasIcon}, title ${hasTitle}`}
            >
              {hasIcon && <CircleAlertIcon aria-hidden="true" />}
              {hasTitle && <AlertTitle>Install the app</AlertTitle>}
              <AlertDescription>Add this page to your home screen for one-tap access.</AlertDescription>
              <AlertAction>
                <Button size="sm">
                  <DownloadIcon />
                  Install
                </Button>
              </AlertAction>
            </Alert>
          )),
        ),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const alerts = within(canvasElement).getAllByRole("alert");
    await expect(alerts).toHaveLength(allDensities.length * 4);
    for (const alert of alerts) {
      const button = within(alert).getByRole("button", { name: "Install" }).getBoundingClientRect();
      const bounds = alert.getBoundingClientRect();
      await expect(button.right, alert.dataset.case).toBeLessThanOrEqual(bounds.right);
      const range = canvasElement.ownerDocument.createRange();
      for (const text of alert.querySelectorAll("[data-slot=alert-title], [data-slot=alert-description]")) {
        range.selectNodeContents(text);
        for (const line of range.getClientRects()) {
          const isApart =
            line.right <= button.left ||
            line.left >= button.right ||
            line.bottom <= button.top ||
            line.top >= button.bottom;
          await expect(isApart, `${alert.dataset.case}: ${text.textContent}`).toBe(true);
        }
      }
    }
    for (const alert of alerts) {
      const icon = alert.querySelector(":scope > svg")?.getBoundingClientRect();
      if (icon) await expect(Math.abs(getCentre(icon) - getCentre(getTextBlock(alert)))).toBeLessThanOrEqual(1);
    }
  },
};

const lineCounts = [1, 2, 3] as const;
const directions = ["ltr", "rtl"] as const;

function renderLines(lines: number): ReactElement {
  return (
    <>
      {Array.from({ length: lines }, (_, line) => (
        <span key={line} className="block">
          Line {line + 1} of it.
        </span>
      ))}
    </>
  );
}

function getChild(alert: HTMLElement, slot: string): HTMLElement | null {
  return alert.querySelector<HTMLElement>(`:scope > [data-slot=${slot}]`);
}

/** The alert's own title and description, without those of an alert nested in it. */
function getOwnText(alert: HTMLElement): DOMRect[] {
  return [getChild(alert, "alert-title"), getChild(alert, "alert-description")].flatMap((part) =>
    part ? [part.getBoundingClientRect()] : [],
  );
}

/**
 * The icon is centred on the alert's own title and description and 8px from them, and the actions stand below the text,
 * from the text's start to the alert's inside edge.
 */
async function expectActionsBelowText(alert: HTMLElement): Promise<void> {
  const name = alert.dataset.case;
  const icon = alert.querySelector(":scope > svg")?.getBoundingClientRect();
  const actions = getChild(alert, "alert-actions")?.getBoundingClientRect();
  if (!icon || !actions) throw new Error(`The alert has no icon or no actions: ${name}`);
  const text = getOwnText(alert);
  const top = Math.min(...text.map((rect) => rect.top));
  const bottom = Math.max(...text.map((rect) => rect.bottom));
  await expect(Math.abs(getCentre(icon) - (top + bottom) / 2), name).toBeLessThanOrEqual(1);
  await expect(actions.top, name).toBeGreaterThan(bottom);
  const isRtl = getComputedStyle(alert).direction === "rtl";
  const bounds = alert.getBoundingClientRect();
  for (const rect of [...text, actions]) {
    await expect(isRtl ? icon.left - rect.right : rect.left - icon.right, name).toBeCloseTo(8, 0);
    await expect(rect.left, name).toBeGreaterThanOrEqual(bounds.left);
    await expect(rect.right, name).toBeLessThanOrEqual(bounds.right);
  }
  const controls = alert.querySelectorAll(":scope > [data-slot=alert-actions] [data-slot=button]");
  await expect(controls.length, name).toBeGreaterThan(0);
  for (const control of controls) {
    const rect = control.getBoundingClientRect();
    await expect(rect.left, name).toBeGreaterThanOrEqual(actions.left - 0.5);
    await expect(rect.right, name).toBeLessThanOrEqual(actions.right + 0.5);
  }
}

const onRetry = fn();

/** Actions that follow the message go in `AlertActions`, a row below the text that leaves the icon beside the text. */
export const WithActions: Story = {
  args: { variant: "destructive" },
  render: (args) => (
    <Alert {...args}>
      <CircleAlertIcon aria-hidden="true" />
      <AlertTitle>Changes not saved</AlertTitle>
      <AlertDescription>The server did not answer. Check the connection, then save again.</AlertDescription>
      <AlertActions>
        <Button size="sm" variant="outline" onClick={onRetry}>
          Save again
        </Button>
        <Button size="sm" variant="ghost">
          Discard changes
        </Button>
      </AlertActions>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    const alert = within(canvasElement).getByRole("alert");
    await expectActionsBelowText(alert);
    await userEvent.click(within(alert).getByRole("button", { name: "Save again" }));
    await expect(onRetry).toHaveBeenCalledOnce();
  },
};

/**
 * With an `AlertActions` row the icon stays centred on the title and the description, for one, two and three lines, with
 * a title or without, with an `AlertAction` or without, in both directions and densities.
 */
export const ActionsBelowText: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-2">
      {directions.flatMap((dir) =>
        densities.flatMap((density) =>
          lineCounts.flatMap((lines) =>
            [true, false].flatMap((hasTitle) =>
              [true, false].map((hasAction) => {
                const name = `${dir}, ${density}, ${lines} lines, title ${hasTitle}, action ${hasAction}`;
                return (
                  <Alert key={name} dir={dir} density={density} variant="destructive" data-case={name}>
                    <CircleAlertIcon aria-hidden="true" />
                    {hasTitle && <AlertTitle>Update failed</AlertTitle>}
                    <AlertDescription data-lines={lines}>{renderLines(lines)}</AlertDescription>
                    {hasAction && (
                      <AlertAction>
                        <Button size="xs">Dismiss</Button>
                      </AlertAction>
                    )}
                    <AlertActions>
                      <Button>Retry</Button>
                    </AlertActions>
                  </Alert>
                );
              }),
            ),
          ),
        ),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const alerts = within(canvasElement).getAllByRole("alert");
    await expect(alerts).toHaveLength(48);
    for (const alert of alerts) {
      await expectActionsBelowText(alert);
      const description = getSlot(alert, "alert-description");
      const lineHeight = Number.parseFloat(getComputedStyle(description).lineHeight);
      await expect(Math.round(description.getBoundingClientRect().height / lineHeight)).toBe(
        Number(description.dataset.lines),
      );
    }
  },
};

/** Every variant and appearance places the actions alike, and the row adds nothing above itself. */
export const ActionsInEveryVariant: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-2">
      {appearances.flatMap((appearance) =>
        variants.flatMap((variant) =>
          [true, false].flatMap((hasTitle) =>
            [true, false].map((hasActions) => (
              <Alert
                key={`${appearance}-${variant}-${hasTitle}-${hasActions}`}
                appearance={appearance}
                variant={variant}
                data-case={`${appearance}, ${variant}, title ${hasTitle}`}
                data-actions={hasActions}
              >
                <CircleAlertIcon aria-hidden="true" />
                {hasTitle && <AlertTitle>Changes saved</AlertTitle>}
                <AlertDescription>{wrappingDescription}</AlertDescription>
                {hasActions && (
                  <AlertActions>
                    <Button variant="outline">Show changes</Button>
                  </AlertActions>
                )}
              </Alert>
            )),
          ),
        ),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const alerts = within(canvasElement).getAllByRole("alert");
    const withActions = alerts.filter((alert) => alert.dataset.actions === "true");
    await expect(withActions).toHaveLength(appearances.length * variants.length * 2);
    const offsets = (alert: HTMLElement) => {
      const bounds = alert.getBoundingClientRect();
      const icon = (alert.querySelector("svg") as SVGElement).getBoundingClientRect();
      const parts = [icon, ...getOwnText(alert)];
      return parts.flatMap((rect) => [rect.left - bounds.left, rect.top - bounds.top, rect.width, rect.height]);
    };
    for (const alert of withActions) {
      await expectActionsBelowText(alert);
      const twin = alerts.find(
        (candidate) => candidate.dataset.actions === "false" && candidate.dataset.case === alert.dataset.case,
      );
      if (!twin) throw new Error("No alert without actions to compare with");
      const expected = offsets(twin);
      for (const [index, offset] of offsets(alert).entries())
        await expect(Math.abs(offset - expected[index]), alert.dataset.case).toBeLessThanOrEqual(0.1);
    }
  },
};

/** In a 240px column the message and the actions wrap, and the icon stays centred on the message. */
export const ActionsInNarrowAlert: Story = {
  render: () => (
    <div className="flex w-60 flex-col gap-2">
      {directions.flatMap((dir) =>
        [true, false].map((hasTitle) => (
          <Alert
            key={`${dir}-${hasTitle}`}
            dir={dir}
            variant="destructive"
            data-case={`${dir}, title ${String(hasTitle)}`}
          >
            <CircleAlertIcon aria-hidden="true" />
            {hasTitle && <AlertTitle>Update failed</AlertTitle>}
            <AlertDescription>{wrappingDescription}</AlertDescription>
            <AlertActions>
              <Button>Check again</Button>
              <Button variant="outline">Show all changes</Button>
            </AlertActions>
          </Alert>
        )),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const alerts = within(canvasElement).getAllByRole("alert");
    await expect(alerts).toHaveLength(4);
    for (const alert of alerts) {
      await expectActionsBelowText(alert);
      const description = getSlot(alert, "alert-description");
      const lineHeight = Number.parseFloat(getComputedStyle(description).lineHeight);
      await expect(description.getBoundingClientRect().height / lineHeight).toBeGreaterThan(3.5);
      const first = within(alert).getByRole("button", { name: "Check again" }).getBoundingClientRect();
      const second = within(alert).getByRole("button", { name: "Show all changes" }).getBoundingClientRect();
      await expect(second.top).toBeGreaterThanOrEqual(first.bottom);
    }
  },
};

/** An alert inside another alert's description neither moves the outer icon nor takes its own columns from it. */
export const ActionsInNestedAlerts: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-2">
      <Alert variant="destructive" data-case="outer actions">
        <CircleAlertIcon aria-hidden="true" />
        <AlertDescription>
          <p>The import stopped.</p>
          <Alert variant="warning" appearance="outline" data-case="inner text">
            <TriangleAlertIcon aria-hidden="true" />
            <AlertTitle>Two files are missing</AlertTitle>
            <AlertDescription>They moved after the import started.</AlertDescription>
            <AlertAction>
              <Button size="xs">Show</Button>
            </AlertAction>
          </Alert>
        </AlertDescription>
        <AlertActions>
          <Button>Import again</Button>
        </AlertActions>
      </Alert>
      <Alert variant="warning" data-case="outer text">
        <TriangleAlertIcon aria-hidden="true" />
        <AlertDescription>
          <p>The import stopped.</p>
          <Alert variant="destructive" appearance="outline" data-case="inner actions">
            <CircleAlertIcon aria-hidden="true" />
            <AlertTitle>Two files are missing</AlertTitle>
            <AlertDescription>They moved after the import started.</AlertDescription>
            <AlertActions>
              <Button>Find files</Button>
            </AlertActions>
          </Alert>
        </AlertDescription>
      </Alert>
      <Alert variant="destructive" data-case="both actions">
        <CircleAlertIcon aria-hidden="true" />
        <AlertTitle>The import stopped</AlertTitle>
        <AlertDescription>
          <Alert variant="warning" appearance="outline" data-case="inner actions without an icon">
            <AlertTitle>Two files are missing</AlertTitle>
            <AlertDescription>They moved after the import started.</AlertDescription>
            <AlertActions>
              <Button>Find files</Button>
            </AlertActions>
          </Alert>
        </AlertDescription>
        <AlertActions>
          <Button>Import again</Button>
        </AlertActions>
      </Alert>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const getCase = (name: string): HTMLElement => {
      const alert = canvasElement.querySelector<HTMLElement>(`[data-case="${name}"]`);
      if (!alert) throw new Error(`No alert: ${name}`);
      return alert;
    };
    await expectActionsBelowText(getCase("outer actions"));
    await expectActionsBelowText(getCase("inner actions"));
    await expectActionsBelowText(getCase("both actions"));
    const iconless = getCase("inner actions without an icon");
    const bounds = iconless.getBoundingClientRect();
    const inset =
      Number.parseFloat(getComputedStyle(iconless).paddingLeft) +
      Number.parseFloat(getComputedStyle(iconless).borderLeftWidth);
    const actions = getChild(iconless, "alert-actions");
    if (!actions) throw new Error("The nested alert has no actions");
    for (const rect of [...getOwnText(iconless), actions.getBoundingClientRect()]) {
      await expect(rect.left - bounds.left).toBeCloseTo(inset, 0);
      await expect(bounds.right - rect.right).toBeCloseTo(inset, 0);
    }
    // The outer alert without actions keeps its icon centred on its own text.
    const outer = getCase("outer text");
    const icon = (outer.querySelector(":scope > svg") as SVGElement).getBoundingClientRect();
    const [text] = getOwnText(outer);
    await expect(Math.abs(getCentre(icon) - getCentre(text))).toBeLessThanOrEqual(1.5);
  },
};

/** How wide the widest rendered line of an element's text is. */
function getWidestLineWidth(element: HTMLElement): number {
  const range = document.createRange();
  range.selectNodeContents(element);
  const widths = Array.from(range.getClientRects(), (rect) => rect.width);
  if (widths.length === 0) throw new Error("The element renders no text");
  return Math.max(...widths);
}

/** On a phone, every paragraph of a description fills the same text width instead of balancing its lines shorter. */
export const ParagraphsShareTextWidthOnPhone: Story = {
  parameters: {
    viewport: {
      defaultViewport: "phone",
      options: { phone: { name: "Phone", type: "mobile", styles: { width: "390px", height: "844px" } } },
    },
  },
  render: () => (
    <Alert variant="warning">
      <TriangleAlertIcon aria-hidden="true" />
      <AlertTitle>Recognition is not set up</AlertTitle>
      <AlertDescription>
        <p>{wrappingDescription}</p>
        <p>Set the provider and its credentials on the server.</p>
      </AlertDescription>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    const description = getSlot(within(canvasElement).getByRole("alert"), "alert-description");
    const width = description.getBoundingClientRect().width;
    const paragraphs = Array.from(description.querySelectorAll<HTMLElement>("p"));
    await expect(paragraphs).toHaveLength(2);
    for (const paragraph of paragraphs) {
      const lineHeight = Number.parseFloat(getComputedStyle(paragraph).lineHeight);
      await expect(paragraph.getBoundingClientRect().height / lineHeight).toBeGreaterThan(1.5);
      await expect(getWidestLineWidth(paragraph)).toBeGreaterThan(width * 0.75);
    }
  },
};
