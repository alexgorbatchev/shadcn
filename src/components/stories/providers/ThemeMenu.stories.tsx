import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, within } from "storybook/test";
import type { ReactElement } from "react";
import { PaletteIcon } from "lucide-react";
import { Button } from "../../Button";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "../../Sidebar";
import { Text } from "../../Text";
import { ThemeMenu } from "../../ThemeMenu";
import { useTheme } from "../../../hooks/useTheme";

function ThemeStatus(): ReactElement {
  const { theme, preset } = useTheme();
  return (
    <Text role="status" tone="muted">
      Preference: {theme}, design: {preset}
    </Text>
  );
}

const meta: Meta<typeof ThemeMenu> = {
  title: "@alexgorbatchev/shadcn/components/providers/ThemeMenu",
  component: ThemeMenu,
  tags: ["autodocs", "test"],
  parameters: {
    docs: { story: { inline: false, iframeHeight: 520 } },
    persistTheme: "both",
  },
  render: function Example(args): ReactElement {
    return (
      <div className="flex w-80 flex-col items-start gap-3">
        <ThemeMenu {...args} />
        <ThemeStatus />
      </div>
    );
  },
};
export default meta;
type Story = StoryObj<typeof ThemeMenu>;

/** Chooses the color mode; the provider saves it. */
export const Mode: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const root = canvasElement.ownerDocument.documentElement;
    await userEvent.click(canvas.getByRole("button", { name: "Color theme" }));
    const menu = await page.findByRole("menu");
    await expect(within(menu).getByRole("menuitemradio", { name: "Dark" })).toBeChecked();
    await expect(within(menu).queryByRole("menuitemradio", { name: "Default" })).not.toBeInTheDocument();
    await userEvent.click(within(menu).getByRole("menuitemradio", { name: "Light" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Preference: light");
    await expect(root).toHaveAttribute("data-theme", "light");
    // The menu stays open so the choice can be compared.
    await expect(within(menu).getByRole("menuitemradio", { name: "Light" })).toBeChecked();
    await userEvent.click(within(menu).getByRole("menuitemradio", { name: "System" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Preference: system");
  },
};

/** With `presets`, a second group chooses the design. */
export const WithPresets: Story = {
  args: { presets: true },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const root = canvasElement.ownerDocument.documentElement;
    await userEvent.click(canvas.getByRole("button", { name: "Color theme" }));
    const menu = await page.findByRole("menu");
    await expect(within(menu).getAllByRole("menuitemradio")).toHaveLength(13);
    await userEvent.click(within(menu).getByRole("menuitemradio", { name: "Nord" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("design: nord");
    await expect(root).toHaveAttribute("data-theme-preset", "nord");
    await userEvent.click(within(menu).getByRole("menuitemradio", { name: "Light" }));
    await expect(root).toHaveAttribute("data-theme-preset", "nord");
    await expect(root).toHaveAttribute("data-theme", "light");
  },
};

/** A labelled button, placed on the other side of its trigger. */
export const LabelledTrigger: Story = {
  args: {
    presets: true,
    trigger: <Button variant="outline" />,
    align: "start",
    children: (
      <>
        <PaletteIcon data-icon="inline-start" />
        Appearance
      </>
    ),
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Appearance" });
    await userEvent.click(trigger);
    const menu = await page.findByRole("menu");
    await waitFor(() => expect(menu.getBoundingClientRect().left).toBeCloseTo(trigger.getBoundingClientRect().left, 0));
  },
};

/** `label` puts text after the icon of the chosen mode. */
export const Labelled: Story = {
  args: { label: "Theme", trigger: <Button variant="outline" /> },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Theme" });
    await expect(trigger.querySelector("svg")).toBeVisible();
    await userEvent.click(trigger);
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole("menuitemradio", { name: "Light" }),
    );
    await expect(trigger).toHaveAccessibleName("Theme");
  },
};

/** A label can hide its text on a narrow screen while `aria-label` keeps the name. */
export const ResponsiveLabel: Story = {
  args: {
    label: <span className="hidden sm:inline">Theme</span>,
    "aria-label": "Theme",
    trigger: <Button variant="outline" size="sm" />,
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("button", { name: "Theme" })).toBeVisible();
  },
};

/** A sidebar menu button as the trigger, opening beside it. */
export const InSidebar: Story = {
  args: {
    trigger: <SidebarMenuButton />,
    side: "right",
    align: "end",
    label: "Appearance",
  },
  render: function Example(args): ReactElement {
    return (
      <SidebarProvider className="min-h-0 w-64">
        <SidebarMenu>
          <SidebarMenuItem>
            <ThemeMenu {...args} />
          </SidebarMenuItem>
        </SidebarMenu>
        <ThemeStatus />
      </SidebarProvider>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Appearance" });
    await userEvent.click(trigger);
    const menu = await page.findByRole("menu");
    await expect(menu.getBoundingClientRect().left).toBeGreaterThanOrEqual(trigger.getBoundingClientRect().right);
  },
};

/** The trigger and the menu follow the density they are given. */
export const Densities: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-2">
      <ThemeMenu {...args} density="compact" aria-label="Compact theme" />
      <ThemeMenu {...args} density="comfortable" aria-label="Comfortable theme" />
      <ThemeMenu {...args} density="touch" aria-label="Touch theme" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const heights = within(canvasElement)
      .getAllByRole("button")
      .map((button) => button.getBoundingClientRect().height);
    await expect(heights[0]).toBeLessThan(heights[2]!);
  },
};
