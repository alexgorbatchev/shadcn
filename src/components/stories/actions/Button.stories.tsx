import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { Button, buttonVariants } from "../../Button";
import { expect, fn, waitFor, within } from "storybook/test";

import {
  ArrowRightIcon,
  BookmarkIcon,
  CheckIcon,
  CommandIcon,
  CornerDownLeftIcon,
  FocusIcon,
  ImportIcon,
  LockOpenIcon,
  LogInIcon,
  RefreshCwIcon,
  SaveIcon,
  ScanTextIcon,
  SendIcon,
  XIcon,
} from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../Collapsible";
import { Alert, AlertDescription } from "../../Alert";
import { Kbd } from "../../Kbd";
import { Input } from "../../Input";
import { IconText } from "../../IconText";
import {
  boundaryContrast,
  focusIndicatorContrasts,
  minimumBoundaryContrast,
} from "../../../../.storybook/controlBoundary";
import { useState, type ReactElement, type FormEvent, type ComponentProps } from "react";

const disabledReason = "Close the editor before importing tracks.";
const submitted = fn((event: FormEvent<HTMLFormElement>) => event.preventDefault());

function DisabledReasonForm({ onClick }: Pick<ComponentProps<typeof Button>, "onClick">): ReactElement {
  const [isProtected, setProtected] = useState(true);
  return (
    <form onSubmit={submitted} className="flex flex-col gap-control-gap">
      <p id="import-guidance">Choose audio files to import.</p>
      <div className="flex flex-wrap gap-3">
        <Button
          type="submit"
          disabledReason={isProtected ? disabledReason : undefined}
          aria-describedby="import-guidance"
          onClick={onClick}
        >
          <ImportIcon aria-hidden="true" data-icon="inline-start" />
          Import tracks
        </Button>
        <Button type="button" onClick={() => setProtected(false)}>
          <LockOpenIcon aria-hidden="true" data-icon="inline-start" />
          Enable import
        </Button>
      </div>
    </form>
  );
}

const meta: Meta<typeof Button> = {
  title: "@alexgorbatchev/shadcn/components/actions/Button",
  component: Button,
  tags: ["autodocs", "test"],
  args: { children: "Save changes", onClick: fn() },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "outline",
        "secondary",
        "ghost",
        "plain",
        "destructive",
        "success",
        "warning",
        "link",
        "pad",
      ],
    },
    size: {
      control: "select",
      options: ["default", "content", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
    },
    density: { control: "select", options: ["compact", "comfortable"] },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  render: (args) => (
    <Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start" />
      {args.children}
    </Button>
  ),
  tags: ["visual"],
  play: async ({ canvasElement, args, userEvent }) => {
    const button = within(canvasElement).getByRole("button");
    await expect(getComputedStyle(button).cursor).toBe("pointer");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await userEvent.keyboard(" {Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(3);
  },
};
export const HoverPrimaryLight: Story = {
  render: Default.render,
  globals: { theme: "light", density: "comfortable" },
  play: async ({ canvasElement, args, userEvent }) => {
    const button = within(canvasElement).getByRole("button", { name: "Save changes" });
    await expect(button.querySelector("svg")).toBeVisible();
    await userEvent.hover(
      await within(canvasElement.ownerDocument.body).findByRole("button", { name: "Save changes" }),
    );
    await waitFor(() => expect(button.getAnimations()).toHaveLength(0));
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole("button", { name: "Save changes" }),
    );
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
export const Outline: Story = { tags: ["visual"], ...Default, args: { variant: "outline" } };
export const Secondary: Story = { ...Default, args: { variant: "secondary" } };
export const Ghost: Story = { ...Default, args: { variant: "ghost" } };
/** The surrounding header supplies the frame. The button stays transparent even when expanded. */
export const Plain: Story = {
  args: {
    variant: "plain",
    size: "icon",
    hitArea: "large",
    "aria-label": "Bookmarks",
    children: <BookmarkIcon aria-hidden />,
  },
  render: (args) => (
    <Collapsible defaultOpen>
      <div className="flex w-fit rounded-sm border border-input">
        <CollapsibleTrigger render={<Button {...args} />} />
      </div>
      <CollapsibleContent className="pt-2 text-sm">No bookmarks yet.</CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvasElement, args, userEvent }) => {
    const button = within(canvasElement).getByRole("button");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(boundaryContrast(button)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    await expect(getComputedStyle(button).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await userEvent.hover(button);
    await waitFor(() => expect(button.getAnimations()).toHaveLength(0));
    await expect(getComputedStyle(button).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await userEvent.unhover(button);
    await userEvent.tab();
    await userEvent.tab({ shift: true });
    await expect(button).toHaveFocus();
    await expect(getComputedStyle(button).backgroundColor).toBe("rgba(0, 0, 0, 0)");
  },
};
export const Destructive: Story = {
  ...Default,
  args: { variant: "destructive" },
  play: async ({ canvasElement, args, userEvent }) => {
    const button = within(canvasElement).getByRole("button", { name: "Save changes" });
    const restingBorder = getComputedStyle(button).borderTopColor;
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await waitFor(() => expect(button.getAnimations()).toHaveLength(0));
    await expect(getComputedStyle(button).borderTopColor).toBe(restingBorder);
    await expect(getComputedStyle(button).boxShadow).not.toContain(restingBorder);
    const contrasts = focusIndicatorContrasts(button);
    await expect(contrasts).toHaveLength(3);
    await expect(Math.min(...contrasts)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    await userEvent.keyboard(" {Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};
export const Success: Story = { ...Default, args: { variant: "success" } };
export const Warning: Story = { ...Default, args: { variant: "warning" } };
export const Link: Story = { ...Default, args: { variant: "link" } };
export const Pad: Story = { ...Default, tags: ["visual"], args: { variant: "pad", size: "content" } };
export const DisabledPad: Story = {
  render: Default.render,
  tags: ["visual"],
  args: { variant: "pad", size: "content", disabled: true },
  play: async ({ canvasElement, args, userEvent }) => {
    const button = within(canvasElement).getByRole("button");
    await expect(button).toBeDisabled();
    await expect(getComputedStyle(button).borderTopStyle).toBe("solid");
    await expect(getComputedStyle(button).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    await userEvent.tab();
    await expect(button).not.toHaveFocus();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
export const Disabled: Story = {
  render: Default.render,
  tags: ["visual"],
  args: { disabled: true },
  play: async ({ canvasElement, args, userEvent }) => {
    const button = within(canvasElement).getByRole("button");
    await expect(button).toBeDisabled();
    await expect(getComputedStyle(button).cursor).not.toBe("pointer");
    await userEvent.tab();
    await expect(button).not.toHaveFocus();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
export const WithIcon: Story = {
  tags: ["visual"],
  play: async (context) => {
    await Default.play?.(context);
    const button = within(context.canvasElement).getByRole("button", { name: "Next" });
    const arrow = button.querySelector("svg");
    const text = Array.from(button.childNodes).find((child) => child.textContent?.trim() === "Next");
    if (!arrow || !text) throw new Error("Next arrow or label missing");
    const label = button.ownerDocument.createRange();
    label.selectNodeContents(text);
    await expect(arrow.getBoundingClientRect().right).toBeLessThan(label.getBoundingClientRect().left);
  },
  args: {
    children: (
      <>
        <ArrowRightIcon aria-hidden data-icon="inline-start" />
        Next
      </>
    ),
  },
};
export const Loading: Story = {
  tags: ["visual"],
  args: { loading: true, children: "Saving" },
  play: async ({ canvasElement }) => {
    // The spinner is decorative, so the name stays the label's.
    const button = within(canvasElement).getByRole("button", { name: "Saving" });
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(button.querySelector("svg")).toBeVisible();
  },
};
/** The spinner takes the leading icon's place, and the button that started the work keeps keyboard focus. */
export const LoadingWithIcon: Story = {
  render: function Example({ onClick }): ReactElement {
    const [isLoading, setIsLoading] = useState(false);
    const startLoading = () => setIsLoading(true);
    return (
      <div className="flex flex-col items-start gap-2">
        <div className="flex gap-2">
          <Button
            loading={isLoading}
            onClick={(event) => {
              onClick?.(event);
              startLoading();
            }}
          >
            <RefreshCwIcon data-testid="Button--leading" data-icon="inline-start" />
            Reload
            <ArrowRightIcon data-testid="Button--trailing" data-icon="inline-end" />
          </Button>
          <Button variant="outline" onClick={() => setIsLoading(false)}>
            <CheckIcon aria-hidden="true" data-icon="inline-start" />
            Finish
          </Button>
        </div>
        <Button loading={isLoading} size="icon-xs" variant="outline" aria-label="Reconnect" onClick={startLoading}>
          <RefreshCwIcon data-testid="Button--only" />
        </Button>
        <Button loading={isLoading} size="sm" variant="outline" onClick={startLoading}>
          <RefreshCwIcon data-testid="Button--unmarked" />
          Refresh
        </Button>
        <Button loading={isLoading} size="sm" variant="outline" aria-label="Sync" onClick={startLoading}>
          <RefreshCwIcon data-testid="Button--sole" />
        </Button>
      </div>
    );
  },
  play: async ({ canvasElement, args, userEvent }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Reload" });
    const iconButton = canvas.getByRole("button", { name: "Reconnect" });
    const iconWidth = canvas.getByTestId("Button--only").clientWidth;
    const width = button.getBoundingClientRect().width;
    const iconSlot = (name: string, selector: string) => {
      const host = canvas.getByRole("button", { name });
      const icon = host.querySelector(selector)!;
      const bounds = icon.getBoundingClientRect();
      // Rotation changes the bounding rectangle but preserves the centre and the layout width.
      return { center: bounds.left + bounds.width / 2 - host.getBoundingClientRect().left, width: icon.clientWidth };
    };
    const buttonNames = ["Reload", "Refresh", "Sync"];
    const icons = buttonNames.map((name) => iconSlot(name, "svg"));
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toHaveFocus();
    await expect(canvas.getByTestId("Button--leading")).not.toBeVisible();
    await expect(canvas.getByTestId("Button--trailing")).toBeVisible();
    await expect(canvas.getByTestId("Button--only")).not.toBeVisible();
    // The label weight changes with the disabled style; the icon swap itself adds no width.
    await expect(Math.abs(button.getBoundingClientRect().width - width)).toBeLessThan(4);
    await expect(iconButton.querySelector("[data-slot=spinner]")!.clientWidth).toBe(iconWidth);
    // The spinner sits exactly where the icon was, with or without a `data-icon` on that icon.
    for (const [index, name] of buttonNames.entries()) {
      const spinner = iconSlot(name, "[data-slot=spinner]");
      await expect(spinner.width).toBe(icons[index]!.width);
      await expect(spinner.center).toBeCloseTo(icons[index]!.center, 0);
    }
    await userEvent.keyboard("{Enter} ");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole("button", { name: "Finish" }));
    await expect(button).not.toHaveAttribute("aria-busy");
    await expect(canvas.getByTestId("Button--leading")).toBeVisible();
    await userEvent.tab();
    await expect(iconButton).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(iconButton).toHaveAttribute("aria-busy", "true");
    await expect(iconButton).toHaveFocus();
    await userEvent.click(canvas.getByRole("button", { name: "Finish" }));
  },
};
/** Submitting again, by the button or by Enter in a field, waits until the first submission finishes. */
export const LoadingBlocksSubmit: Story = {
  render: function Example(): ReactElement {
    const [submissions, setSubmissions] = useState(0);
    return (
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmissions((count) => count + 1);
        }}
      >
        <Input aria-label="Name" className="min-w-32 flex-1" />
        <Button type="submit" loading={submissions > 0}>
          <SaveIcon aria-hidden="true" data-icon="inline-start" />
          Save
        </Button>
        <output>{submissions} submitted</output>
      </form>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("textbox", { name: "Name" }), "Ada{Enter}");
    await expect(canvas.getByRole("status")).toHaveTextContent("1 submitted");
    await userEvent.type(canvas.getByRole("textbox", { name: "Name" }), "{Enter}");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("1 submitted");
  },
};
export const SizeXs: Story = { ...Default, args: { size: "xs" } };
export const SizeSm: Story = { ...Default, args: { size: "sm" } };
export const SizeLg: Story = { ...Default, args: { size: "lg" } };
export const Icon: Story = {
  tags: ["visual"],
  play: Default.play,
  args: { size: "icon", "aria-label": "Next page", children: <ArrowRightIcon /> },
};
export const IconXs: Story = {
  tags: ["visual"],
  play: Default.play,
  args: { size: "icon-xs", "aria-label": "Next page", children: <ArrowRightIcon /> },
};
export const IconSm: Story = {
  tags: ["visual"],
  play: Default.play,
  args: { size: "icon-sm", "aria-label": "Next page", children: <ArrowRightIcon /> },
};
export const IconLg: Story = {
  tags: ["visual"],
  play: Default.play,
  args: { size: "icon-lg", "aria-label": "Next page", children: <ArrowRightIcon /> },
};

export const StateCallback: Story = {
  ...Default,
  args: { className: fn(() => "font-normal") },
  play: async (context) => {
    await Default.play?.(context);
    await expect(context.args.className).toHaveBeenCalledWith({ disabled: false });
  },
};
export const FocusableDisabled: Story = {
  render: Default.render,
  args: { disabled: true, focusableWhenDisabled: true, className: fn(() => "font-normal") },
  play: async ({ canvasElement, args, userEvent }) => {
    const button = within(canvasElement).getByRole("button");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard(" {Enter}");
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(args.className).toHaveBeenCalledWith({ disabled: true });
  },
};

export const DisabledWithReason: Story = {
  tags: ["visual"],
  args: { children: "Import tracks", disabledReason },
  render: ({ children, ...args }) => (
    <Button {...args}>
      <ImportIcon aria-hidden="true" data-icon="inline-start" />
      {children}
    </Button>
  ),
  play: async ({ canvasElement, args, userEvent }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Import tracks" });
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(button).not.toHaveAttribute("disabled");
    await expect(getComputedStyle(button).cursor).not.toBe("pointer");
    await expect(button).toHaveAccessibleDescription(disabledReason);
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await waitFor(() =>
      expect(canvasElement.ownerDocument.querySelector('[data-slot="tooltip-content"]')).toBeVisible(),
    );
    await expect(button).toHaveAccessibleDescription(disabledReason);
    await userEvent.keyboard(" {Enter}");
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
    await userEvent.unhover(button);
    await userEvent.tab();
    await expect(button).not.toHaveFocus();
    await userEvent.hover(button);
    await waitFor(() =>
      expect(canvasElement.ownerDocument.querySelector('[data-slot="tooltip-content"]')).toBeVisible(),
    );
    await expect(canvasElement.ownerDocument.querySelector('[data-slot="tooltip-content"]')).toHaveTextContent(
      disabledReason,
    );
  },
};

export const DisabledReasonRecovery: Story = {
  render: (args) => <DisabledReasonForm onClick={args.onClick} />,
  beforeEach: () => {
    submitted.mockClear();
  },
  play: async ({ canvasElement, args, userEvent }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Import tracks" });
    await expect(button).toHaveAccessibleDescription(
      "Choose audio files to import. Close the editor before importing tracks.",
    );
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard(" {Enter}");
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(submitted).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", { name: "Enable import" }));
    await expect(canvas.getByRole("button", { name: "Import tracks" })).toBe(button);
    await expect(button).not.toHaveAttribute("aria-disabled");
    await expect(button).toHaveAccessibleDescription("Choose audio files to import.");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(submitted).toHaveBeenCalledTimes(1);
  },
};

export const RightToLeftIcons: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      <Button {...args} dir="ltr" aria-label="Leading LTR">
        <BookmarkIcon data-icon="inline-start" />
        <span>Save</span>
      </Button>
      <Button {...args} dir="rtl" aria-label="Leading RTL">
        <BookmarkIcon data-icon="inline-start" />
        <span>Save</span>
      </Button>
      <Button {...args} dir="ltr" aria-label="Trailing LTR">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end" />
      </Button>
      <Button {...args} dir="rtl" aria-label="Trailing RTL">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end" />
      </Button>
    </div>
  ),
  play: async ({ canvasElement, args, userEvent }) => {
    const canvas = within(canvasElement);
    const leadingLtr = canvas.getByRole("button", { name: "Leading LTR" });
    const leadingRtl = canvas.getByRole("button", { name: "Leading RTL" });
    const trailingLtr = canvas.getByRole("button", { name: "Trailing LTR" });
    const trailingRtl = canvas.getByRole("button", { name: "Trailing RTL" });
    const leadingLtrIcon = leadingLtr.querySelector("svg") as SVGElement;
    const leadingRtlIcon = leadingRtl.querySelector("svg") as SVGElement;
    const trailingLtrIcon = trailingLtr.querySelector("svg") as SVGElement;
    const trailingRtlIcon = trailingRtl.querySelector("svg") as SVGElement;
    await expect(leadingRtlIcon.getBoundingClientRect().left).toBeGreaterThan(
      within(leadingRtl).getByText("Save").getBoundingClientRect().right,
    );
    await expect(trailingRtlIcon.getBoundingClientRect().right).toBeLessThan(
      within(trailingRtl).getByText("Save").getBoundingClientRect().left,
    );
    await expect(leadingRtl.getBoundingClientRect().right - leadingRtlIcon.getBoundingClientRect().right).toBeCloseTo(
      leadingLtrIcon.getBoundingClientRect().left - leadingLtr.getBoundingClientRect().left,
      1,
    );
    await expect(trailingRtlIcon.getBoundingClientRect().left - trailingRtl.getBoundingClientRect().left).toBeCloseTo(
      trailingLtr.getBoundingClientRect().right - trailingLtrIcon.getBoundingClientRect().right,
      1,
    );
    await userEvent.click(leadingRtl);
    await userEvent.keyboard(" ");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};
export const ExtraSmallRightToLeftIcons: Story = { ...RightToLeftIcons, args: { size: "xs" } };
export const SmallRightToLeftIcons: Story = { ...RightToLeftIcons, args: { size: "sm" } };
export const LargeRightToLeftIcons: Story = { ...RightToLeftIcons, args: { size: "lg" } };
export const CompactRightToLeftIcons: Story = { ...RightToLeftIcons, args: { density: "compact" } };
export const Rounded: Story = {
  ...Default,
  args: { className: "rounded-full" },
  play: async (context) => {
    await Default.play?.(context);
    const button = within(context.canvasElement).getByRole("button");
    await expect(Number.parseFloat(getComputedStyle(button).borderTopLeftRadius)).toBeGreaterThanOrEqual(
      button.getBoundingClientRect().height / 2,
    );
  },
};
const onLogin = fn();
export const AsLink: Story = {
  render: () => (
    <a
      href="#login"
      className={buttonVariants({ variant: "outline" })}
      onClick={(event) => {
        event.preventDefault();
        onLogin();
      }}
    >
      <LogInIcon aria-hidden="true" data-icon="inline-start" />
      Login
    </a>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: "Login" });
    await expect(link).toHaveAttribute("href", "#login");
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(onLogin).toHaveBeenCalledOnce();
  },
};

export const StartAligned: Story = {
  args: { align: "start", className: "w-64", children: "Start aligned" },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Start aligned" });
    const range = button.ownerDocument.createRange();
    range.selectNodeContents(button);
    const style = getComputedStyle(button);
    await expect(range.getBoundingClientRect().left).toBeCloseTo(
      button.getBoundingClientRect().left + parseFloat(style.paddingLeft) + parseFloat(style.borderLeftWidth),
      1,
    );
  },
};

export const Inline: Story = {
  args: { variant: "link", size: "inline", align: "start", children: "Track title" },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Track title" });
    const text = canvasElement.ownerDocument.createRange();
    text.selectNodeContents(button);
    await expect(text.getBoundingClientRect().left).toBe(button.getBoundingClientRect().left);
    await expect(button.getBoundingClientRect().height).toBeLessThanOrEqual(
      parseFloat(getComputedStyle(button).lineHeight),
    );
  },
};
export const InlineInheritsLine: Story = {
  args: { variant: "link", size: "inline", align: "start", children: "Track title" },
  render: (args) => (
    <p style={{ lineHeight: "16px" }}>
      <Button {...args} />
    </p>
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Track title" });
    // An inline button sits in its line of text, so a dense row's line height is its own.
    await expect(getComputedStyle(button).lineHeight).toBe("16px");
    await expect(button.getBoundingClientRect().height).toBe(16);
  },
};
export const EndAligned: Story = {
  args: { align: "end", className: "w-64", children: "End aligned" },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "End aligned" });
    const range = button.ownerDocument.createRange();
    range.selectNodeContents(button);
    const style = getComputedStyle(button);
    await expect(range.getBoundingClientRect().right).toBeCloseTo(
      button.getBoundingClientRect().right - parseFloat(style.paddingRight) - parseFloat(style.borderRightWidth),
      1,
    );
  },
};

export const TruncatedLabel: Story = {
  args: { truncate: true, children: "A very long track title that must fit its container" },
  decorators: [
    (Story) => (
      <div className="w-36">
        <Story />
      </div>
    ),
  ],
  async play({ canvasElement, args, userEvent }) {
    const button = within(canvasElement).getByRole("button");
    await expect(button.getBoundingClientRect().width).toBeLessThanOrEqual(144);
    await expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth);
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const ContentHeight: Story = {
  args: { size: "content", variant: "outline", align: "start", fullWidth: true },
  decorators: [
    (Story) => (
      <section aria-label="Choice area" className="w-full max-w-96">
        <Story />
      </section>
    ),
  ],
  render: (args) => (
    <Button {...args}>
      <IconText startEnhancer={<ScanTextIcon aria-hidden="true" data-icon="inline-start" />}>
        <span>Use selected context</span>
        <span className="mt-1 block text-xs font-normal text-muted-foreground">
          Include the current page and annotations
        </span>
      </IconText>
    </Button>
  ),
  play: async ({ canvasElement, args, userEvent }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    const title = canvas.getByText("Use selected context");
    const description = canvas.getByText("Include the current page and annotations");
    await expect(button.getBoundingClientRect().height).toBeGreaterThan(
      title.getBoundingClientRect().height + description.getBoundingClientRect().height,
    );
    await expect(button.getBoundingClientRect().width).toBe(
      canvas.getByRole("region", { name: "Choice area" }).getBoundingClientRect().width,
    );
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const OutlineInsideDestructiveAlert: Story = {
  args: { variant: "outline", size: "sm", children: "Load update" },
  render: (args) => (
    <div className="flex flex-col gap-3">
      <Button type="button" variant="outline" size="sm">
        <RefreshCwIcon aria-hidden="true" data-icon="inline-start" />
        Baseline outline
      </Button>
      <Alert variant="destructive">
        <AlertDescription>
          <div className="flex flex-col items-start gap-2">
            <p>Could not deliver the update.</p>
            <Button {...args}>
              <RefreshCwIcon aria-hidden="true" data-icon="inline-start" />
              {args.children}
            </Button>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  ),
  play: async ({ canvasElement, args, userEvent }) => {
    const canvas = within(canvasElement);
    const baseline = canvas.getByRole("button", { name: "Baseline outline" });
    const recovery = canvas.getByRole("button", { name: "Load update" });
    const message = canvas.getByText("Could not deliver the update.");
    await expect(getComputedStyle(recovery).color).toBe(getComputedStyle(baseline).color);
    await expect(getComputedStyle(recovery).color).not.toBe(getComputedStyle(message).color);
    await userEvent.click(recovery);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

/** Solid primary and outline xs buttons match height edge-to-edge, and Kbd adapts cleanly inside solid xs buttons. */
export const ExtraSmallPairWithKbd: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button type="button" variant="outline" size="xs">
        <XIcon aria-hidden="true" data-icon="inline-start" />
        Cancel
      </Button>
      <Button type="button" variant="default" size="xs">
        <SendIcon aria-hidden="true" data-icon="inline-start" />
        Post comment
        <Kbd className="gap-0.5">
          <span className="sr-only">Command Enter</span>
          <CommandIcon aria-hidden="true" className="size-3.5 max-h-full" strokeWidth={2.5} />
          <CornerDownLeftIcon aria-hidden="true" className="size-3.5 max-h-full" strokeWidth={2.5} />
        </Kbd>
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cancel = canvas.getByRole("button", { name: "Cancel" });
    const post = canvas.getByRole("button", { name: /Post comment/ });
    const kbd = post.querySelector<HTMLElement>("[data-slot='kbd']")!;
    await expect(post).toHaveAccessibleName("Post comment Command Enter");
    const keys = kbd.querySelectorAll("svg");
    await expect(keys).toHaveLength(2);
    for (const key of keys) {
      await expect(key.getBoundingClientRect().height).toBeGreaterThanOrEqual(12);
      await expect(key.getBoundingClientRect().height).toBeLessThanOrEqual(kbd.clientHeight);
    }
    await expect(getComputedStyle(post).backgroundClip).toBe("border-box");
    await expect(post.getBoundingClientRect().height).toBeCloseTo(cancel.getBoundingClientRect().height, 1);
    await expect(post.getBoundingClientRect().height - kbd.getBoundingClientRect().height).toBeGreaterThanOrEqual(2);
    await expect(getComputedStyle(kbd).color).toBe(getComputedStyle(post).color);
  },
};

const filledVariants = ["default", "success", "warning"] as const;

// The filled variants paint their fill up to the box edge, where a ring of the same colour would vanish. The default
// preset sets `--ring` to `--primary` in both themes, the worst case for the default variant.
export const FocusIndicatorDark: Story = {
  globals: { theme: "dark", density: "comfortable" },
  render: () => (
    <div className="flex flex-wrap items-center gap-4 p-panel">
      {filledVariants.map((variant) => (
        <Button key={variant} variant={variant}>
          <FocusIcon aria-hidden="true" data-icon="inline-start" />
          {`Focus ${variant}`}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    for (const variant of filledVariants) {
      await userEvent.tab();
      const button = within(canvasElement).getByRole("button", { name: `Focus ${variant}` });
      await expect(button).toHaveFocus();
      await expect(button).toHaveAttribute("data-variant", variant);
      await waitFor(() => expect(button.getAnimations()).toHaveLength(0));
      const contrasts = focusIndicatorContrasts(button);
      // Fill to gap, gap to ring, ring to surface: every step of the indicator reads at 3:1 or more.
      await expect(contrasts.filter((ratio) => ratio < minimumBoundaryContrast)).toEqual([]);
      await expect(contrasts).toHaveLength(3);
    }
  },
};
export const FocusIndicatorLight: Story = {
  ...FocusIndicatorDark,
  globals: { theme: "light", density: "comfortable" },
};

// The opt-in Neutral (`shadcn`) preset draws its own `--ring`, which must also clear 3:1 against the page in both themes.
export const FocusIndicatorNeutralDark: Story = {
  ...FocusIndicatorDark,
  globals: { theme: "dark", density: "comfortable", preset: "shadcn" },
};
export const FocusIndicatorNeutralLight: Story = {
  ...FocusIndicatorDark,
  globals: { theme: "light", density: "comfortable", preset: "shadcn" },
};
