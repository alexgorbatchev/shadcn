import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ModelSelector } from "../../../../assistant-ui/elements/ModelSelector.js";
const meta: Meta<typeof ModelSelector> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelector",
  component: ModelSelector,
  tags: ["autodocs", "test"],
  args: {
    models: [
      { id: "fast", name: "Fast" },
      { id: "reasoning", name: "Reasoning" },
    ],
    onValueChange: fn(),
  },
};
export default meta;
type Story = StoryObj<typeof ModelSelector>;
export const Keyboard: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.tab();
    await expect(within(canvasElement).getByRole("combobox")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    // The popup takes focus after it opens, not in the same frame.
    await waitFor(() => expect(within(document.body).getByRole("combobox", { name: "Model" })).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledWith("reasoning");
  },
};
export const Searchable: Story = {
  args: { searchable: true, popupWidth: "compact" },
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole("combobox");
    await userEvent.click(trigger);
    const popup = await within(document.body).findByRole("dialog", { name: "Choose model" });
    await expect(popup.getBoundingClientRect().width).toBeGreaterThan(trigger.getBoundingClientRect().width);
    await userEvent.type(await within(document.body).findByRole("combobox", { name: "Model" }), "Reasoning");
    await expect(within(document.body).getAllByRole("option")).toHaveLength(1);
    await userEvent.keyboard("{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledWith("reasoning");
  },
};
