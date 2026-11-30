import { useState, type ComponentProps, type ReactElement } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within, waitFor } from "storybook/test";
import { FormDialog } from "../../FormDialog";
import { Input } from "../../Input";
import { Button } from "../../Button";
import { fixture_formDialogAction } from "./fixtures";

const meta: Meta<typeof FormDialog> = {
  title: "@alexgorbatchev/shadcn/components/overlays/FormDialog",
  component: FormDialog,
  tags: ["autodocs", "test"],
  args: {
    open: false,
    onOpenChange: fn(),
    title: "Edit project",
    description: "Change the project name.",
    submitLabel: "Save project",
    onSubmit: fn((event) => event.preventDefault()),
    children: <Input aria-label="Project name" defaultValue="Example" />,
  },
  render: function Example(args): ReactElement {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Edit project</Button>
        <FormDialog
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
type Story = StoryObj<typeof FormDialog>;

export const Submit: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await userEvent.click(within(dialog).getByRole("textbox", { name: "Project name" }));
    await userEvent.keyboard(" revised{Enter}");
    await expect(args.onSubmit).toHaveBeenCalledOnce();
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(args.onOpenChange).toHaveBeenCalledWith(false);
  },
};
export const Busy: Story = {
  args: { isBusy: true },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(within(dialog).queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
    await expect(within(dialog).getByRole("button", { name: "Cancel" })).toBeDisabled();
    await expect(within(dialog).getByRole("button", { name: "Save project" })).toBeDisabled();
    await userEvent.keyboard("{Escape}");
    const backdrop = canvasElement.ownerDocument.querySelector('[data-slot="dialog-overlay"]') as HTMLElement;
    await expect(backdrop).toBeInTheDocument();
    await userEvent.click(backdrop);
    await expect(dialog).toBeVisible();
    await expect(args.onOpenChange).not.toHaveBeenCalled();
    await userEvent.click(within(dialog).getByRole("textbox", { name: "Project name" }));
    await userEvent.keyboard("{Enter}");
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};
export const ConsentOnly: Story = {
  args: {
    onSubmit: undefined,
    submitLabel: undefined,
    primaryAction: <Button onClick={fixture_formDialogAction}>Review changes</Button>,
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await expect(dialog.querySelector("form")).toBeNull();
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.click(within(dialog).getByRole("button", { name: "Review changes" }));
    await expect(fixture_formDialogAction).toHaveBeenCalledOnce();
    await expect(dialog).toBeVisible();
    await expect(args.onOpenChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const DoneOnly: Story = {
  args: { onSubmit: undefined, submitLabel: undefined, cancelLabel: "Done" },
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await expect(within(dialog).queryByRole("button", { name: "Cancel" })).not.toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: "Done" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const LongContent: Story = {
  args: {
    children: Array.from({ length: 60 }, (_, index) => <p key={index}>Project detail {index + 1}</p>),
    error: "Save failed. Retry after checking the project.",
  },
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    const heading = within(dialog).getByRole("heading", { name: "Edit project" });
    const save = within(dialog).getByRole("button", { name: "Save project" });
    await waitFor(() => expect(save).toBeVisible());
    const viewport = dialog.querySelector('[data-slot="scroll-area-viewport"]') as HTMLElement;
    await expect(viewport).toBeInTheDocument();
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
    const headerTop = heading.getBoundingClientRect().top;
    const footerTop = save.getBoundingClientRect().top;
    viewport.scrollTo({ top: viewport.scrollHeight, behavior: "instant" });
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
    await expect(heading.getBoundingClientRect().top).toBe(headerTop);
    await expect(save.getBoundingClientRect().top).toBe(footerTop);
    const alert = within(viewport).getByRole("alert");
    await expect(alert).toBeVisible();
    await expect(alert.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    await expect(dialog.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    await expect(dialog.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
  },
};

export const Fullscreen: Story = {
  args: { size: "fullscreen" },
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await waitFor(() => expect(dialog).toBeVisible());
    const footer = dialog.querySelector('[data-slot="dialog-footer"]') as HTMLElement;
    const viewport = dialog.querySelector('[data-slot="scroll-area-viewport"]') as HTMLElement;
    await expect(footer).toBeInTheDocument();
    await expect(viewport).toBeInTheDocument();
    // In a fullscreen form dialog, the body stretches to pin the footer at the bottom edge.
    await expect(
      Math.abs(footer.getBoundingClientRect().bottom - dialog.getBoundingClientRect().bottom),
    ).toBeLessThanOrEqual(2);
    await expect(viewport.getBoundingClientRect().height).toBeGreaterThan(100);
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
  },
};

const errorLines = ["The change was not saved.", "Reload the project.", "Then try again."];
const errors = [1, 2, 3].flatMap((lines) => [true, false].map((hasAction) => ({ lines, hasAction })));

/** A dialog that shows each error in turn, the message and its action passed together as the error. */
function ErrorDialog(args: ComponentProps<typeof FormDialog>): ReactElement {
  const [index, setIndex] = useState(0);
  const current = errors[index];
  return (
    <FormDialog
      {...args}
      open
      error={
        current && (
          <>
            <p data-message>
              {errorLines.slice(0, current.lines).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            {current.hasAction && <Button>Reload project</Button>}
          </>
        )
      }
    >
      <Button onClick={() => setIndex((shown) => shown + 1)}>Next error</Button>
    </FormDialog>
  );
}

/** The error's icon is centred on the message, however many lines it takes, with an action below it or without one. */
export const ErrorIconLight: Story = {
  globals: { theme: "light" },
  render: ErrorDialog,
  play: async ({ canvasElement, userEvent }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await waitFor(() => expect(dialog).toBeVisible());
    await waitFor(() => expect(dialog.getAnimations()).toHaveLength(0));
    for (const { lines, hasAction } of errors) {
      const alert = within(dialog).getByRole("alert");
      const message = alert.querySelector("[data-message]") as HTMLElement;
      const rect = message.getBoundingClientRect();
      const lineHeight = Number.parseFloat(getComputedStyle(message).lineHeight);
      await expect(Math.round(rect.height / lineHeight)).toBe(lines);
      const icon = (alert.querySelector("svg") as SVGElement).getBoundingClientRect();
      const offset = Math.abs(icon.top + icon.height / 2 - (rect.top + rect.height / 2));
      await expect(offset, `${lines} lines, ${hasAction ? "action" : "no action"}`).toBeLessThanOrEqual(1);
      await expect(icon.right).toBeLessThan(rect.left);
      const action = within(alert).queryByRole("button", { name: "Reload project" });
      if (hasAction) await expect(action).toBeVisible();
      else await expect(action).not.toBeInTheDocument();
      await userEvent.click(within(dialog).getByRole("button", { name: "Next error" }));
    }
    await expect(within(dialog).queryByRole("alert")).not.toBeInTheDocument();
  },
};
export const ErrorIconDark: Story = { ...ErrorIconLight, globals: { theme: "dark" } };
