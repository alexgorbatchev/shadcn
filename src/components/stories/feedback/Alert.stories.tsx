import type { Meta, StoryObj } from "@storybook/react-vite";
import { CircleAlertIcon, TriangleAlertIcon } from "lucide-react";
import { expect, fn, userEvent, within } from "storybook/test";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "../../Alert";
import { Button } from "../../Button";

const meta: Meta<typeof Alert> = {
  title: "@alexgorbatchev/shadcn/components/feedback/Alert",
  component: Alert,
  tags: ["autodocs", "test"],
  argTypes: { variant: { control: "select", options: ["default", "destructive", "success", "warning", "info"] } },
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
