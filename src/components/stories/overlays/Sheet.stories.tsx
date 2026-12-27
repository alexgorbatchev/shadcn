import type { ComponentProps } from "react";
import { CheckIcon, ExternalLinkIcon, PencilIcon, SettingsIcon, XIcon } from "lucide-react";
import { useId, useState } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Button } from "../../Button";
import { DirectionProvider } from "../../DirectionProvider";
import { Field, FieldGroup, FieldLabel } from "../../Field";
import { Input } from "../../Input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../Sheet";
import { getOffsetFromFirstLine } from "../geometry";

type SheetStoryProps = ComponentProps<typeof SheetContent> & {
  defaultOpen?: boolean;
  titleClassName?: ComponentProps<typeof SheetTitle>["className"];
  descriptionClassName?: ComponentProps<typeof SheetDescription>["className"];
};
const meta: Meta<SheetStoryProps> = {
  title: "@alexgorbatchev/shadcn/components/overlays/Sheet",
  component: SheetContent,
  tags: ["autodocs", "test"],
  args: { side: "right" },
  argTypes: {
    side: { control: "select", options: ["top", "right", "bottom", "left"] },
    density: { control: "select", options: ["compact", "comfortable"] },
  },
};
export default meta;
type Story = StoryObj<SheetStoryProps>;
export const Default: Story = {
  render: ({ defaultOpen, ...args }) => (
    <Sheet defaultOpen={defaultOpen}>
      <SheetTrigger render={<Button variant="outline" />}>
        <ExternalLinkIcon data-icon="inline-start" />
        Open preferences
      </SheetTrigger>
      <SheetContent {...args}>
        <SheetHeader>
          <SheetTitle>Preferences</SheetTitle>
          <SheetDescription>Adjust your workspace preferences.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button />}>
            <CheckIcon />
            Done
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Open preferences" });
    await userEvent.click(trigger);
    const dialog = await body.findByRole("dialog", { name: "Preferences" });
    await waitFor(() => {
      const rect = dialog.getBoundingClientRect(),
        view = canvasElement.ownerDocument.defaultView!;
      const edges = {
        left: rect.left,
        top: rect.top,
        right: view.innerWidth - rect.right,
        bottom: view.innerHeight - rect.bottom,
      };
      expect(Math.abs(edges[args.side!])).toBeLessThanOrEqual(1);
    });
    await expect(dialog).toHaveAccessibleDescription("Adjust your workspace preferences.");
    await waitFor(() => expect(dialog.contains(canvasElement.ownerDocument.activeElement)).toBe(true));
    await userEvent.click(within(dialog).getByRole("button", { name: "Done" }));
    await waitFor(() => expect(body.queryByRole("dialog")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
    await userEvent.click(trigger);
    await body.findByRole("dialog", { name: "Preferences" });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByRole("dialog")).not.toBeInTheDocument());
  },
};
export const Open: Story = {
  ...Default,
  args: { defaultOpen: true },
  parameters: { docs: { story: { inline: false, height: "320px" } } },
  play: async ({ canvasElement }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Preferences" });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(dialog).toHaveAccessibleDescription("Adjust your workspace preferences.");
  },
};
export const Left: Story = { ...Default, args: { side: "left" } };
export const Top: Story = { ...Default, args: { side: "top" } };
export const Bottom: Story = { ...Default, args: { side: "bottom" } };
export const Compact: Story = { ...Default, args: { density: "compact", showCloseButton: false } };

/** A long title wraps before the corner Close button instead of running under it. */
export const LongTitle: Story = {
  args: { side: "right", width: 640 },
  render: (args) => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        <ExternalLinkIcon data-icon="inline-start" />
        Open commit
      </SheetTrigger>
      <SheetContent {...args}>
        <SheetHeader>
          <SheetTitle>
            1 commit to main: feat(sheet): a side sheet takes a width and never grows past the viewport
          </SheetTitle>
          <SheetDescription>Pushed to the main branch.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Open commit" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog");
    const title = within(dialog).getByRole("heading");
    const close = within(dialog).getByRole("button", { name: "Close" });
    // A clear gap keeps the Close button apart from the title at every density.
    await waitFor(() =>
      expect(close.getBoundingClientRect().left - title.getBoundingClientRect().right).toBeGreaterThanOrEqual(8),
    );
    await expect(close.getBoundingClientRect().width).toBe(close.getBoundingClientRect().height);
    // However many lines the title takes, the button stays on the first.
    await waitFor(() => expect(getOffsetFromFirstLine(close, title)).toBeLessThanOrEqual(1));
  },
};
export const LongTitleCompact: Story = { ...LongTitle, args: { ...LongTitle.args, density: "compact" } };
export const LongTitleTouch: Story = { ...LongTitle, args: { ...LongTitle.args, density: "touch" } };

/** A wider side sheet for content such as code or data; it never grows past the viewport. */
export const Wide: Story = {
  ...Default,
  args: { side: "right", width: 768 },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Open preferences" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Preferences" });
    const view = canvasElement.ownerDocument.defaultView!;
    const expected = typeof args.width === "number" ? args.width : 640;
    await waitFor(() =>
      expect(Math.abs(dialog.getBoundingClientRect().width - Math.min(expected, view.innerWidth))).toBeLessThanOrEqual(
        1,
      ),
    );
    await expect(dialog).toHaveAttribute("data-sized");
  },
};

/** A CSS length works too, and a caller's own style is kept. */
export const WideLeftWithStyle: Story = {
  ...Wide,
  args: { side: "left", width: "40rem", style: { borderStyle: "dashed" } },
  play: async (context) => {
    await Wide.play?.(context);
    const dialog = within(context.canvasElement.ownerDocument.body).getByRole("dialog", { name: "Preferences" });
    await expect(dialog).toHaveStyle({ borderStyle: "dashed" });
  },
};

/** A style function receives the popup state and keeps working alongside a width. */
export const WideWithStyleFunction: Story = {
  ...Wide,
  args: { side: "right", width: 512, style: fn(() => ({ borderStyle: "dotted" })) },
  play: async (context) => {
    await Wide.play?.(context);
    await expect(context.args.style).toHaveBeenCalled();
    const dialog = within(context.canvasElement.ownerDocument.body).getByRole("dialog", { name: "Preferences" });
    await expect(dialog).toHaveStyle({ borderStyle: "dotted" });
  },
};

export const StateCallbacks: Story = {
  args: { className: fn(() => "gap-8"), titleClassName: fn(() => "mb-2"), descriptionClassName: fn(() => "mt-2") },
  render: ({ titleClassName, descriptionClassName, ...args }) => (
    <Sheet>
      <SheetTrigger render={<Button />}>
        <ExternalLinkIcon data-icon="inline-start" />
        Open callback preferences
      </SheetTrigger>
      <SheetContent {...args}>
        <SheetHeader>
          <SheetTitle className={titleClassName}>Callback preferences</SheetTitle>
          <SheetDescription className={descriptionClassName}>Native sheet state and layout.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button />}>
            <CheckIcon />
            Done
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Open callback preferences" });
    await userEvent.click(trigger);
    const dialog = await body.findByRole("dialog", { name: "Callback preferences" });
    await expect(args.className).toHaveBeenCalledWith(expect.objectContaining({ open: true }));
    await expect(args.titleClassName).toHaveBeenCalled();
    await expect(args.descriptionClassName).toHaveBeenCalled();
    await expect(Number.parseFloat(getComputedStyle(dialog).gap)).toBeGreaterThan(16);
    const heading = within(dialog).getByRole("heading", { name: "Callback preferences" });
    await expect(Number.parseFloat(getComputedStyle(heading).marginBottom)).toBeGreaterThan(0);
    await userEvent.click(within(dialog).getByRole("button", { name: "Done" }));
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const RightToLeft: Story = {
  ...Default,
  decorators: [
    (Story) => (
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>
    ),
  ],
  args: { side: "left" },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Open preferences" });
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(trigger);
    const dialog = await body.findByRole("dialog", { name: "Preferences" });
    const close = within(dialog).getByRole("button", { name: "Close" });
    await waitFor(() => expect(close).toBeVisible());
    await expect(getComputedStyle(dialog).direction).toBe("rtl");
    await waitFor(() =>
      expect(close.getBoundingClientRect().left - dialog.getBoundingClientRect().left).toBeLessThanOrEqual(24),
    );
    await userEvent.click(close);
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Payload: Story = {
  render: () => (
    <Sheet<string>>
      {({ payload }) => (
        <>
          <div className="flex flex-wrap items-center gap-control-gap">
            <SheetTrigger<string> payload="Alpha" render={<Button variant="outline" />}>
              <PencilIcon data-icon="inline-start" />
              Edit Alpha
            </SheetTrigger>
            <SheetTrigger<string> payload="Beta" render={<Button variant="outline" />}>
              <PencilIcon data-icon="inline-start" />
              Edit Beta
            </SheetTrigger>
          </div>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Edit {payload?.toUpperCase()}</SheetTitle>
            </SheetHeader>
            <SheetFooter>
              <SheetClose render={<Button />}>
                <CheckIcon />
                Done
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </>
      )}
    </Sheet>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Edit Beta" });
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit BETA" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Done" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const NoCloseButton: Story = {
  ...Default,
  args: { showCloseButton: false },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Open preferences" });
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Preferences" });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(within(dialog).queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: "Done" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
export const RightToLeftNoCloseButton: Story = { ...NoCloseButton, decorators: RightToLeft.decorators };
export const RightToLeftRight: Story = { ...Default, decorators: RightToLeft.decorators };
export const RightToLeftTop: Story = { ...Top, decorators: RightToLeft.decorators };
export const RightToLeftBottom: Story = { ...Bottom, decorators: RightToLeft.decorators };

export const ProfileForm: Story = {
  render: function Render(args) {
    const id = useId();
    const [isOpen, setIsOpen] = useState(false),
      [saved, setSaved] = useState("No changes saved");
    return (
      <div className="flex flex-col items-start gap-4">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger render={<Button variant="outline" />}>
            <PencilIcon data-icon="inline-start" />
            Edit profile
          </SheetTrigger>
          <SheetContent {...args}>
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>Save your workspace profile.</SheetDescription>
            </SheetHeader>
            <form
              className="flex min-h-0 flex-1 flex-col"
              onSubmit={(event) => {
                event.preventDefault();
                setSaved("Saved " + new FormData(event.currentTarget).get("name"));
                setIsOpen(false);
              }}
            >
              <FieldGroup className="px-panel">
                <Field>
                  <FieldLabel htmlFor={id}>Display name</FieldLabel>
                  <Input id={id} name="name" required />
                </Field>
              </FieldGroup>
              <SheetFooter>
                <Button type="submit">
                  <CheckIcon data-icon="inline-start" />
                  Save profile
                </Button>
                <SheetClose render={<Button variant="outline" />}>
                  <XIcon />
                  Cancel
                </SheetClose>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
        <output aria-label="Saved profile">{saved}</output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Edit profile" });
    const saved = canvas.getByRole("status", { name: "Saved profile" });
    await userEvent.click(trigger);
    const dialog = await body.findByRole("dialog", { name: "Edit profile" });
    const name = within(dialog).getByRole("textbox", { name: "Display name" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Save profile" }));
    await expect(name).toBeInvalid();
    await expect(saved).toHaveTextContent("No changes saved");
    await userEvent.type(name, "Alex");
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(saved).toHaveTextContent("Saved Alex");
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.click(trigger);
    const reopened = await body.findByRole("dialog", { name: "Edit profile" });
    await userEvent.type(within(reopened).getByRole("textbox", { name: "Display name" }), "Discarded");
    await userEvent.click(within(reopened).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(reopened).not.toBeInTheDocument());
    await expect(saved).toHaveTextContent("Saved Alex");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
export const RightToLeftProfileForm: Story = {
  ...ProfileForm,
  decorators: RightToLeft.decorators,
  args: { side: "left" },
};

export const CancelledOpening: Story = {
  render: (args) => (
    <Sheet
      onOpenChange={(isOpen, details) => {
        if (isOpen) details.cancel();
      }}
    >
      <SheetTrigger render={<Button />}>
        <SettingsIcon data-icon="inline-start" />
        Restricted preferences
      </SheetTrigger>
      <SheetContent {...args}>
        <SheetTitle>Restricted preferences</SheetTitle>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Restricted preferences" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await waitFor(() => expect(within(canvasElement.ownerDocument.body).queryByRole("dialog")).not.toBeInTheDocument());
  },
};

/** Under reduced motion the sheet appears without sliding: every transition is instant or a fade of at most 150 ms. */
export const MotionPreference: Story = {
  ...Default,
  args: { side: "left" },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Open preferences" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Preferences" });
    await waitFor(() => expect(dialog).toBeVisible());
    const longest = Math.max(
      ...getComputedStyle(dialog)
        .transitionDuration.split(",")
        .map((value) => parseFloat(value) * (value.trim().endsWith("ms") ? 1 : 1000)),
    );
    await expect(longest <= 150).toBe(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
