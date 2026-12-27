import { useState } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import {
  boundaryContrast,
  contrast,
  minimumBoundaryContrast,
  paint,
  surfaceBehind,
} from "../../../../../../.storybook/controlBoundary.js";
import { MobileComposer } from "../../../../assistant-ui/elements/MobileComposer.js";

const meta: Meta<typeof MobileComposer> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/composer/MobileComposer",
  component: MobileComposer,
  tags: ["autodocs", "test"],
  args: {
    value: "",
    keyboardOpen: false,
    running: false,
    actions: ["Explain", "Summarize"],
    onSend: fn(),
    onStop: fn(),
    onAttach: fn(),
    onAction: fn(),
    onValueChange: fn(),
    onFocus: fn(),
  },
};
export default meta;
type Story = StoryObj<typeof MobileComposer>;

export const Compose: Story = {
  args: { keyboardOpen: false },
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    const [keyboardOpen, setKeyboardOpen] = useState(args.keyboardOpen);
    return (
      <MobileComposer
        {...args}
        value={value}
        keyboardOpen={keyboardOpen}
        onFocus={() => {
          setKeyboardOpen(true);
          args.onFocus?.();
        }}
        onValueChange={(next) => {
          setValue(next);
          args.onValueChange?.(next);
        }}
      />
    );
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Send" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Explain" }));
    await expect(args.onAction).toHaveBeenCalledWith("Explain");
    await userEvent.click(canvas.getByRole("button", { name: "Add an attachment" }));
    await expect(args.onAttach).toHaveBeenCalledTimes(1);
    await userEvent.type(canvas.getByRole("textbox", { name: "Message" }), "Explain this{Enter}");
    await expect(args.onFocus).toHaveBeenCalled();
    await expect(args.onValueChange).toHaveBeenLastCalledWith("Explain this");
    await expect(args.onSend).toHaveBeenCalledTimes(1);
    await expect(canvas.getByText("return to send")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Send" }));
    await expect(args.onSend).toHaveBeenCalledTimes(2);
  },
};

export const OverflowActions: Story = {
  args: { actions: ["Explain", "Summarize", "Suggest a title", "Translate"] },
  render: (args) => (
    <div className="w-full max-w-[272px]">
      <MobileComposer {...args} />
    </div>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const toolbar = canvas.getByRole("toolbar", { name: "Message actions" });
    const more = await within(toolbar).findByRole("button", { name: "More actions" });
    await expect(toolbar.scrollWidth).toBeLessThanOrEqual(toolbar.clientWidth + 1);
    await expect(boundaryContrast(more)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    more.focus();
    await userEvent.keyboard("{Enter}");
    const menu = await within(canvasElement.ownerDocument.body).findByRole("menu");
    const first = within(menu).getAllByRole("menuitem")[0];
    await waitFor(() => expect(first).toHaveFocus());
    const last = within(menu).getByRole("menuitem", { name: "Translate" });
    await userEvent.keyboard("{End}");
    await waitFor(() => expect(last).toHaveFocus());
    const field = canvas.getByRole("textbox", { name: "Message" }).closest('[role="group"]')!;
    await waitFor(() => {
      const bounds = field.getBoundingClientRect();
      const popup = menu.getBoundingClientRect();
      expect(Math.max(popup.top - bounds.bottom, bounds.top - popup.bottom)).toBeGreaterThanOrEqual(4);
    });
    const style = getComputedStyle(last);
    await expect(style.outlineStyle).toBe("solid");
    await expect(style.outlineWidth).toBe("1px");
    const fill = paint(style.backgroundColor, surfaceBehind(last));
    await expect(contrast(paint(style.outlineColor, fill), fill)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    await userEvent.keyboard("{Enter}");
    await expect(args.onAction).toHaveBeenCalledWith("Translate");
    await waitFor(() => expect(more).toHaveFocus());
  },
};

export const Running: Story = {
  args: { value: "Continue", running: true, keyboardOpen: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByText("return to send")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("textbox", { name: "Message" }));
    await userEvent.keyboard("{Enter}");
    await expect(args.onSend).not.toHaveBeenCalled();
    await expect(canvas.queryByText("return to send")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button", { name: "Explain" })).not.toBeInTheDocument();
    const group = canvas.getByRole("textbox", { name: "Message" }).closest('[role="group"]')!.getBoundingClientRect();
    for (const name of ["Add an attachment", "Stop"]) {
      const action = canvas.getByRole("button", { name });
      const button = action.getBoundingClientRect();
      const icon = action.querySelector("svg")!.getBoundingClientRect();
      await expect(
        Math.min(
          icon.top - button.top,
          button.bottom - icon.bottom,
          icon.left - button.left,
          button.right - icon.right,
        ),
      ).toBeGreaterThanOrEqual(2);
      const edge = Math.min(button.left - group.left, group.right - button.right);
      await expect(edge).toBeGreaterThanOrEqual(3);
      await expect(button.top - group.top).toBeCloseTo(edge, 0);
      await expect(group.bottom - button.bottom).toBeCloseTo(edge, 0);
    }
    await userEvent.click(canvas.getByRole("button", { name: "Stop" }));
    await expect(args.onStop).toHaveBeenCalledTimes(1);
  },
};

export const RunningWithoutDraft: Story = {
  args: { value: "", running: true, keyboardOpen: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("textbox", { name: "Message" }));
    await userEvent.keyboard("{Enter}");
    await expect(args.onSend).not.toHaveBeenCalled();
    await expect(canvas.getByRole("button", { name: "Stop" })).toBeEnabled();
    await expect(canvas.queryByText("return to send")).not.toBeInTheDocument();
  },
};

export const ReadOnly: Story = {
  args: {
    value: "Read only message",
    onValueChange: undefined,
    onAttach: undefined,
    onAction: undefined,
    onSend: undefined,
    onStop: undefined,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("textbox", { name: "Message" })).toHaveAttribute("readonly");
    await expect(canvas.getByRole("button", { name: "Add an attachment" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Explain" })).toBeDisabled();
    await expect(canvas.queryByRole("button", { name: "Send" })).not.toBeInTheDocument();
  },
};
