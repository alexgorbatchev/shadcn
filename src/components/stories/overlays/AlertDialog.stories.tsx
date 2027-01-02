import { useRef, useState } from "react";
import type { ComponentProps, ReactElement } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import type { AlertDialogRootChangeEventDetails } from "@base-ui/react/alert-dialog";
import { expect, fn, waitFor, within } from "storybook/test";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogMedia,
  AlertDialogPortal,
  AlertDialogOverlay,
} from "../../AlertDialog";
import { DeleteConfirmationExample } from "../helpers";
import { Button, buttonVariants } from "../../Button";
import { DensityProvider } from "../../DensityProvider";
import { DirectionProvider } from "../../DirectionProvider";
import {
  ArrowLeftIcon,
  BanIcon,
  BellIcon,
  CheckIcon,
  ExternalLinkIcon,
  EyeIcon,
  FocusIcon,
  InfoIcon,
  PlayIcon,
  Rows3Icon,
  ShieldCheckIcon,
  UserIcon,
  UserMinusIcon,
  XIcon,
} from "lucide-react";

const meta: Meta<typeof AlertDialog> = {
  title: "@alexgorbatchev/shadcn/components/overlays/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs", "test"],
  args: { onOpenChange: fn() },
  render: (args) => <DeleteConfirmationExample {...args} />,
};
export default meta;
type Story = StoryObj<typeof AlertDialog>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Delete project" });
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Delete this project?",
    });
    await expect(dialog).toHaveAccessibleDescription("This demonstration only changes local story state.");
    await waitFor(() => expect(within(dialog).getByRole("button", { name: "Cancel" })).toHaveFocus());
    await expect(getComputedStyle(dialog).animationName === "none").toBe(
      canvasElement.ownerDocument.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    const cancelBounds = within(dialog).getByRole("button", { name: "Cancel" }).getBoundingClientRect();
    const primaryBounds = within(dialog).getByRole("button", { name: "Delete" }).getBoundingClientRect();
    await expect(primaryBounds.top).toBeCloseTo(cancelBounds.top, 0);
    await expect(primaryBounds.left).toBeGreaterThan(cancelBounds.right);
    const overlay = canvasElement.ownerDocument.querySelector("[data-slot=alert-dialog-overlay]") as HTMLElement;
    await expect(getComputedStyle(overlay).animationName === "none").toBe(
      canvasElement.ownerDocument.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false, expect.objectContaining({ reason: "close-press" }));
    await expect(within(canvasElement).queryByRole("status")).not.toBeInTheDocument();
  },
};

/** The actions share a row on a phone, in the same order as on desktop. */
export const Phone: Story = {
  ...Default,
  globals: { viewport: { value: "phone", isRotated: false } },
};

export const Open: Story = {
  args: { defaultOpen: true },
  parameters: { docs: { story: { inline: false, height: "420px" } } },
  play: async ({ canvasElement, userEvent }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Delete this project?",
    });
    await waitFor(() => expect(within(dialog).getByRole("button", { name: "Cancel" })).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const Confirm: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Delete project" });
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Delete this project?",
    });
    await userEvent.click(within(dialog).getByRole("button", { name: "Delete" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    const status = canvas.getByRole("status");
    await expect(status).toHaveTextContent("Project deleted.");
    await expect(trigger).toBeDisabled();
    await expect(status.getBoundingClientRect().top - trigger.getBoundingClientRect().bottom).toBeGreaterThan(2);
  },
};
type PermissionConfirmationProps = Pick<ComponentProps<typeof AlertDialog>, "onOpenChange"> &
  Pick<ComponentProps<typeof AlertDialogContent>, "size"> & {
    hasMedia?: boolean;
    direction?: "ltr" | "rtl";
  };

function PermissionConfirmationExample({
  size = "sm",
  hasMedia = false,
  direction = "ltr",
  onOpenChange,
}: PermissionConfirmationProps): ReactElement {
  const [isOpen, setIsOpen] = useState(false);
  const [permission, setPermission] = useState("Notifications unchanged.");
  return (
    <DirectionProvider direction={direction}>
      <div dir={direction} className="flex flex-col items-start gap-control-gap">
        <AlertDialog
          open={isOpen}
          onOpenChange={(open, details) => {
            onOpenChange?.(open, details);
            if (!details.isCanceled) setIsOpen(open);
          }}
        >
          <AlertDialogTrigger render={<Button variant="outline" />}>
            <EyeIcon data-icon="inline-start" />
            Review permission
          </AlertDialogTrigger>
          <AlertDialogContent size={size}>
            <AlertDialogHeader>
              {hasMedia && (
                <AlertDialogMedia>
                  <BellIcon aria-hidden="true" />
                </AlertDialogMedia>
              )}
              <AlertDialogTitle>Allow notifications?</AlertDialogTitle>
              <AlertDialogDescription>Receive project updates.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>
                <XIcon data-icon="inline-start" />
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  setPermission("Notifications allowed.");
                  setIsOpen(false);
                }}
              >
                <CheckIcon aria-hidden="true" data-icon="inline-start" />
                Allow
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <output aria-label="Permission state" className="text-muted-foreground">
          {permission}
        </output>
      </div>
    </DirectionProvider>
  );
}

export const Small: Story = {
  render: (args) => <PermissionConfirmationExample {...args} />,
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Review permission" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Allow notifications?",
    });
    await expect(dialog.getBoundingClientRect().width).toBe(320);
    const cancel = within(dialog).getByRole("button", { name: "Cancel" }),
      allow = within(dialog).getByRole("button", { name: "Allow" });
    await expect(cancel.getBoundingClientRect().top).toBe(allow.getBoundingClientRect().top);
    await expect(
      (allow.getBoundingClientRect().left - cancel.getBoundingClientRect().left) *
        (1 - 2 * Number(getComputedStyle(dialog).direction === "rtl")),
    ).toBeGreaterThan(0);
    await userEvent.click(allow);
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(within(canvasElement).getByRole("status", { name: "Permission state" })).toHaveTextContent(
      "Notifications allowed.",
    );
  },
};
export const Basic: Story = {
  ...Small,
  render: (args) => <PermissionConfirmationExample {...args} size="default" />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Review permission" });
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Allow notifications?",
    });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(dialog.getBoundingClientRect().width).toBeGreaterThan(320);
    await expect(dialog.querySelector("[data-slot=alert-dialog-media]")).toBeNull();
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(canvas.getByRole("status", { name: "Permission state" })).toHaveTextContent(
      "Notifications unchanged.",
    );
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
export const SmallWithMedia: Story = {
  ...Small,
  render: (args) => <PermissionConfirmationExample {...args} hasMedia />,
  play: async (context) => {
    const { canvasElement, userEvent } = context;
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Review permission" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Allow notifications?",
    });
    await waitFor(() => expect(dialog).toBeVisible());
    const media = dialog.querySelector("[data-slot=alert-dialog-media]") as HTMLElement;
    const title = within(dialog).getByRole("heading", { name: "Allow notifications?" });
    await expect(media).toBeVisible();
    await expect(media.getBoundingClientRect().bottom).toBeLessThanOrEqual(title.getBoundingClientRect().top);
    // The media stands above the title at the same start edge, the left one or the right one in right-to-left.
    const mediaBox = media.getBoundingClientRect();
    const titleBox = title.getBoundingClientRect();
    const startEdge = getComputedStyle(dialog).direction === "rtl" ? "right" : "left";
    await expect(mediaBox[startEdge]).toBeCloseTo(titleBox[startEdge], 0);
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await Small.play?.(context);
  },
};
export const RTLSmall: Story = {
  ...Small,
  render: (args) => <PermissionConfirmationExample {...args} direction="rtl" />,
};
export const RTLSmallWithMedia: Story = {
  ...SmallWithMedia,
  render: (args) => <PermissionConfirmationExample {...args} hasMedia direction="rtl" />,
};
export const RTLMedia: Story = {
  render: (args) => <PermissionConfirmationExample {...args} size="default" hasMedia direction="rtl" />,
  play: async ({ canvasElement, userEvent }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Review permission" });
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Allow notifications?",
    });
    await waitFor(() => expect(dialog).toBeVisible());
    const media = dialog.querySelector("[data-slot=alert-dialog-media]") as HTMLElement;
    const title = within(dialog).getByRole("heading", { name: "Allow notifications?" });
    await expect(getComputedStyle(dialog).direction).toBe("rtl");
    await expect(media.getBoundingClientRect().left).toBeGreaterThan(title.getBoundingClientRect().right);
    await userEvent.click(within(dialog).getByRole("button", { name: "Allow" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(within(canvasElement).getByRole("status", { name: "Permission state" })).toHaveTextContent(
      "Notifications allowed.",
    );
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
export const OutsidePressBlocked: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Delete project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Delete this project?",
    });
    await waitFor(() => expect(within(dialog).getByRole("button", { name: "Cancel" })).toHaveFocus());
    await userEvent.click(canvasElement.ownerDocument.querySelector("[data-slot=alert-dialog-overlay]") as HTMLElement);
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(args.onOpenChange).toHaveBeenCalledTimes(1);
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const Keyboard: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Delete project" });
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Delete this project?",
    });
    const cancel = within(dialog).getByRole("button", { name: "Cancel" }),
      action = within(dialog).getByRole("button", { name: "Delete" });
    await waitFor(() => expect(cancel).toHaveFocus());
    await userEvent.tab({ shift: true });
    await waitFor(() => expect(action).toHaveFocus());
    await userEvent.tab();
    await waitFor(() => expect(cancel).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
export const DisabledTrigger: Story = {
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger disabled render={<Button />}>
        <CheckIcon data-icon="inline-start" />
        Unavailable confirmation
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Unavailable confirmation</AlertDialogTitle>
        <AlertDialogCancel>
          <XIcon data-icon="inline-start" />
          Cancel
        </AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: async ({ canvasElement, userEvent, args }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Unavailable confirmation" });
    await expect(trigger).toBeDisabled();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect(args.onOpenChange).not.toHaveBeenCalled();
    await expect(trigger).not.toHaveFocus();
  },
};
export const CancelledOpening: Story = {
  args: { onOpenChange: fn((_open: boolean, details: AlertDialogRootChangeEventDetails) => details.cancel()) },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Delete project" }));
    await waitFor(() =>
      expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.objectContaining({ reason: "trigger-press" })),
    );
    await waitFor(() =>
      expect(within(canvasElement.ownerDocument.body).queryByRole("alertdialog")).not.toBeInTheDocument(),
    );
  },
};
export const CancelledClosing: Story = {
  args: {
    onOpenChange: fn((open: boolean, details: AlertDialogRootChangeEventDetails) => {
      if (!open) details.cancel();
    }),
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Delete project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Delete this project?",
    });
    await waitFor(() => expect(within(dialog).getByRole("button", { name: "Cancel" })).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false, expect.objectContaining({ reason: "escape-key" }));
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false, expect.objectContaining({ reason: "close-press" }));
    await waitFor(() => expect(dialog).toBeVisible());
  },
};
export const NativeCallbacks: Story = {
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger render={<Button />} className={(state) => (state.open ? "min-w-64" : "min-w-48")}>
        <ShieldCheckIcon data-icon="inline-start" />
        Callback confirmation
      </AlertDialogTrigger>
      <AlertDialogContent className={(state) => (state.open ? "w-64" : "w-48")}>
        <AlertDialogTitle className={() => "h-12"}>Callback confirmation title</AlertDialogTitle>
        <AlertDialogDescription className={() => "h-10"}>Callback description</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel className={(state) => (state.disabled ? "h-12" : "h-8")}>
            <XIcon data-icon="inline-start" />
            Cancel
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Callback confirmation" });
    await expect(trigger.getBoundingClientRect().width).toBeGreaterThanOrEqual(192);
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Callback confirmation title",
    });
    await waitFor(() => expect(trigger.getBoundingClientRect().width).toBe(256));
    await expect.soft(dialog.getBoundingClientRect().width).toBe(256);
    await expect
      .soft(within(dialog).getByRole("heading", { name: "Callback confirmation title" }).getBoundingClientRect().height)
      .toBe(48);
    await expect.soft(within(dialog).getByText("Callback description").getBoundingClientRect().height).toBe(40);
    await expect.soft(within(dialog).getByRole("button", { name: "Cancel" }).getBoundingClientRect().height).toBe(32);
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const ActionCallback: Story = {
  render: function Render(args) {
    const [isDisabled, setIsDisabled] = useState(false);
    const [count, setCount] = useState(0);
    return (
      <AlertDialog {...args}>
        <AlertDialogTrigger render={<Button />}>
          <PlayIcon data-icon="inline-start" />
          Action example
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Action stays open</AlertDialogTitle>
          <AlertDialogAction
            disabled={isDisabled}
            className={(state) => (state.disabled ? "h-12" : "h-8")}
            onClick={() => setCount(count + 1)}
          >
            <PlayIcon data-icon="inline-start" />
            Run action
          </AlertDialogAction>
          <Button onClick={() => setIsDisabled(true)}>
            <BanIcon data-icon="inline-start" />
            Disable action
          </Button>
          <output aria-label="Action count">{count}</output>
          <AlertDialogCancel>
            <XIcon data-icon="inline-start" />
            Cancel
          </AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Action example" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Action stays open",
    });
    const action = within(dialog).getByRole("button", { name: "Run action" });
    await expect.soft(action.getBoundingClientRect().height).toBe(32);
    await userEvent.click(action);
    await expect(within(dialog).getByRole("status", { name: "Action count" })).toHaveTextContent("1");
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.click(within(dialog).getByRole("button", { name: "Disable action" }));
    await expect(action).toBeDisabled();
    await expect.soft(action.getBoundingClientRect().height).toBe(48);
    await userEvent.tab();
    await expect(action).not.toHaveFocus();
    await expect(within(dialog).getByRole("status", { name: "Action count" })).toHaveTextContent("1");
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const OverlayCallback: Story = {
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger render={<Button />}>
        <ExternalLinkIcon data-icon="inline-start" />
        Open backdrop example
      </AlertDialogTrigger>
      <AlertDialogPortal>
        <AlertDialogOverlay
          data-testid="AlertDialog--overlay"
          className={(state) => (state.open ? "opacity-50" : "opacity-0")}
        />
        <AlertDialogPrimitive.Popup className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-popover p-panel">
          <AlertDialogTitle>Backdrop example</AlertDialogTitle>
          <AlertDialogCancel>
            <XIcon data-icon="inline-start" />
            Cancel
          </AlertDialogCancel>
        </AlertDialogPrimitive.Popup>
      </AlertDialogPortal>
    </AlertDialog>
  ),
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Open backdrop example" }));
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("alertdialog", { name: "Backdrop example" });
    await waitFor(() => expect(getComputedStyle(body.getByTestId("AlertDialog--overlay")).opacity).toBe("0.5"));
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const CompactPortal: Story = {
  render: (args) => (
    <DensityProvider density="compact">
      <AlertDialog {...args}>
        <AlertDialogTrigger render={<Button />}>
          <Rows3Icon data-icon="inline-start" />
          Compact confirmation
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Compact alert</AlertDialogTitle>
          <AlertDialogDescription>Compact portal content.</AlertDialogDescription>
          <AlertDialogCancel>
            <XIcon data-icon="inline-start" />
            Cancel
          </AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    </DensityProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Compact confirmation" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", { name: "Compact alert" });
    await expect(dialog).toHaveAttribute("data-density", "compact");
    await expect(getComputedStyle(within(dialog).getByText("Compact portal content.")).fontSize).toBe("12px");
    await expect(within(dialog).getByRole("button", { name: "Cancel" }).getBoundingClientRect().height).toBe(20);
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const RTL: Story = {
  render: (args) => (
    <DirectionProvider direction="rtl">
      <section dir="rtl">
        <AlertDialog {...args}>
          <AlertDialogTrigger render={<Button />}>
            <InfoIcon data-icon="inline-start" />
            RTL confirmation
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>RTL alert</AlertDialogTitle>
              <AlertDialogDescription>Direction follows the portal.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>
                <XIcon data-icon="inline-start" />
                Cancel
              </AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    </DirectionProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "RTL confirmation" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", { name: "RTL alert" });
    await expect.soft(getComputedStyle(dialog).direction).toBe("rtl");
    await expect
      .soft(within(dialog).getByRole("heading", { name: "RTL alert" }).getBoundingClientRect().right)
      .toBeGreaterThan(dialog.getBoundingClientRect().left + dialog.getBoundingClientRect().width / 2);
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const CustomFocusAndNativeRender: Story = {
  render: function Render(args) {
    const cancelRef = useRef<HTMLButtonElement>(null),
      finalRef = useRef<HTMLButtonElement>(null),
      popupRef = useRef<HTMLDivElement>(null);
    return (
      <div className="flex flex-wrap items-center gap-control-gap">
        <Button ref={finalRef} variant="outline">
          <ArrowLeftIcon data-icon="inline-start" className="rtl:rotate-180" />
          Return target
        </Button>
        <AlertDialog {...args}>
          <AlertDialogTrigger render={<button type="button" className={buttonVariants()} />}>
            <ShieldCheckIcon aria-hidden="true" data-icon="inline-start" />
            <span>Custom confirmation</span>
          </AlertDialogTrigger>
          <AlertDialogContent render={<section />} ref={popupRef} initialFocus={cancelRef} finalFocus={finalRef}>
            <AlertDialogTitle>Custom confirmation title</AlertDialogTitle>
            <AlertDialogAction>
              <PlayIcon data-icon="inline-start" />
              Action
            </AlertDialogAction>
            <AlertDialogCancel ref={cancelRef}>
              <XIcon data-icon="inline-start" />
              Cancel
            </AlertDialogCancel>
            <Button onClick={() => popupRef.current?.focus()}>
              <FocusIcon data-icon="inline-start" />
              Focus surface
            </Button>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Custom confirmation" });
    await expect(trigger.tagName).toBe("BUTTON");
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Custom confirmation title",
    });
    await expect(dialog.tagName).toBe("SECTION");
    await waitFor(() => expect(within(dialog).getByRole("button", { name: "Cancel" })).toHaveFocus());
    await userEvent.click(within(dialog).getByRole("button", { name: "Focus surface" }));
    await expect(dialog).toHaveFocus();
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(canvas.getByRole("button", { name: "Return target" })).toHaveFocus());
  },
};
export const Payload: Story = {
  render: () => (
    <AlertDialog<string>>
      {({ payload }) => (
        <>
          <div className="flex flex-wrap items-center gap-control-gap">
            <AlertDialogTrigger<string> payload="Alex" render={<Button variant="destructive" />}>
              <UserMinusIcon data-icon="inline-start" />
              Remove Alex
            </AlertDialogTrigger>
            <AlertDialogTrigger<string> payload="Blair" render={<Button variant="destructive" />}>
              <UserMinusIcon data-icon="inline-start" />
              Remove Blair
            </AlertDialogTrigger>
          </div>
          <AlertDialogContent>
            <AlertDialogTitle>Remove {payload}?</AlertDialogTitle>
            <AlertDialogCancel>
              <XIcon data-icon="inline-start" />
              Cancel
            </AlertDialogCancel>
          </AlertDialogContent>
        </>
      )}
    </AlertDialog>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Remove Blair" });
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", { name: "Remove Blair?" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
export const Controlled: Story = {
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div className="flex flex-col items-start gap-control-gap">
        <Button onClick={() => setIsOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start" />
          Open controlled confirmation
        </Button>
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
          <AlertDialogContent>
            <AlertDialogTitle>Controlled confirmation</AlertDialogTitle>
            <AlertDialogCancel>
              <XIcon data-icon="inline-start" />
              Cancel
            </AlertDialogCancel>
          </AlertDialogContent>
        </AlertDialog>
        <output className="text-muted-foreground" aria-label="Confirmation state">
          {isOpen ? "Open" : "Closed"}
        </output>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const status = canvas.getByRole("status", { name: "Confirmation state" });
    await userEvent.click(canvas.getByRole("button", { name: "Open controlled confirmation" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Controlled confirmation",
    });
    await expect(status).toHaveTextContent("Open");
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(status).toHaveTextContent("Closed");
  },
};

export const Media: Story = {
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger render={<Button />}>
        <EyeIcon data-icon="inline-start" />
        Review media confirmation
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia data-testid="AlertDialog--media">
            <BellIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Notification settings</AlertDialogTitle>
          <AlertDialogDescription>Confirm workspace notification settings.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>
            <XIcon data-icon="inline-start" />
            Cancel
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Review media confirmation" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Notification settings",
    });
    const media = within(dialog).getByTestId("AlertDialog--media").getBoundingClientRect(),
      title = within(dialog).getByRole("heading", { name: "Notification settings" }).getBoundingClientRect();
    await expect(media.width).toBe(40);
    await expect(media.right).toBeLessThan(title.left);
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const DetachedTriggers: Story = {
  render: function Render() {
    const [handle] = useState(() => AlertDialogPrimitive.createHandle<string>());
    return (
      <>
        <div className="flex flex-wrap items-center gap-control-gap">
          <AlertDialogTrigger handle={handle} payload="Alex" render={<Button variant="outline" />}>
            <UserIcon data-icon="inline-start" />
            Detached Alex
          </AlertDialogTrigger>
          <AlertDialogTrigger handle={handle} payload="Blair" render={<Button variant="outline" />}>
            <UserIcon data-icon="inline-start" />
            Detached Blair
          </AlertDialogTrigger>
        </div>
        <AlertDialog handle={handle}>
          {({ payload }) => (
            <AlertDialogContent>
              <AlertDialogTitle>Remove detached {payload}?</AlertDialogTitle>
              <AlertDialogCancel>
                <XIcon data-icon="inline-start" />
                Cancel
              </AlertDialogCancel>
            </AlertDialogContent>
          )}
        </AlertDialog>
      </>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Detached Blair" });
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog", {
      name: "Remove detached Blair?",
    });
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
