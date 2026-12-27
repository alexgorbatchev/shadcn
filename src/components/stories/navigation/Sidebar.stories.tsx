import { assertSidebarLayoutCycle } from "./helpers";
import { assertLayoutContained } from "../../../../.storybook/assertLayoutContained";
import { boundaryContrast, minimumBoundaryContrast } from "../../../../.storybook/controlBoundary";
import type { Input } from "@base-ui/react/input";
import type { ComponentProps, ReactElement } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useId, useRef, useState } from "react";
import { expect, fn, waitFor, within } from "storybook/test";
import {
  ArrowRightIcon,
  BanIcon,
  CheckIcon,
  FileIcon,
  HomeIcon,
  Maximize2Icon,
  Minimize2Icon,
  PanelLeftOpenIcon,
  PlusIcon,
  SettingsIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "../../Sidebar";
import { useSidebar } from "../../../hooks/useSidebar";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import { Button } from "../../Button";
import { Field, FieldLabel } from "../../Field";
import { cn } from "../../../utils/cn";
import { DensityProvider } from "../../DensityProvider";
import { DirectionProvider } from "../../DirectionProvider";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../Collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../DropdownMenu";
import { getFirstLine, getOffsetFromFirstLine } from "../geometry";

type LayoutProps = ComponentProps<typeof Sidebar>;

function Toolbar({ alwaysVisible }: { alwaysVisible: boolean }): ReactElement {
  const { state, openMobile, isMobile, setOpen, setOpenMobile } = useSidebar();
  return (
    <div className="flex min-w-0 flex-col items-start gap-2 p-2">
      <SidebarTrigger className={alwaysVisible ? "max-md:hidden" : undefined} />
      <div className={cn("flex flex-wrap gap-2", alwaysVisible && "max-md:hidden")}>
        <Button onClick={() => setOpen(false)}>
          <Minimize2Icon data-icon="inline-start" />
          Collapse desktop
        </Button>
        <Button onClick={() => setOpen(true)}>
          <Maximize2Icon data-icon="inline-start" />
          Expand desktop
        </Button>
        {!alwaysVisible && (
          <Button onClick={() => setOpenMobile(true)}>
            <PanelLeftOpenIcon data-icon="inline-start" />
            Open mobile
          </Button>
        )}
      </div>
      <output aria-label="Sidebar state" className="min-w-0 wrap-anywhere">
        <span className="block">Viewport: {isMobile ? "Mobile" : "Desktop"}</span>
        {alwaysVisible ? (
          <span className="block">Navigation: Always visible</span>
        ) : (
          <>
            <span className="block">Desktop navigation: {state === "expanded" ? "Expanded" : "Collapsed"}</span>
            <span className="block">Mobile navigation: {openMobile ? "Open" : "Closed"}</span>
          </>
        )}
      </output>
    </div>
  );
}

function Layout(args: LayoutProps): ReactElement {
  const searchId = useId();
  return (
    <>
      <Sidebar
        aria-label="Project navigation"
        {...args}
        className={cn(args.className, args.collapsible === "none" && "max-md:h-auto max-md:w-full")}
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Workspace">
                <HomeIcon aria-hidden />
                <span>Workspace</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <Field className="group-data-[collapsible=icon]:hidden">
            <FieldLabel htmlFor={searchId}>Search projects</FieldLabel>
            <SidebarInput id={searchId} />
          </Field>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupAction aria-label="Add project" onClick={fn()}>
              <PlusIcon />
            </SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive tooltip="Home" render={<a href="#home" aria-current="page" />}>
                    <HomeIcon aria-hidden />
                    <span>Home</span>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>3</SidebarMenuBadge>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip={{ children: "Documents" }} render={<a href="#documents" />}>
                    <FileIcon aria-hidden />
                    <span>Documents</span>
                  </SidebarMenuButton>
                  <SidebarMenuAction aria-label="Document actions" showOnHover onClick={fn()}>
                    <PlusIcon />
                  </SidebarMenuAction>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="#recent">Recent documents</SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="#archive" size="sm">
                        Archive
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton disabled>
                    <FileIcon aria-hidden />
                    <span>Unavailable</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <SettingsIcon aria-hidden />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail aria-label="Toggle navigation rail" />
      </Sidebar>
      <SidebarInset>
        <Toolbar alwaysVisible={args.collapsible === "none"} />
      </SidebarInset>
    </>
  );
}

const meta: Meta<typeof Sidebar> = {
  title: "@alexgorbatchev/shadcn/components/navigation/Sidebar",
  component: Sidebar,
  afterEach: async ({ canvasElement, viewMode }) => {
    // This check clicks every trigger. Leave the reader in control of inline and embedded examples.
    if (viewMode === "docs" || new URLSearchParams(canvasElement.ownerDocument.location.search).get("embed") === "true")
      return;
    await assertSidebarLayoutCycle(canvasElement);
  },
  tags: ["autodocs", "test"],
  args: { collapsible: "icon" },
  render: (args) => (
    <SidebarProvider className={args.collapsible === "none" ? "max-md:flex-col" : undefined}>
      <Layout {...args} />
    </SidebarProvider>
  ),
};
export default meta;
type Story = StoryObj<typeof Sidebar>;

function WorkspaceLayout(args: LayoutProps): ReactElement {
  const [workspace, setWorkspace] = useState("Design workspace");
  const [account, setAccount] = useState("Account ready");
  return (
    <SidebarProvider>
      <Sidebar aria-label="Workspace navigation" collapsible="icon" {...args}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger render={<SidebarMenuButton aria-label="Choose workspace" />}>
                  <HomeIcon aria-hidden="true" />
                  <span>{workspace}</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuGroup>
                    <DropdownMenuItem onClick={() => setWorkspace("Design workspace")}>
                      Design workspace
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setWorkspace("Engineering workspace")}>
                      Engineering workspace
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton render={<a href="#workspace-project" />}>
                    <FileIcon aria-hidden />
                    <span>Current project</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger render={<SidebarMenuButton aria-label="Account actions" />}>
                  <FileIcon aria-hidden="true" />
                  <span>Alex</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="top">
                  <DropdownMenuGroup>
                    <DropdownMenuItem onClick={() => setAccount("Profile opened")}>Open profile</DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="items-start justify-start gap-2 p-panel">
        <div className="flex min-w-0 items-center gap-2">
          <SidebarTrigger />
          <output aria-label="Current workspace" className="font-medium">
            {workspace}
          </output>
        </div>
        <output aria-label="Account result" className="text-sm text-muted-foreground">
          {account}
        </output>
      </SidebarInset>
    </SidebarProvider>
  );
}
export const WorkspaceMenus: Story = {
  render: (args) => <WorkspaceLayout {...args} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const workspace = canvas.getByRole("button", { name: "Choose workspace" });
    workspace.focus();
    await userEvent.keyboard("{Enter}");
    const menu = await body.findByRole("menu");
    const engineering = within(menu).getByRole("menuitem", { name: "Engineering workspace" });
    await waitFor(() => {
      const bounds = engineering.getBoundingClientRect();
      const target = canvasElement.ownerDocument.elementFromPoint(
        bounds.left + bounds.width / 2,
        bounds.top + bounds.height / 2,
      );
      expect(engineering.contains(target)).toBe(true);
    });
    await userEvent.click(engineering);
    await expect(canvas.getByLabelText("Current workspace")).toHaveTextContent("Engineering workspace");
    await waitFor(() => expect(workspace).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }));
    await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
    const account = canvas.getByRole("button", { name: "Account actions" });
    account.focus();
    await userEvent.keyboard("{Enter}");
    const accountMenu = await body.findByRole("menu");
    const profile = within(accountMenu).getByRole("menuitem", { name: "Open profile" });
    await waitFor(() => {
      const bounds = profile.getBoundingClientRect();
      const target = canvasElement.ownerDocument.elementFromPoint(
        bounds.left + bounds.width / 2,
        bounds.top + bounds.height / 2,
      );
      expect(profile.contains(target)).toBe(true);
    });
    await userEvent.click(profile);
    await expect(canvas.getByLabelText("Account result")).toHaveTextContent("Profile opened");
    await waitFor(() => expect(account).toHaveFocus());
  },
};

function RenderContracts(): ReactElement {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [result, setResult] = useState("No submission");
  const isNarrow = useMediaQuery("(width < 48rem)");
  return (
    <SidebarProvider defaultOpen={false} className="max-md:flex-col">
      <Sidebar
        aria-label="Custom navigation"
        collapsible={isNarrow ? "none" : "icon"}
        className="max-md:h-auto max-md:w-full"
      >
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive
                  tooltip="Custom destination"
                  render={(props, state) => (
                    <a {...props} ref={linkRef} href="#custom" aria-current={state.active ? "page" : undefined}>
                      <HomeIcon aria-hidden />
                      <span className="underline">Custom destination</span>
                    </a>
                  )}
                />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="min-w-0 items-start gap-4 p-panel">
        <Button variant="outline" onClick={() => linkRef.current?.focus()}>
          <ArrowRightIcon data-icon="inline-start" className="rtl:rotate-180" />
          Focus destination
        </Button>
        <form
          className="flex w-full max-w-64 flex-col gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            setResult("Submitted");
          }}
        >
          <SidebarMenuButton variant="outline" onClick={() => setResult("Action selected")}>
            <CheckIcon aria-hidden />
            <span>Native action</span>
          </SidebarMenuButton>
          <SidebarGroup className="rounded-sm border border-border">
            <SidebarGroupLabel>Group action</SidebarGroupLabel>
            <SidebarGroupAction aria-label="Native group action" onClick={() => setResult("Group selected")}>
              <PlusIcon aria-hidden />
            </SidebarGroupAction>
          </SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem className="rounded-sm border border-border">
              <span className="flex h-control items-center ps-control-x pe-control-lg">Menu action</span>
              <SidebarMenuAction aria-label="Native menu action" onClick={() => setResult("Menu selected")}>
                <PlusIcon aria-hidden />
              </SidebarMenuAction>
            </SidebarMenuItem>
          </SidebarMenu>
          <p>
            Result: <output aria-label="Action result">{result}</output>
          </p>
        </form>
        <SidebarTrigger variant="outline" onClick={(event) => event.preventDefault()} />
        <div className="relative hidden h-control w-6 md:block">
          <SidebarRail
            className="start-0 end-auto translate-x-0"
            aria-label="Cancelled rail"
            onClick={(event) => event.preventDefault()}
          />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export const NativeRenderContracts: Story = {
  render: () => <RenderContracts />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const destination = canvas.getByRole("link", { name: "Custom destination" });
    const action = canvas.getByRole("button", { name: "Native action" });
    await expect(boundaryContrast(action)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    await expect(destination).toHaveAttribute("aria-current", "page");
    await userEvent.click(canvas.getByRole("button", { name: "Focus destination" }));
    await expect(destination).toHaveFocus();
    await waitFor(() =>
      expect(canvasElement.ownerDocument.querySelector('[data-slot="tooltip-content"]')).toHaveTextContent(
        "Custom destination",
      ),
    );
    await userEvent.click(action);
    await expect(canvas.getByRole("status", { name: "Action result" })).toHaveTextContent("Action selected");
    await userEvent.click(canvas.getByRole("button", { name: "Native group action" }));
    await expect(canvas.getByRole("status", { name: "Action result" })).toHaveTextContent("Group selected");
    await userEvent.click(canvas.getByRole("button", { name: "Native menu action" }));
    await expect(canvas.getByRole("status", { name: "Action result" })).toHaveTextContent("Menu selected");
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }));
    await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Cancelled rail" }));
    await expect(canvas.getByRole("button", { name: "Cancelled rail" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
  },
};

export const IconCollapse: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Toggle Sidebar" });
    const panel = canvas.getByRole("complementary", { name: "Project navigation" });
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    // An open sidebar leaves its icon trigger unfilled at rest.
    await expect(getComputedStyle(trigger).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    const expandedWidth = panel.getBoundingClientRect().width;
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
    await waitFor(() => expect(panel.getBoundingClientRect().width).toBeLessThan(expandedWidth));
    await expect(canvas.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    await waitFor(() => {
      const link = canvas.getByRole("link", { name: "Home" }).getBoundingClientRect();
      const bounds = panel.getBoundingClientRect();
      expect(link.right).toBeLessThanOrEqual(bounds.right);
      expect(link.left).toBeGreaterThanOrEqual(bounds.left);
      expect(Math.abs((link.left + link.right) / 2 - (bounds.left + bounds.right) / 2)).toBeLessThanOrEqual(1);
    });
    await expect(canvas.queryByRole("textbox", { name: "Search projects" })).not.toBeInTheDocument();
    const icon = canvas.getByRole("link", { name: "Home" }).querySelector("svg");
    await waitFor(() => {
      const link = canvas.getByRole("link", { name: "Home" }).getBoundingClientRect();
      const bounds = icon?.getBoundingClientRect();
      expect(bounds).toBeDefined();
      expect(Math.abs((bounds?.left ?? 0) + (bounds?.right ?? 0) - link.left - link.right)).toBeLessThanOrEqual(1);
    });
    await expect(canvas.queryByRole("link", { name: "Recent documents" })).not.toBeInTheDocument();
    await userEvent.click(trigger);
    await waitFor(() => expect(panel.getBoundingClientRect().width).toBe(expandedWidth));
    await expect(canvas.getByRole("link", { name: "Recent documents" })).toBeVisible();
  },
};

export const Offcanvas: Story = {
  args: { collapsible: "offcanvas" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }));
    await expect(canvas.queryByRole("link", { name: "Home" })).not.toBeInTheDocument();
    await expect(canvas.queryByRole("complementary", { name: "Project navigation" })).not.toBeInTheDocument();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Collapse desktop" })).toHaveFocus();
    await userEvent.click(canvas.getByRole("button", { name: "Expand desktop" }));
    await expect(canvas.getByRole("link", { name: "Home" })).toBeVisible();
  },
};

export const NonCollapsible: Story = {
  args: { collapsible: "none" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const panel = canvas.getByRole("complementary", { name: "Project navigation" });
    const width = panel.getBoundingClientRect().width;
    const toggle = canvas.queryByRole("button", { name: "Toggle Sidebar" });
    if (toggle) await userEvent.click(toggle);
    await expect(canvas.getByRole("status", { name: "Sidebar state" })).toHaveTextContent("Navigation: Always visible");
    await expect(canvas.getByRole("link", { name: "Documents" })).toBeVisible();
    await expect(panel.getBoundingClientRect().width).toBe(width);
  },
};

const expectAlignedRows: Story["play"] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  const panel = canvas.getByRole("complementary", { name: "Project navigation" });
  const documents = within(panel).getByRole("link", { name: "Documents" });
  // A nested destination starts further in than its parent's label.
  const nested = within(panel).getByRole("link", { name: "Recent documents" });
  await expect(getFirstLine(nested).left).toBeGreaterThan(getFirstLine(documents).left);
  // The count and the actions end their rows in one column, each level with its own row's text.
  const count = within(panel).getByText("3");
  const add = within(panel).getByRole("button", { name: "Add project" });
  const actions = within(panel).getByRole("button", { name: "Document actions" });
  await expect(getOffsetFromFirstLine(add, within(panel).getByText("Projects"))).toBeLessThanOrEqual(1);
  await expect(getOffsetFromFirstLine(actions, documents)).toBeLessThanOrEqual(1);
  await expect(getOffsetFromFirstLine(count, within(panel).getByRole("link", { name: "Home" }))).toBeLessThanOrEqual(1);
  const centre = (element: Element): number => {
    const { left, width } = element.getBoundingClientRect();
    return left + width / 2;
  };
  await expect(Math.abs(centre(add) - centre(actions))).toBeLessThanOrEqual(1);
  await expect(Math.abs(centre(count) - centre(actions))).toBeLessThanOrEqual(1);
};
export const AlignedRowsCompact: Story = {
  args: { collapsible: "none" },
  globals: { density: "compact" },
  play: expectAlignedRows,
};
export const AlignedRowsComfortable: Story = { ...AlignedRowsCompact, globals: { density: "comfortable" } };
export const AlignedRowsTouch: Story = { ...AlignedRowsCompact, globals: { density: "touch" } };

export const NestedTheme: Story = {
  args: { collapsible: "none" },
  globals: { theme: "dark", preset: "default" },
  render: (args) => (
    <div data-theme="light" data-testid="Sidebar--nested-theme" className="bg-background text-foreground">
      <SidebarProvider className="max-md:flex-col">
        <Layout {...args} />
      </SidebarProvider>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const themed = getComputedStyle(canvas.getByTestId("Sidebar--nested-theme")).backgroundColor;
    const panel = canvas.getByRole("complementary", { name: "Project navigation" });
    await expect(themed).not.toBe(getComputedStyle(canvasElement.ownerDocument.body).backgroundColor);
    await expect(getComputedStyle(panel).backgroundColor).toBe(themed);
    await assertLayoutContained(canvasElement);
  },
};

export const KeyboardShortcut: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("textbox", { name: "Search projects" }));
    await userEvent.keyboard("{Control>}b{/Control}");
    await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
    canvas.getByRole("button", { name: "Toggle Sidebar" }).focus();
    await userEvent.keyboard("{Meta>}b{/Meta}");
    await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "true");
  },
};

function ControlledLayout(args: LayoutProps): ReactElement {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <SidebarProvider open={isOpen} onOpenChange={setIsOpen}>
      <Layout {...args} />
    </SidebarProvider>
  );
}

export const Controlled: Story = {
  render: (args) => <ControlledLayout {...args} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }));
    await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Collapse desktop" }));
    await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
  },
};

export const ObserverCallback: Story = {
  render: (args) => (
    <SidebarProvider onOpenChange={fn()}>
      <Layout {...args} />
    </SidebarProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }));
    await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }));
    await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "true");
  },
};

export const IconTooltip: Story = {
  render: (args) => (
    <SidebarProvider defaultOpen={false}>
      <Layout {...args} />
    </SidebarProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: "Home" });
    await userEvent.hover(link);
    await waitFor(() => {
      const popup = canvasElement.ownerDocument.querySelector('[data-slot="tooltip-content"]');
      expect(popup).toBeVisible();
      expect(popup).toHaveTextContent("Home");
    });
    await expect(link).not.toHaveAttribute("role", "button");
    await userEvent.unhover(link);
    await userEvent.click(canvas.getByRole("button", { name: "Expand desktop" }));
    await userEvent.hover(link);
    await waitFor(() =>
      expect(canvasElement.ownerDocument.querySelector('[data-slot="tooltip-content"]')).not.toBeInTheDocument(),
    );
  },
};

const railGroups = ["Overview", "Documents", "Administration"];

export const IconRailOverflow: Story = {
  render: () => (
    <SidebarProvider defaultOpen={false} className="relative h-80 min-h-0" data-scroll="none">
      <Sidebar aria-label="Long navigation" collapsible="icon" position="container">
        <SidebarContent>
          {railGroups.map((group) => (
            <SidebarGroup key={group}>
              <SidebarGroupLabel>{group}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {[1, 2, 3, 4, 5].map((index) => (
                    <SidebarMenuItem key={index}>
                      <SidebarMenuButton tooltip={`${group} ${index}`}>
                        <FileIcon aria-hidden />
                        <span>{`${group} ${index}`}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <SettingsIcon aria-hidden />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarTrigger />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="p-panel">
        <p>The collapsed rail scrolls when its menu is taller than the sidebar.</p>
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvasElement }) => {
    const content = canvasElement.querySelector<HTMLElement>('[data-slot="sidebar-content"]');
    await expect(content).not.toBeNull();
    await expect(content!.scrollHeight).toBeGreaterThan(content!.clientHeight);
    await assertLayoutContained(canvasElement);
  },
};

export const Floating: Story = {
  ...IconCollapse,
  args: { variant: "floating", collapsible: "icon" },
};

export const CompactDensity: Story = {
  ...IconCollapse,
  render: (args) => (
    <DensityProvider density="compact">
      <SidebarProvider>
        <Layout {...args} />
      </SidebarProvider>
    </DensityProvider>
  ),
};

export const ComfortableDensity: Story = {
  ...IconCollapse,
  render: (args) => (
    <DensityProvider density="comfortable">
      <SidebarProvider>
        <Layout {...args} />
      </SidebarProvider>
    </DensityProvider>
  ),
};

export const Inset: Story = {
  ...IconCollapse,
  args: { variant: "inset", collapsible: "icon" },
};

export const RightSide: Story = {
  args: { side: "right" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const panel = canvas.getByRole("complementary", { name: "Project navigation" });
    await expect(panel.getBoundingClientRect().right).toBe(canvasElement.ownerDocument.documentElement.clientWidth);
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }));
    await waitFor(() => expect(panel.getBoundingClientRect().width).toBe(48));
    await expect(panel.getBoundingClientRect().right).toBe(canvasElement.ownerDocument.documentElement.clientWidth);
  },
};

export const MobileSheet: Story = {
  // Only the default preset draws the sheet in the page colour; the shadcn preset has its own sidebar colour.
  globals: { preset: "default", viewport: { value: "phone", isRotated: false } },
  render: (args) => (
    <SidebarProvider density="compact">
      <Layout {...args} />
    </SidebarProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Toggle Sidebar" });
    await expect(canvas.queryByRole("link", { name: "Home" })).not.toBeInTheDocument();
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Sidebar" });
    await expect(dialog).toHaveAccessibleDescription("Displays the mobile sidebar.");
    const view = canvasElement.ownerDocument.defaultView!;
    expect(view.getComputedStyle(dialog).backgroundColor).toBe(
      view.getComputedStyle(canvasElement.ownerDocument.body).backgroundColor,
    );
    expect(view.getComputedStyle(dialog).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    await expect(dialog.getBoundingClientRect().width).toBe(288);
    const brand = within(dialog).getByText("Workspace").getBoundingClientRect();
    const close = within(dialog).getByRole("button", { name: "Close" }).getBoundingClientRect();
    await expect(
      brand.right <= close.left || brand.left >= close.right || brand.bottom <= close.top || brand.top >= close.bottom,
    ).toBe(true);
    await expect(within(dialog).getByRole("textbox", { name: "Search projects" }).getBoundingClientRect().height).toBe(
      20,
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await waitFor(() => expect(within(canvasElement.ownerDocument.body).queryByRole("dialog")).not.toBeInTheDocument());
  },
};

export const MobileRightRtl: Story = { ...MobileSheet, args: { side: "right", dir: "rtl" } };

export const MobileInheritedRtl: Story = {
  ...MobileSheet,
  render: (args) => (
    <DirectionProvider direction="rtl">
      <SidebarProvider>
        <Layout {...args} />
      </SidebarProvider>
    </DirectionProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Toggle Sidebar" });
    await userEvent.click(trigger);
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", { name: "Sidebar" });
    await expect(dialog).toHaveAttribute("dir", "rtl");
    expect(canvasElement.ownerDocument.defaultView!.getComputedStyle(dialog).direction).toBe("rtl");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Loading: Story = {
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args} aria-label="Loading projects">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton disabled>
                <HomeIcon aria-hidden />
                <span>Loading projects</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSkeleton showIcon role="status" aria-label="Loading navigation" />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSkeleton role="status" aria-label="Loading another item" />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const indicator = canvas.getByRole("status", { name: "Loading navigation" });
    await expect(indicator).toBeVisible();
    await expect(indicator.getBoundingClientRect().height).toBeGreaterThan(0);
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }));
    await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
  },
};

export const CollapsibleGroup: Story = {
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args} aria-label="Collapsible navigation">
        <SidebarContent>
          <Collapsible defaultOpen>
            <SidebarGroup>
              <SidebarGroupLabel render={<CollapsibleTrigger />}>Project folders</SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton render={<a href="#folder" />}>
                        <FileIcon aria-hidden />
                        <span>Folder link</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Project folders" }));
    await waitFor(() => expect(canvas.queryByRole("link", { name: "Folder link" })).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole("button", { name: "Project folders" }));
    await expect(await canvas.findByRole("link", { name: "Folder link" })).toBeVisible();
  },
};

const inputClassName = fn((state: Input.State) => (state.disabled ? "h-12 min-w-0" : "h-8 min-w-0"));
const inputRef = fn();
const inputValueChange = fn();
export const NativeInputCallback: Story = {
  render: (args) => {
    const [isDisabled, setIsDisabled] = useState(false);
    const searchId = useId();
    return (
      <SidebarProvider className="min-h-0">
        <Sidebar {...args} className="h-auto w-full max-w-sm" collapsible="none" aria-label="Input callback navigation">
          <SidebarHeader>
            <Field>
              <FieldLabel htmlFor={searchId}>State-aware search</FieldLabel>
              <div className="flex items-center gap-control-gap">
                <SidebarInput
                  id={searchId}
                  disabled={isDisabled}
                  className={inputClassName}
                  ref={inputRef}
                  onValueChange={inputValueChange}
                />
                <Button
                  variant="outline"
                  className={isDisabled ? "h-12" : "h-8"}
                  onClick={() => setIsDisabled(!isDisabled)}
                >
                  {isDisabled ? <CheckIcon data-icon="inline-start" /> : <BanIcon data-icon="inline-start" />}
                  {isDisabled ? "Enable search" : "Disable search"}
                </Button>
              </div>
            </Field>
          </SidebarHeader>
        </Sidebar>
      </SidebarProvider>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "State-aware search" });
    await expect(inputClassName).toHaveBeenCalledWith(expect.objectContaining({ disabled: false }));
    await expect(inputRef).toHaveBeenCalledWith(input);
    await expect(input.getBoundingClientRect().height).toBe(32);
    await userEvent.type(input, "project");
    await expect(inputValueChange).toHaveBeenLastCalledWith("project", expect.anything());
    await userEvent.click(canvas.getByRole("button", { name: "Disable search" }));
    await expect(input).toBeDisabled();
    await expect(inputClassName).toHaveBeenCalledWith(expect.objectContaining({ disabled: true }));
    await waitFor(() => expect(input.getBoundingClientRect().height).toBe(48));
    await userEvent.click(canvas.getByRole("button", { name: "Enable search" }));
    await expect(input).toBeEnabled();
    await waitFor(() => expect(input.getBoundingClientRect().height).toBe(32));
    await userEvent.type(input, "-new");
    await expect(inputValueChange).toHaveBeenLastCalledWith("project-new", expect.anything());
  },
};

export const TrailingContent: Story = {
  render: () => (
    <SidebarProvider>
      <div style={{ width: 180 }}>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton trailing={123456} onClick={fn()}>
              <FileIcon />
              <span>A very long playlist title that must truncate</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </div>
    </SidebarProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "A very long playlist title that must truncate 123456" });
    const count = canvas.getByText("123456");
    await expect(count).toBeVisible();
    const bounds = button.getBoundingClientRect();
    const countBounds = count.getBoundingClientRect();
    await expect(countBounds.right).toBeLessThanOrEqual(bounds.right);
    await expect(countBounds.left).toBeGreaterThan(bounds.left);
    await expect(button.scrollWidth).toBe(button.clientWidth);
    await userEvent.click(button);
    await expect(button).toHaveFocus();
  },
};

function IsolatedSearch({ name }: { name: string }): ReactElement {
  const searchId = useId();
  return (
    <SidebarProvider data-testid={`${name} sidebar`} className="min-h-0">
      <Field>
        <FieldLabel htmlFor={searchId}>{name} search</FieldLabel>
        <div className="flex items-center gap-control-gap">
          <SidebarInput id={searchId} className="min-w-0" />
          <SidebarTrigger aria-label={`${name} toggle`} variant="outline" />
        </div>
      </Field>
    </SidebarProvider>
  );
}

export const InstanceIsolation: Story = {
  render: () => (
    <div className="flex w-full max-w-sm flex-col items-start gap-4">
      <Button variant="outline">
        <SettingsIcon data-icon="inline-start" />
        Host control
      </Button>
      <IsolatedSearch name="First" />
      <IsolatedSearch name="Second" />
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("textbox", { name: "First search" }));
    await userEvent.keyboard("{Control>}b{/Control}");
    await expect(canvas.getByRole("button", { name: "First toggle" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
    await expect(canvas.getByRole("button", { name: "Second toggle" })).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(canvas.getByRole("textbox", { name: "Second search" }));
    await userEvent.keyboard("{Control>}b{/Control}");
    await expect(canvas.getByRole("button", { name: "First toggle" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
    await expect(canvas.getByRole("button", { name: "Second toggle" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Host control" }));
    await userEvent.keyboard("{Control>}b{/Control}");
    await expect(canvas.getByRole("button", { name: "First toggle" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
    await expect(canvas.getByRole("button", { name: "Second toggle" })).toHaveAttribute("aria-expanded", "false");
    await assertLayoutContained(canvasElement);
  },
};
export const OwnerPersistence: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const document = canvasElement.ownerDocument;
    document.cookie = "sidebar_state=host-owned; path=/";
    try {
      await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }));
      await expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toHaveAttribute("aria-expanded", "false");
      await assertLayoutContained(canvasElement);
      await expect(document.cookie.split("; ")).toContain("sidebar_state=host-owned");
    } finally {
      document.cookie = "sidebar_state=; max-age=0; path=/";
    }
  },
};

export const WorkspaceMenusCompactRight: Story = {
  ...WorkspaceMenus,
  args: { side: "right" },
  globals: { density: "compact", theme: "light" },
};

export const RightCompactDensity: Story = {
  ...IconCollapse,
  args: { side: "right" },
  globals: { density: "compact", theme: "light" },
};

export const RightComfortableDensity: Story = {
  ...IconCollapse,
  args: { side: "right" },
  globals: { density: "comfortable", theme: "light" },
};

const menuRowSizes = ["sm", "default", "lg"] as const;
const menuRowDensities = ["compact", "comfortable", "touch"] as const;

// A count or an action at the end of a row shares the row's vertical centre at every button size and density.
export const RowEndAlignment: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex w-64 flex-col gap-section">
        {menuRowDensities.map((density) => (
          <DensityProvider key={density} density={density}>
            <SidebarMenu aria-label={`${density} rows`}>
              {menuRowSizes.map((size) => (
                <SidebarMenuItem key={size}>
                  <SidebarMenuButton size={size}>
                    <FileIcon aria-hidden />
                    <span>{`Count, ${size}`}</span>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>3</SidebarMenuBadge>
                </SidebarMenuItem>
              ))}
              {menuRowSizes.map((size) => (
                <SidebarMenuItem key={size}>
                  <SidebarMenuButton size={size}>
                    <FileIcon aria-hidden />
                    <span>{`Action, ${size}`}</span>
                  </SidebarMenuButton>
                  <SidebarMenuAction aria-label={`Add to ${size}, ${density}`} onClick={fn()}>
                    <PlusIcon />
                  </SidebarMenuAction>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </DensityProvider>
        ))}
      </div>
    </SidebarProvider>
  ),
  play: async ({ canvasElement }) => {
    const middleOf = (element: Element): number => {
      const { top, height } = element.getBoundingClientRect();
      return top + height / 2;
    };
    const canvas = within(canvasElement);
    const offsets: Record<string, number> = {};
    for (const density of menuRowDensities) {
      for (const item of within(canvas.getByRole("list", { name: `${density} rows` })).getAllByRole("listitem")) {
        const [row, end] = [item.firstElementChild!, item.lastElementChild!];
        offsets[`${density}: ${row.textContent}`] = Math.round(Math.abs(middleOf(end) - middleOf(row)) * 10) / 10;
      }
    }
    await expect(Object.entries(offsets).filter(([, offset]) => offset > 0.5)).toEqual([]);
  },
};
