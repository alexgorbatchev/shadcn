import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { HouseIcon, SettingsIcon, ShieldIcon, UsersIcon } from "lucide-react";
import { expect, within } from "storybook/test";
import { TabBar } from "../../TabBar";
import { Text } from "../../Text";

const meta: Meta<typeof TabBar> = {
  title: "@alexgorbatchev/shadcn/components/navigation/TabBar",
  component: TabBar,
  tags: ["autodocs", "test"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "TabBar holds an app's few main pages at the bottom of the screen, each an icon above its name. The current page takes `active`, a count of waiting items takes `badge`, and a router link goes in `render` instead of `href`. `sticky` keeps the bar at the bottom of the window while the page scrolls. On a wide screen the tabs stay together in the middle. For an app with a sidebar use `AppShell` with `tabs`, which shows this bar on phones only.",
      },
    },
  },
  args: {
    label: "Main",
    items: [
      { id: "home", label: "Home", icon: <HouseIcon />, href: "#home", active: true },
      { id: "people", label: "People", icon: <UsersIcon />, href: "#people", badge: 3 },
      { id: "admin", label: "Admin", icon: <ShieldIcon />, href: "#admin", badge: 0 },
      { id: "settings", label: "Settings", icon: <SettingsIcon />, render: <a href="#settings" data-router="" /> },
    ],
  },
};
export default meta;
type Story = StoryObj<typeof TabBar>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole("navigation", { name: "Main" });
    const links = within(nav).getAllByRole("link");
    await expect(links).toHaveLength(4);
    await expect(links[0]).toHaveAttribute("aria-current", "page");
    await expect(links[1]).not.toHaveAttribute("aria-current");
    await expect(links[1]).toHaveTextContent("People3");
    await expect(links[2]).toHaveTextContent("Admin");
    await expect(links[2]).not.toHaveTextContent("0");
    await expect(links[3]).toHaveAttribute("data-router");
    await expect(links[3]).toHaveAttribute("href", "#settings");
    for (const link of links) await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  },
};

export const Sticky: Story = {
  args: { sticky: true },
  render: (args) => (
    <div className="h-64 overflow-y-auto" tabIndex={0} role="region" aria-label="Page">
      <div className="h-[600px] p-4">
        <Text>A page longer than its window</Text>
      </div>
      <TabBar {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = canvas.getByRole("region", { name: "Page" }).getBoundingClientRect();
    const bar = canvas.getByRole("navigation", { name: "Main" }).getBoundingClientRect();
    await expect(Math.abs(bar.bottom - page.bottom)).toBeLessThanOrEqual(1);
  },
};
