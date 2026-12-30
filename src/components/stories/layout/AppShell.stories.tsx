import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { ActivityIcon, HomeIcon, MapIcon, PlayIcon, SearchIcon, SettingsIcon } from "lucide-react";
import { useState } from "react";
import { expect, fn, within, waitFor } from "storybook/test";
import { AnalyticsProvider } from "../../analytics/index.js";
import { ClientRouterLink } from "../helpers";
import { AccountMenu } from "../../AccountMenu.js";
import { AppShell, AppShellDock, AppShellHeader, AppShellStickyColumn } from "../../AppShell";
import { Button } from "../../Button";
import { Grid } from "../../Grid";
import { PageHeader } from "../../PageHeader";
import { Stack } from "../../Stack";
import { StatCard } from "../../StatCard";
import { Text } from "../../Text";
import { WorkspaceSwitcher } from "../../WorkspaceSwitcher";

const navigate = fn();
const trackNavigation = fn();

const meta: Meta<typeof AppShell> = {
  title: "@alexgorbatchev/shadcn/components/layout/AppShell",
  component: AppShell,
  tags: ["autodocs", "test"],
  args: {
    brand: "Acme",
    height: 480,
    header: "Workspace",
    sidebarFooter: "Your account",
    footer: "All changes saved",
    navigation: [
      { id: "overview", label: "Overview", href: "#overview", active: true },
      { id: "settings", label: "Settings", href: "#settings" },
    ],
    children: (
      <>
        <PageHeader title="Overview" description="Your workspace at a glance." />
        <StatCard label="Projects" value={24} />
        <p>Workspace content.</p>
      </>
    ),
  },
};
export default meta;
type Story = StoryObj<typeof AppShell>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("main", { name: "Application" })).toBeVisible();
    await expect(canvas.getByRole("complementary").getBoundingClientRect().height).toBeLessThanOrEqual(
      canvas.getByRole("main", { name: "Application" }).getBoundingClientRect().height,
    );
    await expect(canvas.getByRole("link", { name: "Overview" })).toHaveAttribute("aria-current", "page");
    const toggle = canvas.getByRole("button", { name: "Toggle Sidebar" });
    const sidebar = canvas.getByRole("complementary");
    const top = canvas.getByRole("link", { name: "Overview" }).getBoundingClientRect().top;
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    // Collapsed to icons, plain text in the header and footer turns invisible inside the rail instead of spilling over the
    // content, and the navigation stays in place.
    await waitFor(() => expect(sidebar.getBoundingClientRect().width).toBe(48));
    for (const text of ["Acme", "Your account"]) {
      const label = within(sidebar).getByText(text);
      await expect(label).not.toBeVisible();
      await expect(label.getBoundingClientRect().right).toBeLessThanOrEqual(sidebar.getBoundingClientRect().right);
    }
    await expect(canvas.getByRole("link", { name: "Overview" }).getBoundingClientRect().top).toBeCloseTo(top, 0);
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  },
};
export const WorkspaceHeader: Story = {
  args: {
    header: (
      <WorkspaceSwitcher
        label="Switch workspace"
        workspaces={[
          { value: "personal", label: "Personal" },
          { value: "team", label: "Team" },
        ]}
      />
    ),
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", { name: "Toggle Sidebar" });
    const switcher = canvas.getByRole("combobox", { name: "Switch workspace" });
    await expect(toggle.getBoundingClientRect().height).toBe(switcher.getBoundingClientRect().height);
    await userEvent.click(switcher);
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("option", { name: "Team" }));
    await expect(switcher).toHaveTextContent("Team");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  },
};
export const Scrolling: Story = {
  args: {
    sidebarFooter: undefined,
    footer: undefined,
    children: (
      <>
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i}>Project {i + 1}</p>
        ))}
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const viewport = canvas
      .getByRole("main", { name: "Application" })
      .querySelector("[data-slot=scroll-area-viewport]");
    await expect(viewport).not.toBeNull();
    await expect(viewport!.scrollHeight).toBeGreaterThan(viewport!.clientHeight);
    viewport!.scrollTop = viewport!.scrollHeight;
    await waitFor(() => expect(viewport!.scrollTop).toBeGreaterThan(0));
    await waitFor(() => {
      const thumb = viewport!.parentElement!.querySelector("[data-slot=scroll-area-thumb]")!;
      expect(thumb).toBeVisible();
      const bounds = viewport!.getBoundingClientRect();
      expect(bounds.right - thumb.getBoundingClientRect().right).toBeGreaterThanOrEqual(2);
      expect(bounds.bottom - thumb.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(2);
    });
  },
};

export const RouterLinks: Story = {
  render: function RouterExample(args) {
    const [route, setRoute] = useState("/plans");
    const titles = [
      { id: "plans", label: "Plans" },
      { id: "settings", label: "Settings" },
    ];
    const onNavigate = (destination: string): void => {
      navigate(destination);
      setRoute(destination);
    };
    return (
      <AppShell
        {...args}
        navigation={[
          ...titles.map(({ id, label }) => ({
            id,
            label,
            render: <ClientRouterLink to={`/${id}`} onNavigate={onNavigate} />,
            active: route === `/${id}`,
          })),
          { id: "help", label: "Help", href: "#help" },
        ]}
      >
        {route === "/plans" ? (
          <>
            <PageHeader title="Plans" description="Review the plans for your workspace." />
            <StatCard label="Projects" value={24} />
          </>
        ) : (
          <PageHeader title="Settings" description="Manage your workspace preferences." />
        )}
      </AppShell>
    );
  },
  decorators: [
    (Story) => (
      <AnalyticsProvider enabled transport={{ track: trackNavigation }}>
        <Story />
      </AnalyticsProvider>
    ),
  ],
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const navigation = within(canvas.getByRole("navigation", { name: "Primary navigation" }));
    const plans = navigation.getByRole("link", { name: "Plans" });
    const settings = navigation.getByRole("link", { name: "Settings" });
    await expect(plans).toHaveAttribute("href", "/plans");
    await expect(plans).toHaveAttribute("data-router-link");
    await expect(plans).toHaveAttribute("aria-current", "page");
    await expect(plans).toHaveAttribute("data-active");
    await expect(canvas.getByRole("heading", { name: "Plans" })).toBeVisible();
    await expect(settings).not.toHaveAttribute("aria-current");
    await expect(navigation.getByRole("link", { name: "Help" })).not.toHaveAttribute("data-router-link");
    await userEvent.click(settings);
    await expect(navigate).toHaveBeenCalledWith("/settings");
    await expect(settings).toHaveAttribute("aria-current", "page");
    await expect(plans).not.toHaveAttribute("aria-current");
    await expect(canvas.getByRole("heading", { name: "Settings" })).toBeVisible();
    await waitFor(() =>
      expect(trackNavigation).toHaveBeenCalledWith(
        expect.objectContaining({ name: "ui.activate", component: "AppShell" }),
      ),
    );
  },
};

export const FillContent: Story = {
  args: {
    content: "fill",
    footer: undefined,
    children: (
      <Stack height="full" render={<section aria-label="Workspace canvas" />}>
        <Text>Full-height content owns its own scrolling.</Text>
      </Stack>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const main = canvas.getByRole("main", { name: "Application" });
    const region = canvas.getByRole("region", { name: "Workspace canvas" });
    await expect(main.querySelector("[data-slot=scroll-area-viewport]")).toBeNull();
    const header = main.querySelector("header")!.getBoundingClientRect();
    const bounds = region.getBoundingClientRect();
    await expect(bounds.top).toBeCloseTo(header.bottom, 0);
    await expect(bounds.bottom).toBeCloseTo(main.getBoundingClientRect().bottom, 0);
    await expect(bounds.left).toBeCloseTo(main.getBoundingClientRect().left, 0);
  },
};

// A short page pushes its dock, here a player, to the bottom edge of the content area.
export const Dock: Story = {
  args: {
    footer: undefined,
    children: (
      <Stack grow gap="section">
        <PageHeader title="Saturday" description="One ten-minute recording." />
        <Text>08:12 Conversation</Text>
        <AppShellDock aria-label="Player">
          <Stack align="start" gap="control">
            <Button size="sm">
              <PlayIcon data-icon="inline-start" />
              Play
            </Button>
            <Text tabular>
              Playback time <bdi>08:12</bdi>
            </Text>
          </Stack>
        </AppShellDock>
      </Stack>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const viewport = canvas
      .getByRole("main", { name: "Application" })
      .querySelector("[data-slot=scroll-area-viewport]")!;
    const triggers = canvas.getAllByRole("button", { name: "Toggle Sidebar" });
    for (const trigger of triggers) {
      const style = getComputedStyle(trigger);
      expect(parseFloat(style.borderTopWidth)).toBeGreaterThan(0);
      expect(style.borderTopColor).not.toBe("rgba(0, 0, 0, 0)");
    }
    const dock = canvas.getByRole("region", { name: "Player" });
    await expect(dock.getBoundingClientRect().bottom).toBeCloseTo(viewport.getBoundingClientRect().bottom, 0);
  },
};

// The list beside an open item stays in view, above the dock, while the item scrolls.
export const StickyColumn: Story = {
  args: {
    footer: undefined,
    children: (
      <Stack grow gap="section">
        <Grid columns={2} gap="section" align="start">
          <AppShellStickyColumn data-testid="AppShell--column">
            {Array.from({ length: 30 }, (_, index) => (
              <Text key={index}>Recording {index + 1}</Text>
            ))}
          </AppShellStickyColumn>
          <Stack>
            {Array.from({ length: 60 }, (_, index) => (
              <Text key={index}>Transcript line {index + 1}</Text>
            ))}
          </Stack>
        </Grid>
        <AppShellDock aria-label="Player">
          <Button size="sm">
            <PlayIcon data-icon="inline-start" />
            Play
          </Button>
        </AppShellDock>
      </Stack>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const viewport = canvas
      .getByRole("main", { name: "Application" })
      .querySelector("[data-slot=scroll-area-viewport]")!;
    const column = canvas.getByTestId("AppShell--column");
    const dock = canvas.getByRole("region", { name: "Player" });
    await expect(column.scrollHeight).toBeGreaterThan(column.clientHeight);
    viewport.scrollTop = 300;
    await waitFor(() =>
      expect(column.getBoundingClientRect().top).toBeCloseTo(viewport.getBoundingClientRect().top, 0),
    );
    await expect(column.getBoundingClientRect().bottom).toBeCloseTo(dock.getBoundingClientRect().top, 0);
  },
};

export const WithoutTopBar: Story = {
  args: {
    topBar: false,
    header: undefined,
    sidebarFooter: <AccountMenu name="Sam Rivera" onAction={fn()} />,
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const main = canvas.getByRole("main", { name: "Application" });
    const sidebar = canvas.getByRole("complementary");
    // Wide screens draw no top bar: the content starts at the top of the main area.
    await expect(main.querySelector("header")).not.toBeVisible();
    // The only sidebar toggle sits in the sidebar footer, after the footer control, centred on the same row; collapsed to icons,
    // the two stack.
    const toggle = canvas.getByRole("button", { name: "Toggle Sidebar" });
    await expect(sidebar).toContainElement(toggle);
    const account = within(sidebar)
      .getByRole("button", { name: "Account menu for Sam Rivera" })
      .getBoundingClientRect();
    const toggleBox = toggle.getBoundingClientRect();
    await expect(toggleBox.left).toBeGreaterThan(account.right);
    await expect(Math.abs(toggleBox.top + toggleBox.height / 2 - (account.top + account.height / 2))).toBeLessThan(1);
    await expect(toggleBox.height).toBe(account.height);
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await waitFor(() => expect(sidebar.getBoundingClientRect().width).toBe(48));
    // Only the avatar fits beside the page; the account menu keeps its name for assistive technology.
    await expect(within(sidebar).getByText("Sam Rivera")).not.toBeVisible();
    await expect(
      within(sidebar).getByRole("button", { name: "Account menu for Sam Rivera" }).getBoundingClientRect().width,
    ).toBe(toggle.getBoundingClientRect().width);
    await waitFor(() =>
      expect(toggle.getBoundingClientRect().top).toBeGreaterThanOrEqual(
        within(sidebar).getByRole("button", { name: "Account menu for Sam Rivera" }).getBoundingClientRect().bottom,
      ),
    );
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  },
};

// Narrow screens keep the top bar, since its toggle is the only way to open the navigation sheet.
export const WithoutTopBarOnPhone: Story = {
  args: { topBar: false, header: undefined },
  globals: { viewport: { value: "phone", isRotated: false } },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", { name: "Toggle Sidebar" });
    await expect(canvas.getByRole("main", { name: "Application" })).toContainElement(toggle);
    await userEvent.click(toggle);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Sidebar" });
    await waitFor(() => expect(within(dialog).getByRole("link", { name: "Overview" })).toBeVisible());
    await expect(within(dialog).queryByRole("button", { name: "Toggle Sidebar" })).toBeNull();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(toggle).toHaveFocus());
  },
};

// A page puts its title and its main action in the top bar, so a phone spends one row on them instead of two.
export const PageHeaderOnPhone: Story = {
  args: {
    topBar: false,
    header: <AccountMenu name="Sam Rivera" onAction={fn()} />,
    sidebarFooter: <AccountMenu name="Sam Rivera" onAction={fn()} />,
    children: (
      <>
        <AppShellHeader>
          <Text weight="semibold" truncate>
            A lakeside evening with a very long name
          </Text>
          <Button variant="outline" size="sm">
            <MapIcon data-icon="inline-start" />
            Plan
          </Button>
        </AppShellHeader>
        <Text>Start with an early dinner by the water.</Text>
      </>
    ),
  },
  globals: { viewport: { value: "phone", isRotated: false }, density: "touch" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole("main", { name: "Application" }).querySelector("header")!;
    const plan = within(bar).getByRole("button", { name: "Plan" });
    const title = within(bar).getByText("A lakeside evening with a very long name");
    // The long title gives way to the action.
    await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
    await expect(plan.getBoundingClientRect().right).toBeLessThanOrEqual(bar.getBoundingClientRect().right - 12);
    await expect(canvas.queryByRole("button", { name: "Account menu for Sam Rivera" })).toBeNull();
    // What the page's header replaces stays in the navigation sheet.
    await userEvent.click(within(bar).getByRole("button", { name: "Toggle Sidebar" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Sidebar" });
    await waitFor(() =>
      expect(within(dialog).getByRole("button", { name: "Account menu for Sam Rivera" })).toBeVisible(),
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(within(bar).getByRole("button", { name: "Toggle Sidebar" })).toHaveFocus());
  },
};

const navigateGrouped = fn();

const groupedNavigation = [
  {
    id: "library",
    label: "Library",
    items: [
      {
        id: "home",
        label: "Home",
        icon: <HomeIcon />,
        render: <ClientRouterLink to="/home" onNavigate={navigateGrouped} />,
        active: true,
      },
      {
        id: "search",
        label: "Search",
        icon: <SearchIcon />,
        render: <ClientRouterLink to="/search" onNavigate={navigateGrouped} />,
      },
    ],
  },
  {
    id: "system",
    label: "System",
    items: [
      {
        id: "status",
        label: "Status",
        icon: <ActivityIcon />,
        render: <ClientRouterLink to="/status" onNavigate={navigateGrouped} />,
        badge: 2,
        description: "2 need attention",
      },
      {
        id: "settings",
        label: "Settings",
        icon: <SettingsIcon />,
        render: <ClientRouterLink to="/settings" onNavigate={navigateGrouped} />,
        badge: 0,
        description: "Languages and calendars",
      },
    ],
  },
];

// Destinations under headings, with a count beside one that needs attention.
export const GroupedNavigation: Story = {
  args: { navigation: groupedNavigation, topBar: false, header: undefined, tabs: ["home", "search"] },
  play: async ({ canvasElement }) => {
    const sidebar = within(within(canvasElement).getByRole("complementary"));
    await expect(sidebar.getByText("Library")).toBeVisible();
    await expect(sidebar.getByText("System")).toBeVisible();
    await expect(sidebar.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    const status = sidebar.getByRole("link", { name: "Status" });
    const badge = within(status.closest("li")!).getByText("2");
    await expect(badge).toBeVisible();
    // A count of 0 shows nothing.
    await expect(within(sidebar.getByRole("link", { name: "Settings" }).closest("li")!).queryByText("0")).toBeNull();
    // Wide screens have no tab bar.
    await expect(within(canvasElement).queryByRole("button", { name: /^More/ })).toBeNull();
  },
};

// Narrow screens show the chosen destinations as tabs and the rest under More, with their counts added up.
export const PhoneTabs: Story = {
  args: {
    navigation: groupedNavigation,
    topBar: false,
    header: undefined,
    footer: undefined,
    tabs: ["home", "search"],
    moreContent: <Text>Appearance</Text>,
  },
  globals: { viewport: { value: "phone", isRotated: false } },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const main = canvas.getByRole("main", { name: "Application" });
    await expect(main.querySelector("header")).not.toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Toggle Sidebar" })).toBeNull();
    const tabs = within(within(main).getByRole("navigation", { name: "Primary navigation" }));
    const home = tabs.getByRole("link", { name: "Home" });
    await expect(home).toHaveAttribute("aria-current", "page");
    await expect(home.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await expect(tabs.queryByRole("link", { name: "Status" })).toBeNull();
    const more = tabs.getByRole("button", { name: "More 2" });
    await expect(more).not.toHaveAttribute("data-active");
    // The count stands beside the icon, never over it.
    const count = within(more).getByText("2").getBoundingClientRect();
    const dots = more.querySelector("svg")!.getBoundingClientRect();
    await expect(count.left >= dots.right || count.bottom <= dots.top).toBe(true);
    await expect(main.scrollWidth).toBeLessThanOrEqual(main.clientWidth);
    await userEvent.click(more);
    const sheet = await body.findByRole("dialog", { name: "More" });
    await waitFor(() => expect(within(sheet).getByRole("link", { name: /^Status/ })).toBeVisible());
    await expect(more).toHaveAttribute("data-active");
    await expect(within(sheet).getByText("2 need attention")).toBeVisible();
    await expect(within(sheet).getByText("Languages and calendars")).toBeVisible();
    await expect(within(sheet).getByText("Appearance")).toBeVisible();
    // The sheet is phone-only, so its rows and close button are full touch targets.
    for (const row of within(sheet).getAllByRole("link")) {
      await expect(row.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      await expect(row.getBoundingClientRect().width).toBeGreaterThanOrEqual(44);
    }
    // The button paints smaller than the area that takes a tap.
    const close = within(sheet).getByRole("button", { name: "Close" });
    await expect(Number.parseFloat(getComputedStyle(close, "::before").width)).toBeGreaterThanOrEqual(44);
    await expect(Number.parseFloat(getComputedStyle(close, "::before").height)).toBeGreaterThanOrEqual(44);
    await expect(within(sheet).queryByRole("link", { name: /^Home/ })).toBeNull();
    await userEvent.click(within(sheet).getByRole("link", { name: /^Settings/ }));
    await expect(navigateGrouped).toHaveBeenCalledWith("/settings");
    await waitFor(() => expect(body.queryByRole("dialog", { name: "More" })).toBeNull());
    await userEvent.click(tabs.getByRole("link", { name: "Search" }));
    await expect(navigateGrouped).toHaveBeenCalledWith("/search");
  },
};

// A destination under More that is open marks the More tab.
export const PhoneTabsOnHiddenDestination: Story = {
  args: {
    navigation: [
      { id: "home", label: "Home", href: "#home", icon: <HomeIcon /> },
      { id: "settings", label: "Settings", href: "#settings", active: true },
    ],
    topBar: false,
    header: "Settings",
    children: <PageHeader title="Workspace settings" description="Manage your workspace preferences." />,
    tabs: ["home"],
  },
  globals: { viewport: { value: "phone", isRotated: false } },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const main = canvas.getByRole("main", { name: "Application" });
    // A header keeps the top bar on narrow screens, without the sidebar toggle.
    await expect(main.querySelector("header")).toBeVisible();
    await expect(within(main.querySelector("header")!).getByText("Settings")).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Workspace settings" })).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Toggle Sidebar" })).toBeNull();
    const more = canvas.getByRole("button", { name: "More" });
    await expect(more).toHaveAttribute("data-active");
    const home = within(canvas.getByRole("link", { name: "Home" })).getByText("Home");
    const moreLabel = within(more).getByText("More");
    await expect(home.getBoundingClientRect().top).toBeCloseTo(moreLabel.getBoundingClientRect().top, 0);
    await userEvent.click(more);
    const sheet = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "More" });
    await waitFor(() =>
      expect(within(sheet).getByRole("link", { name: "Settings" })).toHaveAttribute("aria-current", "page"),
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(more).toHaveFocus());
  },
};
