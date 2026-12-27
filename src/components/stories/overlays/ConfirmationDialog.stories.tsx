import { useState, type ReactElement } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { ImageIcon, Trash2Icon } from "lucide-react";
import { expect, fn, mocked, within, waitFor } from "storybook/test";
import { ConfirmationDialog } from "../../ConfirmationDialog";
import { Button } from "../../Button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "../../Dialog";
import { fixture_confirmation } from "./fixtures";

const meta: Meta<typeof ConfirmationDialog> = {
  title: "@alexgorbatchev/shadcn/components/overlays/ConfirmationDialog",
  component: ConfirmationDialog,
  tags: ["autodocs", "test"],
  args: {
    title: "Remove image?",
    description: "The current image will be removed.",
    confirmLabel: "Remove image",
    confirmIcon: <Trash2Icon aria-hidden="true" data-icon="inline-start" />,
    onConfirm: fn(),
    open: false,
    onOpenChange: fn(),
  },
  render: function Example(args): ReactElement {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>
          <Trash2Icon data-icon="inline-start" />
          Remove
        </Button>
        <ConfirmationDialog {...args} open={open} onOpenChange={setOpen} />
      </>
    );
  },
};
export default meta;
type Story = StoryObj<typeof ConfirmationDialog>;
export const Confirm: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Remove" }));
    const dialog = await body.findByRole("alertdialog", { name: "Remove image?" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Remove image" }));
    await expect(args.onConfirm).toHaveBeenCalledOnce();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
/** The confirmation dims the dialog it opens over, so only the confirmation looks active. */
export const OverFullscreenDialog: Story = {
  render: function Example(args): ReactElement {
    const [open, setOpen] = useState(false);
    return (
      <Dialog>
        <DialogTrigger render={<Button />}>
          <ImageIcon aria-hidden="true" data-icon="inline-start" />
          Edit image
        </DialogTrigger>
        <DialogContent size="fullscreen">
          <DialogTitle>Edit image</DialogTitle>
          <DialogDescription>Replace or remove the image of this project.</DialogDescription>
          <Button className="self-start" onClick={() => setOpen(true)}>
            <Trash2Icon aria-hidden="true" data-icon="inline-start" />
            Remove
          </Button>
          <ConfirmationDialog {...args} open={open} onOpenChange={setOpen} />
        </DialogContent>
      </Dialog>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const document = canvasElement.ownerDocument;
    const body = within(document.body);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit image" }));
    const editor = await body.findByRole("dialog", { name: "Edit image" });
    await userEvent.click(within(editor).getByRole("button", { name: "Remove" }));
    const confirmation = await body.findByRole("alertdialog", { name: "Remove image?" });
    await waitFor(() => expect(confirmation).toBeVisible());
    const cover = document.elementFromPoint(8, 8);
    await expect(cover).toHaveAttribute("data-slot", "alert-dialog-overlay");
    await expect(cover!.getBoundingClientRect().height).toBe(editor.getBoundingClientRect().height);
  },
};
export const Cancel: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Remove" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(args.onConfirm).not.toHaveBeenCalled();
  },
};
export const Failed: Story = {
  args: {
    onConfirm: async () => {
      throw new Error("Private removal diagnostic");
    },
  },
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Remove" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog");
    await userEvent.click(within(dialog).getByRole("button", { name: "Remove image" }));
    const alert = await within(dialog).findByRole("alert");
    await expect(alert).toHaveTextContent("The action could not be completed.");
    const description = within(dialog).getByText("The current image will be removed.");
    await expect(alert.getBoundingClientRect().top - description.getBoundingClientRect().bottom).toBeGreaterThan(7);
    await expect(dialog).not.toHaveTextContent("Private removal diagnostic");
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
  },
};
export const AuthoredFailureAndRetry: Story = {
  args: {
    onConfirm: fn(),
    renderError: () => "The image is in use. Close the editor and retry.",
  },
  play: async ({ canvasElement, userEvent, args }) => {
    mocked(args.onConfirm).mockRejectedValueOnce(new Error("Private removal diagnostic")).mockResolvedValue(undefined);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Remove" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog");
    await userEvent.click(within(dialog).getByRole("button", { name: "Remove image" }));
    await expect(await within(dialog).findByRole("alert")).toHaveTextContent(
      "The image is in use. Close the editor and retry.",
    );
    await expect(dialog).not.toHaveTextContent("Private removal diagnostic");
    await userEvent.click(within(dialog).getByRole("button", { name: "Remove image" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(args.onConfirm).toHaveBeenCalledTimes(2);
  },
};
export const LongDescription: Story = {
  args: { description: "Review this irreversible image removal carefully. ".repeat(300) },
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Remove" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog");
    const heading = within(dialog).getByRole("heading", { name: "Remove image?" });
    const cancel = within(dialog).getByRole("button", { name: "Cancel" });
    await waitFor(() => expect(cancel).toBeVisible());
    const viewport = dialog.querySelector('[data-slot="scroll-area-viewport"]') as HTMLElement;
    await expect(viewport).toBeInTheDocument();
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
    const headerTop = heading.getBoundingClientRect().top;
    const footerTop = cancel.getBoundingClientRect().top;
    viewport.scrollTo({ top: viewport.scrollHeight, behavior: "instant" });
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
    await expect(heading.getBoundingClientRect().top).toBe(headerTop);
    await expect(cancel.getBoundingClientRect().top).toBe(footerTop);
    await expect(dialog.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    await expect(dialog.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
    await userEvent.click(cancel);
  },
};
export const Pending: Story = {
  beforeEach: () => {
    fixture_confirmation.pending = Promise.withResolvers<void>();
  },
  args: { onConfirm: fn(() => fixture_confirmation.pending.promise) },
  play: async ({ canvasElement, userEvent, args }) => {
    try {
      await userEvent.click(within(canvasElement).getByRole("button", { name: "Remove" }));
      const dialog = await within(canvasElement.ownerDocument.body).findByRole("alertdialog");
      await userEvent.click(within(dialog).getByRole("button", { name: "Remove image" }));
      await expect(within(dialog).getByRole("button", { name: "Working…" })).toBeDisabled();
      await expect(within(dialog).getByRole("button", { name: "Cancel" })).toBeDisabled();
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(dialog).toBeVisible());
      await expect(args.onConfirm).toHaveBeenCalledOnce();
      fixture_confirmation.pending.resolve();
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
    } finally {
      fixture_confirmation.pending.resolve();
    }
  },
};
