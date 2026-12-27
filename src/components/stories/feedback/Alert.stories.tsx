import type { ReactElement } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import {
  CheckIcon,
  CircleAlertIcon,
  DownloadIcon,
  EyeIcon,
  RotateCcwIcon,
  SearchIcon,
  Trash2Icon,
  TriangleAlertIcon,
  Undo2Icon,
  XIcon,
} from "lucide-react";
import { expect, fn, userEvent, within } from "storybook/test";
import { Alert, AlertAction, AlertActions, AlertDescription, AlertTitle } from "../../Alert";
import { Button } from "../../Button";
import { getOffsetFromFirstLine } from "../geometry";

const meta: Meta<typeof Alert> = {
  title: "@alexgorbatchev/shadcn/components/feedback/Alert",
  component: Alert,
  tags: ["autodocs", "test"],
  argTypes: {
    variant: { control: "select", options: ["default", "destructive", "success", "warning", "info"] },
    appearance: { control: "select", options: ["tint", "outline", "solid"] },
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
  render: (args) => (
    <Alert {...args}>
      <CircleAlertIcon />
      <AlertTitle>Changes not saved</AlertTitle>
      <AlertDescription>The connection dropped. Try again.</AlertDescription>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    const alert = within(canvasElement).getByRole("alert");
    await expect(alert).toHaveTextContent("Changes not savedThe connection dropped. Try again.");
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
          <Undo2Icon data-icon="inline-start" />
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
  args: { dir: "rtl", lang: "ar" },
  render: (args) => (
    <Alert {...args}>
      <CircleAlertIcon aria-hidden="true" />
      <AlertTitle>تم حفظ التغييرات</AlertTitle>
      <AlertDescription>مشروعك محدّث.</AlertDescription>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const title = canvas.getByText("تم حفظ التغييرات");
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
const allDensities = ["compact", "comfortable", "desktop", "touch"] as const;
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
 * An alert in the solid appearance is filled with its tone, so a critical failure outranks the warnings listed with it.
 * Its title, description, icon and links all take the colour that reads on that fill.
 */
export const Solid: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-2">
      <Alert variant="destructive" appearance="solid">
        <CircleAlertIcon />
        <AlertTitle>The database is down</AlertTitle>
        <AlertDescription>
          No writes since 09:14. <a href="#incident">Open the incident</a>
        </AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Disk space is low</AlertTitle>
        <AlertDescription>12% is left on the backup volume.</AlertDescription>
      </Alert>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [critical, warning] = within(canvasElement).getAllByRole("alert");
    const style = getComputedStyle(critical);
    const { style: probe } = canvasElement.appendChild(document.createElement("i"));
    probe.color = "var(--destructive)";
    probe.backgroundColor = "var(--destructive-foreground)";
    const tokens = getComputedStyle(canvasElement.lastElementChild as HTMLElement);
    await expect(getRgba(style.backgroundColor)).toEqual(getRgba(tokens.color));
    await expect(getRgba(style.color)).toEqual(getRgba(tokens.backgroundColor));
    canvasElement.lastElementChild?.remove();
    await expect(getRgba(style.backgroundColor)).not.toEqual(getRgba(getComputedStyle(warning).backgroundColor));
    for (const part of critical.querySelectorAll("svg, a, [data-slot=alert-title], [data-slot=alert-description]"))
      await expect(getComputedStyle(part).color).toBe(style.color);
  },
};

/** Every variant also has a solid fill, each with the text colour made for that fill. */
export const SolidVariants: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-2">
      {variants.map((variant) => (
        <Alert key={variant} variant={variant} appearance="solid">
          <CircleAlertIcon />
          <AlertTitle>Changes saved</AlertTitle>
          <AlertDescription>Your project is up to date.</AlertDescription>
        </Alert>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const alerts = within(canvasElement).getAllByRole("alert");
    const fills = alerts.map((alert) => getComputedStyle(alert).backgroundColor);
    await expect(new Set(fills).size).toBe(variants.length);
    for (const alert of alerts) {
      await expect(getRgba(getComputedStyle(alert).backgroundColor)[3]).toBe(1);
      await expect(getComputedStyle(getSlot(alert, "alert-description")).color).toBe(getComputedStyle(alert).color);
    }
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

function getSlot(alert: HTMLElement, slot: string): HTMLElement {
  const element = alert.querySelector<HTMLElement>(`[data-slot=${slot}]`);
  if (!element) throw new Error(`The alert has no ${slot}`);
  return element;
}

/** How far the icon is from the first line of the alert's own text: of its title, or of its description without one. */
function getIconOffset(alert: HTMLElement): number {
  const icon = alert.querySelector(":scope > svg");
  const text = getChild(alert, "alert-title") ?? getChild(alert, "alert-description");
  if (!icon || !text) throw new Error("The alert has no icon or no text");
  return getOffsetFromFirstLine(icon, text);
}

/**
 * The icon is centred on the first line of the text, whatever follows it: with a title only, a one-line description and
 * a wrapping one, in every variant and density.
 */
export const IconCentredOnText: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-2">
      {allDensities.map((density) =>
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
    await expect(alerts).toHaveLength(allDensities.length * variants.length * 3);
    for (const alert of alerts) {
      // The wrapping case really wraps, so the check covers a text taller than the icon's own line.
      if (alert.dataset.case === "wrapping")
        await expect(getSlot(alert, "alert-description").getBoundingClientRect().height).toBeGreaterThan(30);
      await expect(getIconOffset(alert), `${alert.dataset.density}, ${alert.dataset.case}`).toBeLessThanOrEqual(1);
    }
  },
};

/**
 * An action's label shares the title's baseline, it adds no space between the title and the description, and a
 * title-only alert with an action is no taller than the action plus the alert's padding.
 */
export const ActionOnTitleBaseline: Story = {
  render: () => (
    <div className="flex w-96 max-w-full flex-col gap-2">
      {densities.map((density) =>
        [true, false].map((hasAction) => (
          <div key={`${density}-${String(hasAction)}`} className="flex flex-col gap-2">
            <Alert density={density} data-case="title" data-action={hasAction}>
              <AlertTitle>Message archived</AlertTitle>
              {hasAction && (
                <AlertAction>
                  <Button size="xs">
                    <Undo2Icon data-icon="inline-start" />
                    Undo
                  </Button>
                </AlertAction>
              )}
            </Alert>
            <Alert density={density} data-case="description" data-action={hasAction}>
              <AlertTitle>Message archived</AlertTitle>
              <AlertDescription>It moved to the archive.</AlertDescription>
              {hasAction && (
                <AlertAction>
                  <Button size="xs">
                    <Undo2Icon data-icon="inline-start" />
                    Undo
                  </Button>
                </AlertAction>
              )}
            </Alert>
            <Alert density={density} data-case="wrapping" data-action={hasAction}>
              <AlertTitle>Message archived</AlertTitle>
              <AlertDescription>{wrappingDescription}</AlertDescription>
              {hasAction && (
                <AlertAction>
                  <Button size="xs">
                    <Undo2Icon data-icon="inline-start" />
                    Undo
                  </Button>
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
      if (alert.querySelector(":scope > svg"))
        await expect(getIconOffset(alert), alert.dataset.case).toBeLessThanOrEqual(1);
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
 * The icon is centred on the first line of the alert's own text and 8px from the text, and the actions stand below it,
 * from the text's start to the alert's inside edge.
 */
async function expectActionsBelowText(alert: HTMLElement): Promise<void> {
  const name = alert.dataset.case;
  const icon = alert.querySelector(":scope > svg")?.getBoundingClientRect();
  const actions = getChild(alert, "alert-actions")?.getBoundingClientRect();
  if (!icon || !actions) throw new Error(`The alert has no icon or no actions: ${name}`);
  const text = getOwnText(alert);
  const bottom = Math.max(...text.map((rect) => rect.bottom));
  await expect(getIconOffset(alert), name).toBeLessThanOrEqual(1);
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
          <CheckIcon data-icon="inline-start" />
          Save again
        </Button>
        <Button size="sm" variant="ghost">
          <Trash2Icon data-icon="inline-start" />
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
 * With an `AlertActions` row the icon stays on the first line of the text, for one, two and three lines, with a title or without, with an `AlertAction` or without, in both directions and densities.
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
                        <Button size="xs">
                          <XIcon data-icon="inline-start" />
                          Dismiss
                        </Button>
                      </AlertAction>
                    )}
                    <AlertActions>
                      <Button>
                        <RotateCcwIcon data-icon="inline-start" />
                        Retry
                      </Button>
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
                    <Button variant="outline">
                      <EyeIcon data-icon="inline-start" />
                      Show changes
                    </Button>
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

/** In a 240px column the message and the actions wrap, and the icon stays on the first line of the message. */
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
              <Button>
                <RotateCcwIcon data-icon="inline-start" />
                Check again
              </Button>
              <Button variant="outline">
                <EyeIcon data-icon="inline-start" />
                Show all changes
              </Button>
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
    <div className="flex w-96 max-w-full flex-col gap-2">
      <Alert variant="destructive" data-case="outer actions">
        <CircleAlertIcon aria-hidden="true" />
        <AlertDescription>
          <p>The import stopped.</p>
          <Alert variant="warning" appearance="outline" data-case="inner text">
            <TriangleAlertIcon aria-hidden="true" />
            <AlertTitle>Two files are missing</AlertTitle>
            <AlertDescription>They moved after the import started.</AlertDescription>
            <AlertAction>
              <Button size="xs">
                <EyeIcon data-icon="inline-start" />
                Show
              </Button>
            </AlertAction>
          </Alert>
        </AlertDescription>
        <AlertActions>
          <Button>
            <RotateCcwIcon data-icon="inline-start" />
            Import again
          </Button>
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
              <Button>
                <SearchIcon data-icon="inline-start" />
                Find files
              </Button>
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
              <Button>
                <SearchIcon data-icon="inline-start" />
                Find files
              </Button>
            </AlertActions>
          </Alert>
        </AlertDescription>
        <AlertActions>
          <Button>
            <RotateCcwIcon data-icon="inline-start" />
            Import again
          </Button>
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
    // The outer alert without actions keeps its icon on the first line of its own text.
    const outer = getCase("outer text");
    await expect(getIconOffset(outer)).toBeLessThanOrEqual(1);
  },
};

/**
 * An alert nested in another's description keeps its own layout: without an icon its text starts at its own padding,
 * and its action stays inside it. The outer alert keeps the icon, title and columns it has without the nested one.
 */
export const NestedAlertKeepsLayout: Story = {
  render: () => (
    <div className="flex w-96 max-w-full flex-col gap-2">
      <Alert data-case="reference">
        <CircleAlertIcon aria-hidden="true" className="size-8" />
        <AlertDescription>The import stopped.</AlertDescription>
      </Alert>
      <Alert data-case="outer">
        <CircleAlertIcon aria-hidden="true" className="size-8" />
        <AlertDescription>
          <p>The import stopped.</p>
          <Alert variant="warning" appearance="outline" data-case="inner">
            <AlertTitle>Two files are missing</AlertTitle>
            <AlertDescription>They moved after the import started.</AlertDescription>
            <AlertAction>
              <Button size="xs">
                <EyeIcon data-icon="inline-start" />
                Show
              </Button>
            </AlertAction>
          </Alert>
        </AlertDescription>
      </Alert>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const getCase = (name: string): HTMLElement => {
      const alert = canvasElement.querySelector<HTMLElement>(`[data-case="${name}"]`);
      if (!alert) throw new Error(`No alert: ${name}`);
      return alert;
    };
    const measureOuter = (alert: HTMLElement): number[] => {
      const bounds = alert.getBoundingClientRect();
      const icon = alert.querySelector(":scope > svg")?.getBoundingClientRect();
      const description = getChild(alert, "alert-description")?.getBoundingClientRect();
      if (!icon || !description) throw new Error("The alert has no icon or no description");
      return [
        icon.left - bounds.left,
        icon.top - bounds.top,
        description.left - bounds.left,
        description.top - bounds.top,
        bounds.right - description.right,
      ].map((value) => Math.round(value * 10) / 10);
    };
    await expect(measureOuter(getCase("outer"))).toEqual(measureOuter(getCase("reference")));

    const inner = getCase("inner");
    const { paddingLeft, borderLeftWidth } = getComputedStyle(inner);
    const inset = Number.parseFloat(paddingLeft) + Number.parseFloat(borderLeftWidth);
    for (const slot of ["alert-title", "alert-description"]) {
      const offset = getSlot(inner, slot).getBoundingClientRect().left - inner.getBoundingClientRect().left;
      await expect(offset).toBeCloseTo(inset, 0);
    }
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
  globals: { viewport: { value: "phone", isRotated: false } },
  render: () => (
    <Alert variant="warning">
      <TriangleAlertIcon aria-hidden="true" />
      <AlertTitle>Recognition is not set up</AlertTitle>
      <AlertDescription>
        <p>{wrappingDescription}</p>
        <p>Set the provider and its credentials on the server, then restart it.</p>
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
