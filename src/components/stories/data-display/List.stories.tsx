import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { TriangleAlertIcon } from "lucide-react";
import { expect, within } from "storybook/test";
import { Alert, AlertDescription, AlertTitle } from "../../Alert";
import { List } from "../../List";

const meta: Meta<typeof List> = {
  title: "@alexgorbatchev/shadcn/components/data-display/List",
  component: List,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "List is a plain bulleted list, or a numbered one with `ordered`, for a few points on an app's own screen. It takes the color and size of the text around it, so it also fits an alert. `gap` sets the space between items (none, sm, md). For rows with their own surface use `ItemGroup`; rendered documents style their lists with `typeset`.",
      },
    },
  },
  argTypes: { gap: { control: "select", options: ["none", "sm", "md"] } },
  render: (args) => (
    <List {...args} aria-label="Before you leave">
      <li>Close the windows</li>
      <li>Turn off the heating</li>
      <li>Take the keys</li>
    </List>
  ),
};
export default meta;
type Story = StoryObj<typeof List>;

export const Bulleted: Story = {
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list", { name: "Before you leave" });
    await expect(list.localName).toBe("ul");
    await expect(getComputedStyle(list).listStyleType).toBe("disc");
    await expect(within(list).getAllByRole("listitem")).toHaveLength(3);
  },
};

export const Numbered: Story = {
  args: { ordered: true, gap: "md" },
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list", { name: "Before you leave" });
    await expect(list.localName).toBe("ol");
    await expect(getComputedStyle(list).listStyleType).toBe("decimal");
  },
};

export const InAnAlert: Story = {
  render: () => (
    <Alert variant="warning">
      <TriangleAlertIcon />
      <AlertTitle>Two permissions are missing</AlertTitle>
      <AlertDescription>
        <List aria-label="Missing permissions">
          <li>Read the calendar</li>
          <li>Read the contacts</li>
        </List>
      </AlertDescription>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list", { name: "Missing permissions" });
    await expect(getComputedStyle(list).color).toBe(getComputedStyle(list.parentElement!).color);
    await expect(getComputedStyle(list).fontSize).toBe(getComputedStyle(list.parentElement!).fontSize);
  },
};
