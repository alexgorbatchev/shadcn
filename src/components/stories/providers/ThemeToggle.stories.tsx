import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { useState, type ReactElement } from "react";
import { ThemeProvider } from "../../ThemeProvider";
import { ThemeToggle } from "../../ThemeToggle";
import { Text } from "../../Text";
import { useTheme } from "../../../hooks/useTheme";
import type { ThemeMode } from "../../../theme/types";

function ThemeStatus(): ReactElement {
  const { theme } = useTheme();
  return (
    <Text role="status" tone="muted">
      Preference: {theme}
    </Text>
  );
}

const meta: Meta<typeof ThemeToggle> = {
  title: "@alexgorbatchev/shadcn/components/providers/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs", "test"],
  parameters: { docs: { story: { inline: false, iframeHeight: 120 } } },
  render: function Example(args): ReactElement {
    const [theme, setTheme] = useState<ThemeMode>("dark");
    return (
      <ThemeProvider controlledTheme={{ theme, setTheme }}>
        <div className="flex w-80 flex-col gap-3">
          <ThemeToggle {...args} />
          <ThemeStatus />
        </div>
      </ThemeProvider>
    );
  },
};
export default meta;
type Story = StoryObj<typeof ThemeToggle>;

export const Icons: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.ownerDocument.documentElement;
    await expect(canvas.getByRole("group", { name: "Color theme" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Dark theme" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Light theme" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Preference: light");
    await expect(root).toHaveAttribute("data-theme", "light");
    // One choice always stays pressed.
    await userEvent.click(canvas.getByRole("button", { name: "Light theme" }));
    await expect(canvas.getByRole("button", { name: "Light theme" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "System theme" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Preference: system");
  },
};

export const Labels: Story = {
  args: { display: "label", layout: "fill", spacing: 0, "aria-label": "Theme" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole("group", { name: "Theme" });
    await expect(group.getBoundingClientRect().width).toBe(320);
    await userEvent.click(canvas.getByRole("button", { name: "Light" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Preference: light");
    await userEvent.click(canvas.getByRole("button", { name: "Dark" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Preference: dark");
  },
};
