import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, waitFor, within } from "storybook/test";
import { DirectionProvider } from "../../DirectionProvider";
import { Button } from "../../Button";
import { Input } from "../../Input";
import { AppWindowIcon, CodeIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../Card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../Tabs";

const meta: Meta<typeof Tabs> = {
  title: "@alexgorbatchev/shadcn/components/navigation/Tabs",
  component: Tabs,
  tags: ["autodocs", "test"],
  args: { defaultValue: "overview", onValueChange: fn() },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Project sections">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
        <TabsTrigger value="disabled" disabled>
          Unavailable
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Your project is ready.</TabsContent>
      <TabsContent value="settings">Configure your preferences.</TabsContent>
    </Tabs>
  ),
};
export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const overview = canvas.getByRole("tab", { name: "Overview" });
    const settings = canvas.getByRole("tab", { name: "Settings" });
    await expect(canvas.getByRole("tabpanel", { name: "Overview" })).toHaveTextContent("Your project is ready.");
    await expect(getComputedStyle(overview.closest('[data-slot="tabs"]') as HTMLElement).flexDirection).toBe("column");
    await userEvent.click(overview);
    await userEvent.keyboard("{ArrowRight}");
    await expect(settings).toHaveFocus();
    await expect(overview).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("tabpanel", { name: "Settings" })).toHaveTextContent("Configure your preferences.");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("settings", expect.objectContaining({ reason: "none" }));
    await userEvent.keyboard("{ArrowRight}");
    const unavailable = canvas.getByRole("tab", { name: "Unavailable" });
    await expect(unavailable).toHaveFocus();
    await expect(unavailable).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard("{Enter} ");
    await expect(settings).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowRight}");
    await expect(overview).toHaveFocus();
  },
};
const selectedTabShowsThePage: Story["play"] = async ({ canvasElement, userEvent, globals }) => {
  const canvas = within(canvasElement);
  // Measure the story's own theme, not the one the previous story left on the document.
  await waitFor(() => expect(document.documentElement.dataset.theme).toBe(globals.theme));
  const overview = canvas.getByRole("tab", { name: "Overview" });
  const settings = canvas.getByRole("tab", { name: "Settings" });
  const list = canvas.getByRole("tablist");
  const transparent = "rgba(0, 0, 0, 0)";
  const fill = (element: Element): string => getComputedStyle(element).backgroundColor;
  const border = (element: Element): string => getComputedStyle(element).borderTopColor;
  const themeFill = (token: string): string => {
    const probe = document.createElement("div");
    probe.style.backgroundColor = `var(${token})`;
    canvasElement.append(probe);
    const color = fill(probe);
    probe.remove();
    return color;
  };
  // The tab's colors transition from the previous theme; measure the settled values.
  await Promise.all(document.getAnimations().map((animation) => animation.finished));
  const page = themeFill("--background");
  await expect(fill(document.body)).toBe(page);
  // The list is a muted fill without an outline, and an unselected tab shows it.
  await expect(fill(list)).toBe(themeFill("--muted"));
  await expect(fill(list)).not.toBe(page);
  await expect(getComputedStyle(list).boxShadow).toBe("none");
  await expect(fill(settings)).toBe(transparent);
  // The selected tab takes the page's background without an outline.
  await expect(fill(overview)).toBe(page);
  await expect(border(overview)).toBe(transparent);
  await userEvent.click(settings);
  await waitFor(() => expect(fill(overview)).toBe(transparent));
  await waitFor(() => expect(fill(settings)).toBe(page));
  await waitFor(() => expect(border(settings)).toBe(transparent));
};
/** In light theme the list is a muted fill and the selected tab takes the page's background. */
export const MutedListLight: Story = {
  args: { defaultValue: "overview" },
  globals: { theme: "light" },
  play: selectedTabShowsThePage,
};
/** In dark theme the list is a muted fill and the selected tab takes the page's background. */
export const MutedListDark: Story = {
  args: { defaultValue: "overview" },
  globals: { theme: "dark" },
  play: selectedTabShowsThePage,
};
export const Settings: Story = {
  args: { defaultValue: "settings" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("tabpanel", { name: "Settings" })).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Overview" }));
    await expect(canvas.getByRole("tabpanel", { name: "Overview" })).toBeVisible();
  },
};
export const Vertical: Story = {
  args: { orientation: "vertical" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole("tablist");
    await expect(list).toHaveAttribute("aria-orientation", "vertical");
    await expect(getComputedStyle(list).flexDirection).toBe("column");
    await userEvent.click(canvas.getByRole("tab", { name: "Overview" }));
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("tab", { name: "Settings" })).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(canvas.getByRole("tabpanel", { name: "Settings" })).toBeVisible();
  },
};
export const Line: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList variant="line" aria-label="Project sections">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project overview.</TabsContent>
      <TabsContent value="settings">Project settings.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Settings" }));
    await expect(canvas.getByRole("tabpanel", { name: "Settings" })).toHaveTextContent("Project settings.");
    await userEvent.keyboard("{Home}");
    await expect(canvas.getByRole("tab", { name: "Overview" })).toHaveFocus();
  },
};
const channelsOf = (color: string): number[] => (color.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
const luminanceOf = (color: string): number => {
  const [r = 0, g = 0, b = 0] = channelsOf(color).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrastOf = (a: string, b: string): number => {
  const [light, dark] = [luminanceOf(a), luminanceOf(b)].sort((x, y) => y - x);
  return ((light ?? 0) + 0.05) / ((dark ?? 0) + 0.05);
};
const unselectedLineTabsDrawARule: Story["play"] = async ({ canvasElement, userEvent, globals }) => {
  const canvas = within(canvasElement);
  await waitFor(() => expect(document.documentElement.dataset.theme).toBe(globals.theme));
  const overview = canvas.getByRole("tab", { name: "Overview" });
  const settings = canvas.getByRole("tab", { name: "Settings" });
  const page = getComputedStyle(document.body).backgroundColor;
  const rule = (tab: Element): { width: number; color: string } => {
    const style = getComputedStyle(tab);
    return { width: parseFloat(style.borderBottomWidth), color: style.borderBottomColor };
  };
  await Promise.all(document.getAnimations().map((animation) => animation.finished));
  // The unselected tab's rule meets 3:1 against the page (WCAG 1.4.11), so it reads as a control.
  await expect(rule(settings).width).toBeGreaterThan(0);
  await expect(contrastOf(rule(settings).color, page)).toBeGreaterThanOrEqual(3);
  // Its rule continues the selected tab's bottom border.
  await expect(rule(settings).color).toBe(rule(overview).color);
  await expect(getComputedStyle(settings).borderTopColor).toBe("rgba(0, 0, 0, 0)");
  await userEvent.click(settings);
  await waitFor(() => expect(getComputedStyle(overview).borderTopColor).toBe("rgba(0, 0, 0, 0)"));
  await expect(contrastOf(rule(overview).color, page)).toBeGreaterThanOrEqual(3);
};
/** In light theme every unselected line tab draws a rule that meets 3:1 against the page. */
export const LineUnselectedRuleLight: Story = {
  render: Line.render,
  globals: { theme: "light" },
  play: unselectedLineTabsDrawARule,
};
/** In dark theme every unselected line tab draws a rule that meets 3:1 against the page. */
export const LineUnselectedRuleDark: Story = {
  render: Line.render,
  globals: { theme: "dark" },
  play: unselectedLineTabsDrawARule,
};
/** Segmented tabs where every segment draws its own outline and the selected one is outlined in the text colour. */
export const Outlined: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList variant="outlined" aria-label="Project sections">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
        <TabsTrigger value="disabled" disabled>
          Unavailable
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project overview.</TabsContent>
      <TabsContent value="settings">Project settings.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("tablist")).toHaveAttribute("data-variant", "outlined");
    await userEvent.click(canvas.getByRole("tab", { name: "Settings" }));
    await expect(canvas.getByRole("tabpanel", { name: "Settings" })).toHaveTextContent("Project settings.");
    await userEvent.keyboard("{ArrowLeft}{Enter}");
    await expect(canvas.getByRole("tabpanel", { name: "Overview" })).toHaveTextContent("Project overview.");
  },
};
const outlinedSegmentsMeetThreeToOne: Story["play"] = async ({ canvasElement, userEvent, globals }) => {
  const canvas = within(canvasElement);
  await waitFor(() => expect(document.documentElement.dataset.theme).toBe(globals.theme));
  const overview = canvas.getByRole("tab", { name: "Overview" });
  const settings = canvas.getByRole("tab", { name: "Settings" });
  const list = canvas.getByRole("tablist");
  const page = getComputedStyle(document.body).backgroundColor;
  const transparent = "rgba(0, 0, 0, 0)";
  const outline = (tab: Element): string[] => {
    const style = getComputedStyle(tab);
    return [style.borderTopColor, style.borderRightColor, style.borderBottomColor, style.borderLeftColor];
  };
  const fill = (element: Element): string => getComputedStyle(element).backgroundColor;
  const outlineMeetsThreeToOne = async (tab: Element): Promise<void> => {
    for (const color of outline(tab)) {
      await expect(color).not.toBe(transparent);
      await expect(contrastOf(color, page)).toBeGreaterThanOrEqual(3);
    }
  };
  await Promise.all(document.getAnimations().map((animation) => animation.finished));
  // The track is the page itself, so each segment's outline is measured against the page (WCAG 1.4.11).
  await expect(fill(list)).toBe(transparent);
  await outlineMeetsThreeToOne(settings);
  await outlineMeetsThreeToOne(overview);
  // The selected segment differs from its neighbours in outline and fill.
  await expect(outline(overview)[0]).not.toBe(outline(settings)[0]);
  await expect(fill(overview)).not.toBe(transparent);
  await expect(fill(settings)).toBe(transparent);
  await userEvent.click(settings);
  await waitFor(() => expect(fill(overview)).toBe(transparent));
  await Promise.all(document.getAnimations().map((animation) => animation.finished));
  await outlineMeetsThreeToOne(overview);
  await outlineMeetsThreeToOne(settings);
  await expect(fill(settings)).not.toBe(transparent);
};
/** In light theme every outlined segment, selected or not, draws an outline that meets 3:1 against the track. */
export const OutlinedBoundaryLight: Story = {
  render: Outlined.render,
  globals: { theme: "light" },
  play: outlinedSegmentsMeetThreeToOne,
};
/** In dark theme every outlined segment, selected or not, draws an outline that meets 3:1 against the track. */
export const OutlinedBoundaryDark: Story = {
  render: Outlined.render,
  globals: { theme: "dark" },
  play: outlinedSegmentsMeetThreeToOne,
};
/** A consumer can still clear the line variant's selected border. */
export const LineBorderOverride: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList variant="line" aria-label="Project sections">
        <TabsTrigger value="overview" className="data-active:border-transparent">
          Overview
        </TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project overview.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const overview = canvas.getByRole("tab", { name: "Overview" });
    const settings = canvas.getByRole("tab", { name: "Settings" });
    const border = (element: Element): string => getComputedStyle(element).borderTopColor;
    await Promise.all(document.getAnimations().map((animation) => animation.finished));
    await expect(border(overview)).toBe("rgba(0, 0, 0, 0)");
    await userEvent.click(settings);
    await waitFor(() => expect(border(settings)).not.toBe("rgba(0, 0, 0, 0)"));
  },
};
export const NativeRootCallback: Story = {
  args: { className: (state) => (state.orientation === "horizontal" ? "gap-6" : "gap-2") },
  play: async ({ canvasElement }) => {
    const root = within(canvasElement).getByRole("tablist").parentElement as HTMLElement;
    await expect(getComputedStyle(root).rowGap).toBe("24px");
  },
};
export const NativePartCallbacks: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList
        aria-label="Project sections"
        className={(state) => (state.orientation === "horizontal" ? "gap-6" : "gap-2")}
      >
        <TabsTrigger value="overview" className={(state) => (state.active ? "h-8" : "h-6")}>
          Overview
        </TabsTrigger>
        <TabsTrigger value="settings" className={(state) => (state.active ? "h-8" : "h-6")}>
          Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className={(state) => (state.hidden ? "min-h-0" : "min-h-16")}>
        Project overview.
      </TabsContent>
      <TabsContent value="settings" className={(state) => (state.hidden ? "min-h-0" : "min-h-16")}>
        Project settings.
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const overview = canvas.getByRole("tab", { name: "Overview" });
    await expect(getComputedStyle(canvas.getByRole("tablist")).columnGap).toBe("24px");
    await expect(overview.getBoundingClientRect().height).toBe(32);
    await expect(canvas.getByRole("tabpanel").getBoundingClientRect().height).toBeGreaterThanOrEqual(64);
    await userEvent.click(canvas.getByRole("tab", { name: "Settings" }));
    await expect(overview.getBoundingClientRect().height).toBe(24);
    await expect(
      canvas.getByRole("tabpanel", { name: "Settings" }).getBoundingClientRect().height,
    ).toBeGreaterThanOrEqual(64);
  },
};
export const ActivateOnFocus: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Project sections" activateOnFocus loopFocus={false}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project overview.</TabsContent>
      <TabsContent value="settings">Project settings.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const settings = canvas.getByRole("tab", { name: "Settings" });
    await userEvent.click(canvas.getByRole("tab", { name: "Overview" }));
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tabpanel", { name: "Settings" })).toBeVisible();
    await userEvent.keyboard("{ArrowRight}");
    await expect(settings).toHaveFocus();
  },
};
export const CancelledChange: Story = {
  args: { onValueChange: (_value, details) => details.cancel() },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Settings" }));
    await expect(canvas.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Overview" })).toBeVisible();
  },
};
export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState("overview");
    return (
      <Tabs {...args} value={value} onValueChange={setValue}>
        <TabsList aria-label="Project sections">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Project overview.</TabsContent>
        <TabsContent value="settings">Project settings.</TabsContent>
        <output aria-label="Current section">{value}</output>
      </Tabs>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Settings" }));
    await expect(canvas.getByRole("status", { name: "Current section" })).toHaveTextContent("settings");
  },
};
export const RightToLeft: Story = {
  render: (args) => (
    <DirectionProvider direction="rtl">
      <Tabs {...args} dir="rtl">
        <TabsList aria-label="Project sections">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Project overview.</TabsContent>
        <TabsContent value="settings">Project settings.</TabsContent>
      </Tabs>
    </DirectionProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Overview" }));
    await userEvent.keyboard("{ArrowLeft}{Enter}");
    await expect(canvas.getByRole("tabpanel", { name: "Settings" })).toBeVisible();
  },
};
export const VerticalRightToLeftLine: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <DirectionProvider direction="rtl">
      <Tabs {...args} dir="rtl">
        <TabsList aria-label="Project sections" variant="line" activateOnFocus>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Project overview.</TabsContent>
        <TabsContent value="settings">Project settings.</TabsContent>
      </Tabs>
    </DirectionProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Overview" }));
    await userEvent.keyboard("{ArrowDown}");
    const settings = canvas.getByRole("tab", { name: "Settings" });
    await expect(settings).toHaveFocus();
    await expect(canvas.getByRole("tabpanel", { name: "Settings" })).toBeVisible();
    await expect(parseFloat(getComputedStyle(settings, "::after").insetInlineEnd)).toBeLessThan(0);
  },
};
export const NullSelection: Story = {
  args: { defaultValue: null },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("tabpanel")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("tab", { name: "Settings" }));
    await expect(canvas.getByRole("tabpanel", { name: "Settings" })).toBeVisible();
  },
};
export const MissingInitialValue: Story = {
  args: { defaultValue: "missing" },
  play: async ({ canvasElement, args }) => {
    await expect(await within(canvasElement).findByRole("tabpanel", { name: "Overview" })).toBeVisible();
    await expect(args.onValueChange).toHaveBeenCalledWith("overview", expect.objectContaining({ reason: "missing" }));
  },
};
export const KeepMounted: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Project sections">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" keepMounted>
        <Input aria-label="Project name" />
      </TabsContent>
      <TabsContent value="settings">Project settings.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "Project name" });
    const overview = canvas.getByRole("tabpanel", { name: "Overview" });
    await userEvent.type(input, "Example project");
    await userEvent.click(canvas.getByRole("tab", { name: "Settings" }));
    await expect(input).toBeInTheDocument();
    await waitFor(() => expect(input).not.toBeVisible());
    await expect(overview).toHaveAttribute("hidden");
    await expect(overview).toHaveAttribute("inert");
    await expect(canvas.getByRole("tabpanel", { name: "Settings" })).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Overview" }));
    await waitFor(() => expect(input).toBeVisible());
    await expect(overview).not.toHaveAttribute("hidden");
    await expect(overview).not.toHaveAttribute("inert");
    await expect(input).toHaveValue("Example project");
  },
};
export const SelectedTabRemoved: Story = {
  render: function Render(args) {
    const [hasOverview, setHasOverview] = useState(true);
    return (
      <Tabs {...args}>
        <TabsList aria-label="Project sections">
          {hasOverview && <TabsTrigger value="overview">Overview</TabsTrigger>}
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Project overview.</TabsContent>
        <TabsContent value="settings">Project settings.</TabsContent>
        <Button onClick={() => setHasOverview(false)}>Remove overview</Button>
      </Tabs>
    );
  },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Remove overview" }));
    await expect(await canvas.findByRole("tabpanel", { name: "Settings" })).toBeVisible();
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      "settings",
      expect.objectContaining({ reason: "missing" }),
    );
  },
};
export const SelectedTabDisabled: Story = {
  render: function Render(args) {
    const [isDisabled, setIsDisabled] = useState(false);
    return (
      <Tabs {...args}>
        <TabsList aria-label="Project sections">
          <TabsTrigger value="overview" disabled={isDisabled}>
            Overview
          </TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Project overview.</TabsContent>
        <TabsContent value="settings">Project settings.</TabsContent>
        <Button onClick={() => setIsDisabled(true)}>Disable overview</Button>
      </Tabs>
    );
  },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Disable overview" }));
    await expect(await canvas.findByRole("tabpanel", { name: "Settings" })).toBeVisible();
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      "settings",
      expect.objectContaining({ reason: "disabled" }),
    );
  },
};

export const Icons: Story = {
  args: { defaultValue: "preview" },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Example view">
        <TabsTrigger value="preview">
          <AppWindowIcon aria-hidden data-icon="inline-start" />
          Preview
        </TabsTrigger>
        <TabsTrigger value="code">
          Code
          <CodeIcon aria-hidden data-icon="inline-end" />
        </TabsTrigger>
      </TabsList>
      <TabsContent value="preview">Rendered example.</TabsContent>
      <TabsContent value="code">
        <pre>
          <code>{'const view = "example";'}</code>
        </pre>
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const preview = canvas.getByRole("tab", { name: "Preview" });
    const icon = preview.querySelector("svg") as SVGElement;
    await expect(icon.getBoundingClientRect().width).toBe(16);
    await expect(icon.getBoundingClientRect().height).toBe(16);
    await expect(icon).toHaveAttribute("aria-hidden", "true");
    const code = canvas.getByRole("tab", { name: "Code" });
    for (const tab of [preview, code]) {
      const icon = tab.querySelector("svg")!;
      await expect(icon.getBoundingClientRect().top).toBeGreaterThanOrEqual(
        tab.getBoundingClientRect().top + Number.parseFloat(getComputedStyle(tab).borderTopWidth),
      );
      await expect(icon.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        tab.getBoundingClientRect().bottom - Number.parseFloat(getComputedStyle(tab).borderBottomWidth),
      );
    }
    await expect(Number.parseFloat(getComputedStyle(preview).paddingInlineStart)).toBeLessThan(
      Number.parseFloat(getComputedStyle(preview).paddingInlineEnd),
    );
    await expect(Number.parseFloat(getComputedStyle(code).paddingInlineEnd)).toBeLessThan(
      Number.parseFloat(getComputedStyle(code).paddingInlineStart),
    );
    await userEvent.click(preview);
    await userEvent.keyboard("{End}{Enter}");
    await expect(canvas.getByRole("tab", { name: "Code" })).toHaveFocus();
    await expect(canvas.getByRole("tabpanel", { name: "Code" })).toHaveTextContent('const view = "example";');
  },
};

export const RightToLeftIcons: Story = {
  ...Icons,
  decorators: [
    (Story) => (
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>
    ),
  ],
  play: async (context) => {
    await Icons.play?.(context);
    const canvas = within(context.canvasElement);
    const preview = canvas.getByRole("tab", { name: "Preview" });
    const code = canvas.getByRole("tab", { name: "Code" });
    await expect(preview.getBoundingClientRect().left).toBeGreaterThan(code.getBoundingClientRect().left);
    await context.userEvent.keyboard("{ArrowRight} ");
    await expect(preview).toHaveFocus();
    await expect(canvas.getByRole("tabpanel", { name: "Preview" })).toBeVisible();
  },
};

export const CompactRightToLeftIcons: Story = { ...RightToLeftIcons, args: { ...Icons.args, density: "compact" } };
export const CompactIcons: Story = { ...Icons, args: { ...Icons.args, density: "compact" } };

export const WithCards: Story = {
  render: (args) => (
    <Tabs {...args} className="w-96">
      <TabsList aria-label="Project dashboard">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <Card>
          <CardHeader>
            <CardTitle>Project overview</CardTitle>
            <CardDescription>Track your active work.</CardDescription>
          </CardHeader>
          <CardContent>Twelve active projects and three pending tasks.</CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="settings">
        <Card>
          <CardHeader>
            <CardTitle>Project settings</CardTitle>
            <CardDescription>Manage your preferences.</CardDescription>
          </CardHeader>
          <CardContent>Configure notifications, security and themes.</CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("tabpanel", { name: "Overview" })).toHaveTextContent(
      "Twelve active projects and three pending tasks.",
    );
    await userEvent.click(canvas.getByRole("tab", { name: "Settings" }));
    const panel = canvas.getByRole("tabpanel", { name: "Settings" });
    await expect(within(panel).getByText("Manage your preferences.")).toBeVisible();
    await expect(within(panel).getByText("Configure notifications, security and themes.")).toBeVisible();
    await waitFor(() => expect(canvas.queryByRole("tabpanel", { name: "Overview" })).not.toBeInTheDocument());
    await userEvent.keyboard("{Home}{Enter}");
    await expect(canvas.getByRole("tabpanel", { name: "Overview" })).toBeVisible();
  },
};
