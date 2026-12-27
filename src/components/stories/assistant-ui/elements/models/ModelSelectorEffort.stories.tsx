import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, within } from "storybook/test";

import { ModelSelectorEffort } from "../../../../assistant-ui/elements/ModelSelectorEffort.js";
import { ModelSelectorFixture } from "../fixtures/modelSelector.js";
import { ModelSelectorList } from "../../../../assistant-ui/elements/ModelSelectorList.js";
const meta: Meta<typeof ModelSelectorEffort> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorEffort",
  component: ModelSelectorEffort,
  tags: ["autodocs", "test"],

  render: (args) => (
    <ModelSelectorFixture defaultValue="reasoning">
      <ModelSelectorList />
      <ModelSelectorEffort {...args} />
    </ModelSelectorFixture>
  ),
};
export default meta;
type Story = StoryObj<typeof ModelSelectorEffort>;
const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox", { name: "Choose model" }));
    const high = await canvas.findByRole("button", { name: "High" });
    await userEvent.click(high);
    await expect(high).toHaveAttribute("aria-pressed", "true");
    // Enter presses the focused effort; the model list around it neither selects a model nor closes.
    await userEvent.keyboard("{ArrowLeft}{Enter}");
    await waitFor(() => expect(canvas.getByRole("button", { name: "Med" })).toHaveAttribute("aria-pressed", "true"));
    await expect(high).toHaveAttribute("aria-pressed", "false");
    await expect(canvas.getAllByRole("option")).not.toHaveLength(0);
  },
};
export { Default as ModelSelectorEffort };
