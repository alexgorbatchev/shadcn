import { useState, type ComponentProps, type ReactElement } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, within, waitFor } from "storybook/test";
import { ArrowRightIcon, CheckIcon, CircleAlertIcon, EyeIcon, PencilIcon, PlusIcon, RefreshCwIcon } from "lucide-react";
import { Alert, AlertDescription } from "../../Alert";
import { FormDialog } from "../../FormDialog";
import { Input } from "../../Input";
import { Button } from "../../Button";
import { fixture_formDialogAction } from "./fixtures";

function ProjectFormExample({ trigger, ...args }: ComponentProps<typeof FormDialog> & { trigger: ReactElement }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{trigger}</Button>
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
}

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
  render: (args) => (
    <ProjectFormExample
      {...args}
      trigger={
        <>
          <PencilIcon data-icon="inline-start" />
          <span>Edit project</span>
        </>
      }
    />
  ),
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
    primaryAction: (
      <Button onClick={fixture_formDialogAction}>
        <EyeIcon data-icon="inline-start" />
        Review changes
      </Button>
    ),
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
  args: {
    onSubmit: undefined,
    submitLabel: undefined,
    cancelLabel: "Done",
    cancelIcon: <CheckIcon aria-hidden="true" data-icon="inline-start" />,
  },
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await expect(within(dialog).queryByRole("button", { name: "Cancel" })).not.toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: "Done" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
/** `submitIcon` replaces the check mark where the action means something more specific, such as adding. */
export const SubmitIcon: Story = {
  args: {
    title: "Add project",
    description: "Name the project to add.",
    children: <Input aria-label="Project name" />,
    submitLabel: "Add project",
    submitIcon: <PlusIcon aria-hidden="true" data-icon="inline-start" />,
  },
  render: (args) => (
    <ProjectFormExample
      {...args}
      trigger={
        <>
          <PlusIcon data-icon="inline-start" />
          <span>Add project</span>
        </>
      }
    />
  ),
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Add project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Add project" });
    const submit = within(dialog).getByRole("button", { name: "Add project" });
    await waitFor(() => expect(submit).toBeVisible());
    await expect(submit.querySelector("svg")).not.toBeNull();
    // The scrolling body clips what leaves it, so a field keeps the 4px that its focus ring takes.
    const field = within(dialog).getByRole("textbox").getBoundingClientRect();
    const viewport = dialog.querySelector('[data-slot="scroll-area-viewport"]')!.getBoundingClientRect();
    await expect(field.left - viewport.left).toBeGreaterThanOrEqual(4);
    await expect(viewport.right - field.right).toBeGreaterThanOrEqual(4);
    await expect(field.top - viewport.top).toBeGreaterThanOrEqual(4);
  },
};
export const LongContent: Story = {
  args: {
    children: (
      <>
        {Array.from({ length: 60 }, (_, index) => (
          <p key={index}>Project detail {index + 1}</p>
        ))}
        <Input aria-label="Project reference" defaultValue="Example" />
      </>
    ),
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
    // The error is in view without scrolling, between the body and the button that caused it.
    const alert = within(dialog).getByRole("alert");
    const alertBox = alert.getBoundingClientRect();
    await expect(alertBox.top).toBeGreaterThanOrEqual(viewport.getBoundingClientRect().bottom);
    await expect(alertBox.bottom).toBeLessThanOrEqual(save.getBoundingClientRect().top);
    const headerTop = heading.getBoundingClientRect().top;
    const footerTop = save.getBoundingClientRect().top;
    viewport.scrollTo({ top: viewport.scrollHeight, behavior: "instant" });
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
    await expect(heading.getBoundingClientRect().top).toBe(headerTop);
    await expect(save.getBoundingClientRect().top).toBe(footerTop);
    await expect(alert.getBoundingClientRect().top).toBe(alertBox.top);
    const input = within(viewport).getByRole("textbox", { name: "Project reference" });
    await userEvent.click(input);
    await expect(input).toHaveFocus();
    const scrollbar = dialog.querySelector('[data-slot="scroll-area-scrollbar"][data-orientation="vertical"]')!;
    await expect(scrollbar).toBeInTheDocument();
    const scrollbarLeft = scrollbar.getBoundingClientRect().left;
    await expect(input.getBoundingClientRect().right + 3).toBeLessThanOrEqual(scrollbarLeft);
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
const onReload = fn();

function renderErrorLines(lines: number): ReactElement {
  return (
    <p data-message={lines}>
      {errorLines.slice(0, lines).map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </p>
  );
}

/** A dialog that shows each error in turn, with and without an action. */
function ErrorDialog(args: ComponentProps<typeof FormDialog>): ReactElement {
  const [index, setIndex] = useState(0);
  const current = errors[index];
  return (
    <FormDialog
      {...args}
      open
      error={current && renderErrorLines(current.lines)}
      errorAction={
        current?.hasAction && (
          <Button onClick={onReload}>
            <RefreshCwIcon data-icon="inline-start" />
            Reload project
          </Button>
        )
      }
    >
      <Button onClick={() => setIndex((shown) => shown + 1)}>
        <ArrowRightIcon data-icon="inline-start" className="rtl:rotate-180" />
        Next error
      </Button>
    </FormDialog>
  );
}

async function expectIconBesideMessage(alert: HTMLElement): Promise<void> {
  const message = alert.querySelector("[data-message]") as HTMLElement;
  const rect = message.getBoundingClientRect();
  const lineHeight = Number.parseFloat(getComputedStyle(message).lineHeight);
  await expect(Math.round(rect.height / lineHeight)).toBe(Number(message.dataset.message));
  const icon = (alert.querySelector("svg") as SVGElement).getBoundingClientRect();
  // The icon stays on the first line, however many follow it.
  const offset = Math.abs(icon.top + icon.height / 2 - (rect.top + lineHeight / 2));
  await expect(offset, `${message.dataset.message} lines`).toBeLessThanOrEqual(1);
  await expect(rect.left - icon.right).toBeCloseTo(8, 0);
  const action = within(alert).queryByRole("button", { name: "Reload project" });
  if (!action) return;
  await expect(action.getBoundingClientRect().top).toBeGreaterThan(rect.bottom);
  await expect(action.getBoundingClientRect().left).toBeCloseTo(rect.left, 0);
}

/**
 * `errorAction` stands below the error's message and leaves the icon on the first line of the message. Both are in the one alert,
 * so the action's label is announced after the message. Using the action does not submit the form.
 */
export const ErrorActionLight: Story = {
  parameters: { docs: { story: { inline: false, height: "440px" } } },
  globals: { theme: "light" },
  render: ErrorDialog,
  play: async ({ canvasElement, userEvent, args }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await waitFor(() => expect(dialog).toBeVisible());
    await waitFor(() => expect(dialog.getAnimations()).toHaveLength(0));
    onReload.mockClear();
    for (const { lines, hasAction } of errors) {
      const alert = within(dialog).getByRole("alert");
      const message = errorLines.slice(0, lines).join("");
      await expect(alert).toHaveTextContent(hasAction ? `${message}Reload project` : message);
      await expectIconBesideMessage(alert);
      if (hasAction) await userEvent.click(within(alert).getByRole("button", { name: "Reload project" }));
      else await expect(within(alert).queryByRole("button")).not.toBeInTheDocument();
      await userEvent.click(within(dialog).getByRole("button", { name: "Next error" }));
    }
    await expect(onReload).toHaveBeenCalledTimes(3);
    await expect(args.onSubmit).not.toHaveBeenCalled();
    await expect(within(dialog).queryByRole("alert")).not.toBeInTheDocument();
  },
};
export const ErrorActionDark: Story = { ...ErrorActionLight, globals: { theme: "dark" } };

/** Enter in a field submits the form once, and Enter on the error's action runs only the action. */
export const ErrorActionKeyboard: Story = {
  args: {
    error: renderErrorLines(1),
    errorAction: (
      <>
        <Button onClick={onReload}>
          <RefreshCwIcon data-icon="inline-start" />
          Reload project
        </Button>
        <button type="button" onClick={onReload}>
          Reload settings
        </button>
      </>
    ),
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await waitFor(() => expect(dialog).toBeVisible());
    onReload.mockClear();
    await userEvent.click(within(dialog).getByRole("textbox", { name: "Project name" }));
    await userEvent.keyboard("{Enter}");
    await expect(args.onSubmit).toHaveBeenCalledOnce();
    await expect(onReload).not.toHaveBeenCalled();
    for (const [index, name] of ["Reload project", "Reload settings"].entries()) {
      await userEvent.tab();
      await expect(within(dialog).getByRole("button", { name })).toHaveFocus();
      await userEvent.keyboard("{Enter}");
      await expect(onReload).toHaveBeenCalledTimes(index + 1);
    }
    await expect(args.onSubmit).toHaveBeenCalledOnce();
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
  },
};

/** A number from a condition such as `count && <Button />` stays in the actions row, outside the message. */
export const ErrorActionNumber: Story = {
  args: { error: renderErrorLines(1), errorAction: 0 },
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await waitFor(() => expect(dialog).toBeVisible());
    const alert = within(dialog).getByRole("alert");
    await expect(alert.querySelector('[data-slot="alert-actions"]')).toHaveTextContent("0");
    await expectIconBesideMessage(alert);
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
  },
};

/** Without an error there is no alert, and its action is not shown. */
export const ErrorActionWithoutError: Story = {
  args: {
    errorAction: (
      <Button>
        <RefreshCwIcon data-icon="inline-start" />
        Reload project
      </Button>
    ),
  },
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(within(dialog).queryByRole("alert")).not.toBeInTheDocument();
    await expect(within(dialog).queryByRole("button", { name: "Reload project" })).not.toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
  },
};

/** The error and its action stay in view, above the footer, while a long body scrolls. */
export const ErrorActionInScrollingBody: Story = {
  args: {
    children: Array.from({ length: 60 }, (_, index) => <p key={index}>Project detail {index + 1}</p>),
    error: renderErrorLines(2),
    errorAction: (
      <Button>
        <RefreshCwIcon data-icon="inline-start" />
        Reload project
      </Button>
    ),
  },
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Edit project" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await waitFor(() => expect(dialog).toBeVisible());
    await waitFor(() => expect(dialog.getAnimations()).toHaveLength(0));
    const viewport = dialog.querySelector('[data-slot="scroll-area-viewport"]') as HTMLElement;
    const alert = within(dialog).getByRole("alert");
    const before = alert.getBoundingClientRect();
    await expect(before.top).toBeGreaterThanOrEqual(viewport.getBoundingClientRect().bottom);
    await expectIconBesideMessage(alert);
    viewport.scrollTo({ top: viewport.scrollHeight, behavior: "instant" });
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
    await expect(alert.getBoundingClientRect().top).toBe(before.top);
    await userEvent.click(within(alert).getByRole("button", { name: "Reload project" }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
  },
};

function NoAction(): null {
  return null;
}

/** An action that renders nothing leaves the alert as tall as one without an action. */
export const ErrorActionRenderingNothing: Story = {
  parameters: { docs: { story: { inline: false, height: "440px" } } },
  render: (args) => (
    <FormDialog {...args} open error="The change was not saved." errorAction={<NoAction />}>
      <Alert variant="destructive">
        <CircleAlertIcon aria-hidden="true" />
        <AlertDescription>The change was not saved.</AlertDescription>
      </Alert>
    </FormDialog>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Edit project" });
    await waitFor(() => expect(dialog).toBeVisible());
    await waitFor(() => expect(dialog.getAnimations()).toHaveLength(0));
    const [plain, error] = within(dialog).getAllByRole("alert");
    await expect(error.querySelector('[data-slot="alert-actions"]')).toBeInTheDocument();
    await expect(error.getBoundingClientRect().height).toBeCloseTo(plain.getBoundingClientRect().height, 1);
  },
};
