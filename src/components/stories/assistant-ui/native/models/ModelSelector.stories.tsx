import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { expect, waitFor, within } from "storybook/test";
import { ModelSelector } from "../../../../assistant-ui/native/ModelSelector.js";
import { Thread } from "../../../../assistant-ui/native/Thread.js";
import { NativeRuntimeFixture } from "../helpers.js";
import { fixture_modelContextAdapter } from "../fixtures.js";

const meta: Meta<typeof ModelSelector> = {
  component: ModelSelector,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/native/models/ModelSelector",
  tags: ["autodocs", "test"],
  args: {
    models: [
      { id: "fast", name: "Fast" },
      { id: "reasoning", name: "Reasoning", efforts: true },
    ],
    defaultValue: "fast",
    defaultEffort: "medium",
  },
  render: (args) => (
    <NativeRuntimeFixture adapter={fixture_modelContextAdapter}>
      <ModelSelector {...args} />
      <Thread autoFocus={false} />
    </NativeRuntimeFixture>
  ),
};
export default meta;
type Story = StoryObj<typeof ModelSelector>;
export const ModelContext: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);
    const popup = await canvas.findByRole("dialog", { name: "Choose model" });
    await waitFor(() => {
      const triggerBox = trigger.getBoundingClientRect();
      const popupBox = popup.getBoundingClientRect();
      expect(Math.abs(triggerBox.width - popupBox.width)).toBeLessThan(1);
      expect(Math.abs(triggerBox.left - popupBox.left)).toBeLessThan(1);
    });
    await userEvent.click(await canvas.findByRole("option", { name: "Reasoning" }));
    await waitFor(() => expect(canvas.queryByRole("option")).not.toBeInTheDocument());
    {
      const input = await within(canvasElement.ownerDocument.body).findByRole("textbox", { name: "Message input" });
      await userEvent.clear(input);
      await userEvent.type(input, "Report selected model");
    }
    await userEvent.click(canvas.getByRole("button", { name: "Send Message" }));
    await waitFor(() => expect(canvas.getByText(/Model: reasoning/)).toBeVisible());
    await expect(canvas.getByText(/Effort: medium/)).toBeVisible();
  },
};
