import { UserPlusIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, spyOn, userEvent, waitFor, within } from "storybook/test";
import { Button } from "../../Button";
import { LinkDialog } from "../../LinkDialog";

const url = "https://app.example.com/invite/6Jr2mQ8vXk4TzN1cWb7Yp0Ls";

const meta: Meta<typeof LinkDialog> = {
  title: "@alexgorbatchev/shadcn/components/overlays/LinkDialog",
  component: LinkDialog,
  tags: ["autodocs", "test"],
  args: {
    open: false,
    onOpenChange: fn(),
    title: "Invitation link",
    description: "Send this link to the person you are inviting.",
    url,
    note: "Works once and expires on 30 December. Copy it now: it cannot be shown again.",
  },
  beforeEach: () => {
    // Headless browsers refuse the clipboard and have no share sheet; each story sets what the browser answers.
    const write = spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    return () => write.mockRestore();
  },
  render: function Example(args): ReactElement {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>
          <UserPlusIcon data-icon="inline-start" />
          Invite
        </Button>
        <LinkDialog
          {...args}
          open={open}
          onOpenChange={(next) => {
            args.onOpenChange(next);
            setOpen(next);
          }}
        />
      </>
    );
  },
};
export default meta;
type Story = StoryObj<typeof LinkDialog>;

/** Gives the browser a share sheet that answers with `share`; returns what puts the browser back. */
function withShareSheet(share: () => Promise<void>): () => void {
  const sheet = { share: fn(share), canShare: () => true };
  for (const [name, value] of Object.entries(sheet)) {
    Object.defineProperty(navigator, name, { configurable: true, value });
  }
  return () => {
    for (const name of Object.keys(sheet)) Reflect.deleteProperty(navigator, name);
  };
}

async function openDialog(canvasElement: HTMLElement): Promise<HTMLElement> {
  await userEvent.click(within(canvasElement).getByRole("button", { name: "Invite" }));
  const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Invitation link" });
  await waitFor(() => expect(dialog).toBeVisible());
  return dialog;
}

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const dialog = await openDialog(canvasElement);
    await expect(within(dialog).getByRole("textbox", { name: "Link" })).toHaveValue(url);
    await expect(dialog).toHaveTextContent("it cannot be shown again");

    await userEvent.click(within(dialog).getByRole("button", { name: "Copy link" }));
    await expect(await within(dialog).findByRole("button", { name: "Copied" })).toBeVisible();
    await expect(navigator.clipboard.writeText).toHaveBeenCalledWith(url);
    await expect(within(dialog).queryByRole("alert")).toBeNull();

    await userEvent.click(within(dialog).getByRole("button", { name: "Done" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(args.onOpenChange).toHaveBeenCalledWith(false);
  },
};

/** The dialog says the copy failed and selects the link, so it can be copied by hand. */
export const CopyRefused: Story = {
  beforeEach: () => {
    const write = spyOn(navigator.clipboard, "writeText").mockRejectedValue(
      new DOMException("Write permission denied.", "NotAllowedError"),
    );
    return () => write.mockRestore();
  },
  play: async ({ canvasElement }) => {
    const dialog = await openDialog(canvasElement);
    await userEvent.click(within(dialog).getByRole("button", { name: "Copy link" }));

    await expect(await within(dialog).findByRole("alert")).toHaveTextContent("The browser refused to copy the link.");
    const field = within(dialog).getByRole<HTMLTextAreaElement>("textbox", { name: "Link" });
    await expect(field).toHaveFocus();
    await expect(field.value.slice(field.selectionStart, field.selectionEnd)).toBe(url);
    await expect(within(dialog).getByRole("button", { name: "Try copying again" })).toBeEnabled();
  },
};

/** Devices with a share sheet, mostly phones, get a second way to hand the link over. */
export const Shareable: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
  beforeEach: () => withShareSheet(() => Promise.resolve()),
  play: async ({ canvasElement }) => {
    const dialog = await openDialog(canvasElement);
    await userEvent.click(within(dialog).getByRole("button", { name: "Share" }));
    await expect(navigator.share).toHaveBeenCalledWith({ title: "Invitation link", url });
    await expect(within(dialog).queryByRole("alert")).toBeNull();
  },
};

/** Closing the share sheet without choosing anything is not a failure. */
export const ShareCancelled: Story = {
  beforeEach: () => withShareSheet(() => Promise.reject(new DOMException("Share canceled", "AbortError"))),
  play: async ({ canvasElement }) => {
    const dialog = await openDialog(canvasElement);
    await userEvent.click(within(dialog).getByRole("button", { name: "Share" }));
    await expect(navigator.share).toHaveBeenCalled();
    await new Promise((resolve) => setTimeout(resolve, 50));
    await expect(within(dialog).queryByRole("alert")).toBeNull();
  },
};

export const ShareFailed: Story = {
  beforeEach: () => withShareSheet(() => Promise.reject(new DOMException("Denied", "NotAllowedError"))),
  play: async ({ canvasElement }) => {
    const dialog = await openDialog(canvasElement);
    await userEvent.click(within(dialog).getByRole("button", { name: "Share" }));
    await expect(await within(dialog).findByRole("alert")).toHaveTextContent("The link could not be shared.");
    // A copy that works clears the message.
    await userEvent.click(within(dialog).getByRole("button", { name: "Copy link" }));
    await waitFor(() => expect(within(dialog).queryByRole("alert")).toBeNull());
  },
};
