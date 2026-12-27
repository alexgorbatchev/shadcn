import { within } from "storybook/test";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent } from "storybook/test";
import { SettingsPanel } from "../../../../assistant-ui/elements/SettingsPanel.js";
const meta: Meta<typeof SettingsPanel> = {
  component: SettingsPanel,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/SettingsPanel",
  render: (args) => <SettingsPanel {...args} />,
  tags: ["autodocs", "test"],
};
export default meta;
type Story = StoryObj<typeof SettingsPanel>;
export const Default: Story = {
  args: {
    model: "Fast",
    models: ["Fast", "Deep"],
    systemPrompt: "Review project source",
    temperature: 0.5,
    toggles: [{ key: "sources", label: "Include sources", detail: "Cite references", on: true }],
    onModelChange: fn(),
    onSystemPromptChange: fn(),
    onTemperatureChange: fn(),
    onToggle: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = await within(canvasElement);
    const fast = canvas.getByRole("button", { name: "Fast" });
    const deep = canvas.getByRole("button", { name: "Deep" });
    await expect(fast).toHaveAttribute("aria-pressed", "true");
    await expect(deep).toHaveAttribute("aria-pressed", "false");
    // Joined buttons share one border, so the first is a pixel wider.
    const widthDifference = fast.getBoundingClientRect().width - deep.getBoundingClientRect().width;
    await expect(Math.abs(widthDifference)).toBeLessThanOrEqual(1);
    await userEvent.click(fast);
    await expect(args.onModelChange).not.toHaveBeenCalled();
    await userEvent.click(deep);
    await expect(args.onModelChange).toHaveBeenCalledWith("Deep");
    await userEvent.click(canvas.getByRole("switch", { name: "Include sources" }));
    await expect(args.onToggle).toHaveBeenCalledWith("sources");
    await userEvent.type(canvas.getByRole("textbox", { name: "System prompt" }), "!");
    await expect(args.onSystemPromptChange).toHaveBeenCalledWith("Review project source!");
    await userEvent.click(canvas.getByRole("slider", { name: "Temperature" }));
    await userEvent.keyboard("{ArrowRight}");
    await expect(args.onTemperatureChange).toHaveBeenCalledWith(0.6);
  },
};
export const LightTheme: Story = { ...Default, globals: { theme: "light" }, play: Default.play };
export const DarkTheme: Story = { ...Default, globals: { theme: "dark" }, play: Default.play };
export const ReadOnly: Story = {
  ...Default,
  args: { ...Default.args, onToggle: undefined },
  play: async ({ canvasElement }) => {
    const canvas = await within(canvasElement);
    await expect(canvas.getByRole("switch", { name: "Include sources" })).toHaveAttribute("aria-disabled", "true");
  },
};
export const ReadOnlyModel: Story = {
  ...Default,
  args: { ...Default.args, onModelChange: undefined, onSystemPromptChange: undefined },
  play: async ({ canvasElement }) => {
    const models = within(within(canvasElement).getByRole("group", { name: "Model" }));
    await expect(models.getByText("Fast")).toHaveAttribute("aria-current", "true");
    await expect(models.getByText("Deep")).not.toHaveAttribute("aria-current");
    await expect(models.queryByRole("button")).not.toBeInTheDocument();
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Read only")).toBeVisible();
    const prompt = canvas.getByRole("textbox", { name: "System prompt" });
    await expect(prompt).toHaveAttribute("readonly");
    await userEvent.type(prompt, "!");
    await expect(prompt).toHaveValue("Review project source");
  },
};
