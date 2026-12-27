import { render } from "@alexgorbatchev/bun-browser-test/react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import {
  CalendarIcon,
  ChevronRightIcon,
  FolderIcon,
  GitBranchIcon,
  HomeIcon,
  InfoIcon,
  PlusIcon,
  StarIcon,
  TagIcon,
} from "lucide-react";
import "../../../.storybook/preview.css";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../Accordion.js";
import { Badge } from "../Badge.js";
import { Button } from "../Button.js";
import { ButtonGroup, ButtonGroupText } from "../ButtonGroup.js";
import { ButtonLink } from "../ButtonLink.js";
import { FieldTitle } from "../Field.js";
import { IconText } from "../IconText.js";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "../InputGroup.js";
import { Item, ItemContent, ItemTitle } from "../Item.js";
import { Kbd } from "../Kbd.js";
import { Label } from "../Label.js";
import { Marker, MarkerContent, MarkerIcon } from "../Marker.js";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../NavigationMenu.js";
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "../Pagination.js";
import { Select, SelectTrigger, SelectValue } from "../Select.js";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
} from "../Sidebar.js";
import { StatusDot } from "../StatusDot.js";
import { Stepper, StepperIndicator, StepperList, StepperTrigger } from "../Stepper.js";
import { Tabs, TabsList, TabsTrigger } from "../Tabs.js";
import { Text } from "../Text.js";
import { Toggle } from "../Toggle.js";
import { ToggleGroup, ToggleGroupItem } from "../ToggleGroup.js";
import { Toolbar, ToolbarButton, ToolbarLink } from "../Toolbar.js";

test("trims cap-to-alphabetic text boxes across controls and navigation components", async () => {
  const screen = await render(
    <div className="flex flex-col gap-3">
      <Button data-testid="btn-bare">
        <PlusIcon data-icon="inline-start" />
        Tasks {2}
      </Button>
      <Button data-testid="btn-span">
        <PlusIcon data-icon="inline-start" />
        <span>Tasks 2</span>
        <Kbd>K</Kbd>
      </Button>
      <Button data-testid="btn-inline" size="inline" variant="link">
        <span>Inline link</span>
      </Button>
      <ButtonLink data-testid="link-bare" href="#x">
        <PlusIcon data-icon="inline-start" />
        Open
      </ButtonLink>
      <Toggle data-testid="toggle-bare">
        <PlusIcon data-icon="inline-start" />
        Plans 1
      </Toggle>
      <ToggleGroup defaultValue={["a"]}>
        <ToggleGroupItem data-testid="group-bare" value="a">
          <PlusIcon data-icon="inline-start" />
          Ideas 3
        </ToggleGroupItem>
      </ToggleGroup>
      <Badge data-testid="badge-bare" variant="secondary">
        <PlusIcon data-icon="inline-start" />
        argument
      </Badge>
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger data-testid="tab-bare" value="a">
            <HomeIcon />
            Overview
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <Accordion>
        <AccordionItem value="one">
          <AccordionTrigger data-testid="accordion-bare">Section heading</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
      </Accordion>
      <Label data-testid="label-bare">
        <TagIcon className="size-4" />
        Category
      </Label>
      <FieldTitle data-testid="field-title-bare">
        <TagIcon className="size-4" />
        Field title
      </FieldTitle>
      <ButtonGroup>
        <ButtonGroupText data-testid="btn-group-text-bare">
          <StarIcon />
          Pinned
        </ButtonGroupText>
      </ButtonGroup>
      <InputGroup>
        <InputGroupAddon data-testid="input-addon-bare">
          <TagIcon />
          Prefix
        </InputGroupAddon>
        <InputGroupInput aria-label="Filter" />
        <InputGroupText data-testid="input-text-bare">
          <StarIcon />
          Suffix
        </InputGroupText>
      </InputGroup>
      <Item>
        <ItemContent>
          <ItemTitle data-testid="item-title-bare">
            <StarIcon className="size-4" />
            Item title
          </ItemTitle>
        </ItemContent>
      </Item>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger data-testid="nav-trigger-bare">Docs</NavigationMenuTrigger>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink data-testid="nav-link-bare" href="#home">
              <HomeIcon />
              Home
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Toolbar>
        <ToolbarButton data-testid="toolbar-btn-bare">
          <PlusIcon />
          Add
        </ToolbarButton>
        <ToolbarLink data-testid="toolbar-link-bare" href="#docs">
          <HomeIcon />
          Docs
        </ToolbarLink>
      </Toolbar>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink data-testid="pagination-link-bare" size="default" href="#next">
              <ChevronRightIcon />
              Next
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <Stepper defaultValue="1">
        <StepperList>
          <StepperTrigger data-testid="stepper-trigger-bare" value="1">
            <StepperIndicator>1</StepperIndicator>
            Details
          </StepperTrigger>
        </StepperList>
      </Stepper>
      <StatusDot data-testid="status-dot-count" count={14} />
      <Marker data-testid="marker-row">
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>Switched branch</MarkerContent>
      </Marker>
    </div>,
  );

  for (const id of [
    "btn-bare",
    "btn-span",
    "link-bare",
    "toggle-bare",
    "group-bare",
    "badge-bare",
    "tab-bare",
    "accordion-bare",
    "label-bare",
    "field-title-bare",
    "btn-group-text-bare",
    "input-addon-bare",
    "input-text-bare",
    "item-title-bare",
    "nav-trigger-bare",
    "nav-link-bare",
    "toolbar-btn-bare",
    "toolbar-link-bare",
    "pagination-link-bare",
    "stepper-trigger-bare",
  ]) {
    const el = screen.getByTestId(id).element();
    const label = el.querySelector<HTMLElement>("[data-slot=control-label], span:not([data-slot])");
    expect(label, `${id} should have a label span`).not.toBeNull();
    const style = getComputedStyle(label!);
    expect(style.textBoxTrim, `${id} textBoxTrim`).toBe("trim-both");
    expect(style.textBoxEdge, `${id} textBoxEdge`).toBe("cap alphabetic");
  }

  // StatusDot count and MarkerContent apply text-trim-cap directly.
  const dotCount = screen
    .getByTestId("status-dot-count")
    .element()
    .querySelector<HTMLElement>("[data-slot=status-dot-count]");
  expect(getComputedStyle(dotCount!).textBoxTrim).toBe("trim-both");

  const markerContent = screen
    .getByTestId("marker-row")
    .element()
    .querySelector<HTMLElement>("[data-slot=marker-content]");
  expect(getComputedStyle(markerContent!).textBoxTrim).toBe("trim-both");

  // Inline buttons stay untrimmed so they keep the surrounding text's baseline.
  const inlineLabel = screen.getByTestId("btn-inline").element().querySelector<HTMLElement>("span");
  expect(inlineLabel).not.toBeNull();
  expect(getComputedStyle(inlineLabel!).textBoxTrim).toBe("none");

  // Non-text slots such as Kbd and StepperIndicator are excluded from text-box trimming.
  const kbd = screen.getByTestId("btn-span").element().querySelector<HTMLElement>("[data-slot=kbd]");
  expect(kbd).not.toBeNull();
  expect(getComputedStyle(kbd!).textBoxTrim).toBe("none");

  const stepIndicator = screen
    .getByTestId("stepper-trigger-bare")
    .element()
    .querySelector<HTMLElement>("[data-slot=stepper-indicator]");
  expect(stepIndicator).not.toBeNull();
  expect(getComputedStyle(stepIndicator!).textBoxTrim).toBe("none");
});

test("trims the selected text however the select resolves it", async () => {
  const items = { 31: "Day 31", today: "Today" };
  const screen = await render(
    <div className="flex gap-3">
      <Select items={items} defaultValue="today">
        <SelectTrigger data-testid="select-items">
          <SelectValue />
        </SelectTrigger>
      </Select>
      <Select items={items}>
        <SelectTrigger data-testid="select-placeholder">
          <SelectValue placeholder="Pick a day" />
        </SelectTrigger>
      </Select>
      <Select defaultValue="31">
        <SelectTrigger data-testid="select-function">
          <SelectValue>{(value: string) => `Day ${value}`}</SelectValue>
        </SelectTrigger>
      </Select>
      <Select items={items} multiple defaultValue={["today", "31"]}>
        <SelectTrigger data-testid="select-multiple">
          <SelectValue />
        </SelectTrigger>
      </Select>
    </div>,
  );

  for (const [id, text] of [
    ["select-items", "Today"],
    ["select-placeholder", "Pick a day"],
    ["select-function", "Day 31"],
    ["select-multiple", "Today, Day 31"],
  ] as const) {
    const trigger = screen.getByTestId(id).element();
    const label = trigger.querySelector<HTMLElement>("[data-slot=control-label]");
    expect(label?.textContent, `${id} text`).toBe(text);
    expect(getComputedStyle(label!).textBoxTrim, `${id} textBoxTrim`).toBe("trim-both");
    const triggerBox = trigger.getBoundingClientRect();
    const labelBox = label!.getBoundingClientRect();
    expect(
      Math.abs((triggerBox.top + triggerBox.bottom) / 2 - (labelBox.top + labelBox.bottom) / 2),
      `${id} is centered on its capital letters`,
    ).toBeLessThanOrEqual(0.5);
  }
});

test("IconText and Text keep icons optically centered on line 1 for both single-line and wrapped text", async () => {
  const screen = await render(
    <div className="flex w-60 flex-col gap-4">
      <IconText data-testid="icontext-single" startEnhancer={<InfoIcon aria-hidden="true" />}>
        Single line
      </IconText>
      <IconText data-testid="icontext-multi" startEnhancer={<InfoIcon aria-hidden="true" />}>
        Multi-line wrapped paragraph text that spans across several lines while keeping the icon aligned to line one
      </IconText>
      <Text data-testid="text-multi" size="sm" startEnhancer={<InfoIcon aria-hidden="true" />}>
        Text component paragraph with a leading icon that stays aligned to the cap-height of the first line
      </Text>
    </div>,
  );

  const singleRoot = screen.getByTestId("icontext-single").element();
  const singleIcon = singleRoot.querySelector<HTMLElement>("[data-slot=icon-text-icon]")!.getBoundingClientRect();
  const singleText = singleRoot.querySelector<HTMLElement>("[data-slot=icon-text-content]")!.getBoundingClientRect();
  expect(
    Math.abs((singleIcon.top + singleIcon.bottom) / 2 - (singleText.top + singleText.bottom) / 2),
  ).toBeLessThanOrEqual(1);

  for (const id of ["icontext-multi", "text-multi"]) {
    const root = screen.getByTestId(id).element();
    const icon = root.querySelector<HTMLElement>("[data-slot=icon-text-icon]")!.getBoundingClientRect();
    const content = root.querySelector<HTMLElement>("[data-slot=icon-text-content]")!;
    const textRect = content.getBoundingClientRect();
    const lineHeight = Number.parseFloat(getComputedStyle(content).lineHeight);
    expect(textRect.height, `${id} should wrap to multiple lines`).toBeGreaterThan(lineHeight * 2);
    expect(Math.abs(icon.top - textRect.top), `${id} icon top aligns with line 1 cap-top`).toBeLessThanOrEqual(1);
    expect((icon.top + icon.bottom) / 2, `${id} icon stays on line 1, not paragraph center`).toBeLessThan(
      (textRect.top + textRect.bottom) / 2 - lineHeight * 0.5,
    );
  }
});

test("truncated and clamped trimmed labels keep descenders unclipped while preserving optical icon alignment", async () => {
  const screen = await render(
    <div
      data-testid="descender-showcase"
      className="flex w-72 flex-col gap-3 bg-background p-4 text-foreground"
      data-theme="light"
    >
      <SidebarProvider className="min-h-0">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton data-testid="sidebar-today">
              <CalendarIcon />
              <span>Today</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton data-testid="sidebar-library" trailing="12">
              <FolderIcon />
              <span data-testid="sidebar-library-label">Library gjpqy</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuSub>
              <SidebarMenuSubItem>
                <SidebarMenuSubButton data-testid="sidebar-sub" href="#x">
                  <FolderIcon />
                  <span>Today Library gjpqy</span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarProvider>

      <IconText data-testid="icontext-truncate" truncate startEnhancer={<InfoIcon aria-hidden="true" />}>
        Today Library gjpqy
      </IconText>

      <div className="w-32">
        <IconText data-testid="icontext-ellipsis" truncate startEnhancer={<InfoIcon aria-hidden="true" />}>
          Today Library gjpqy overflow ellipsis
        </IconText>
      </div>

      <Text data-testid="text-truncate" size="sm" truncate startEnhancer={<InfoIcon aria-hidden="true" />}>
        Today Library gjpqy
      </Text>

      <div className="w-40">
        <Text data-testid="text-lines" size="sm" lines={2} startEnhancer={<InfoIcon aria-hidden="true" />}>
          First line normal text gjpqy Today Library extra overflow words
        </Text>
      </div>

      <Button data-testid="button-truncate" truncate variant="outline">
        <PlusIcon data-icon="inline-start" />
        Today Library gjpqy
      </Button>

      <ButtonLink data-testid="buttonlink-truncate" truncate variant="outline" href="#x">
        <PlusIcon data-icon="inline-start" />
        Today Library gjpqy
      </ButtonLink>

      <Badge data-testid="badge-desc" variant="secondary">
        <PlusIcon data-icon="inline-start" />
        Today gjpqy
      </Badge>

      <Item>
        <ItemContent>
          <ItemTitle data-testid="item-title">
            <StarIcon className="size-4" />
            Today Library gjpqy
          </ItemTitle>
          <ItemTitle data-testid="item-title-plain">
            <span>Today Library gjpqy</span>
          </ItemTitle>
        </ItemContent>
      </Item>

      <Select defaultValue="today">
        <SelectTrigger data-testid="select-trigger" className="w-48">
          <SelectValue>
            <FolderIcon className="size-4" />
            <span>Today Library gjpqy</span>
          </SelectValue>
        </SelectTrigger>
      </Select>
    </div>,
  );

  const showcase = screen.getByTestId("descender-showcase");
  const root = showcase.element() as HTMLElement;
  const shot = await showcase.screenshot({ base64: true });
  const b64 = typeof shot === "string" ? shot : shot.base64;
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = (err) => reject(err);
    img.src = `data:image/png;base64,${b64}`;
  });
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  const rootRect = root.getBoundingClientRect();
  const scaleX = img.width / rootRect.width;
  const scaleY = img.height / rootRect.height;
  const pixels = ctx.getImageData(0, 0, img.width, img.height).data;
  const bgR = pixels[0]!;
  const bgG = pixels[1]!;
  const bgB = pixels[2]!;

  const countInkBelowBaseline = (label: HTMLElement): number => {
    const rect = label.getBoundingClientRect();
    const x0 = Math.max(0, Math.floor((rect.left - rootRect.left) * scaleX));
    const x1 = Math.min(img.width, Math.ceil((rect.right - rootRect.left) * scaleX));
    const y0 = Math.max(0, Math.round((rect.bottom - rootRect.top) * scaleY));
    const y1 = Math.min(img.height, Math.ceil((rect.bottom - rootRect.top + 4) * scaleY));
    let ink = 0;
    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        const idx = (y * img.width + x) * 4;
        const diff = Math.abs(pixels[idx]! - bgR) + Math.abs(pixels[idx + 1]! - bgG) + Math.abs(pixels[idx + 2]! - bgB);
        if (diff > 40) {
          ink++;
        }
      }
    }
    return ink;
  };

  // Every single-line truncated / trimmed label must paint descender ink below its alphabetic baseline.
  const truncatedIds = [
    "sidebar-today",
    "sidebar-library-label",
    "sidebar-sub",
    "icontext-truncate",
    "icontext-ellipsis",
    "text-truncate",
    "button-truncate",
    "buttonlink-truncate",
  ];
  for (const id of truncatedIds) {
    const el = screen.getByTestId(id).element() as HTMLElement;
    const label =
      el.querySelector<HTMLElement>(
        "[data-slot=icon-text-content], [data-slot=control-label], span:not([data-slot])",
      ) ?? el;
    const style = getComputedStyle(label);
    expect(style.textBoxTrim, `${id} textBoxTrim`).toBe("trim-both");
    expect(style.textBoxEdge, `${id} textBoxEdge`).toBe("cap alphabetic");
    expect(style.overflowX, `${id} overflowX`).toBe("clip");
    expect(style.overflowY, `${id} overflowY`).toBe("visible");
    expect(countInkBelowBaseline(label), `${id} descender ink below baseline`).toBeGreaterThan(0);
  }

  // Ellipsized IconText actually overflows horizontally while staying on a single line.
  const ellipsizedLabel = screen
    .getByTestId("icontext-ellipsis")
    .element()
    .querySelector<HTMLElement>("[data-slot=icon-text-content]")!;
  expect(ellipsizedLabel.scrollWidth).toBeGreaterThan(ellipsizedLabel.clientWidth);

  // Badge, ItemTitle (with and without icon), and SelectTrigger keep descenders unclipped.
  // Badge, ItemTitle (with and without icon), and SelectTrigger keep descenders unclipped.
  for (const id of ["badge-desc", "item-title", "item-title-plain", "select-trigger"]) {
    const el = screen.getByTestId(id).element() as HTMLElement;
    const label = el.querySelector<HTMLElement>("[data-slot=control-label], span:not([data-slot])")!;
    expect(countInkBelowBaseline(label), `${id} descender ink below baseline`).toBeGreaterThan(0);
  }

  // Multi-line clamped Text uses cap-to-text trimming so line 1 aligns to cap-height and line 2 descenders stay inside.
  const clampedRoot = screen.getByTestId("text-lines").element();
  const clampedIcon = clampedRoot.querySelector<HTMLElement>("[data-slot=icon-text-icon]")!.getBoundingClientRect();
  const clampedContent = clampedRoot.querySelector<HTMLElement>("[data-slot=icon-text-content]")!;
  const clampedStyle = getComputedStyle(clampedContent);
  expect(clampedStyle.textBoxTrim).toBe("trim-both");
  expect(clampedStyle.textBoxEdge).toBe("cap text");
  expect(Math.abs(clampedIcon.top - clampedContent.getBoundingClientRect().top)).toBeLessThanOrEqual(1);

  // Button truncate with icon keeps icon beside text and optically centered.
  for (const id of ["button-truncate", "buttonlink-truncate", "sidebar-today"]) {
    const rootEl = screen.getByTestId(id).element();
    const iconRect = rootEl.querySelector("svg")!.getBoundingClientRect();
    const labelRect = rootEl
      .querySelector<HTMLElement>("[data-slot=control-label], span:not([data-slot])")!
      .getBoundingClientRect();
    expect(iconRect.right, `${id} icon sits left of label`).toBeLessThanOrEqual(labelRect.left);
    expect(
      Math.abs((iconRect.top + iconRect.bottom) / 2 - (labelRect.top + labelRect.bottom) / 2),
      `${id} icon optically centered with label`,
    ).toBeLessThanOrEqual(1.5);
  }
});

test("trims bare text-only controls so plain text centers identically to span-wrapped labels without clipping descenders", async () => {
  const screen = await render(
    <div
      data-testid="plain-text-showcase"
      className="flex w-72 flex-col items-start gap-3 bg-background p-4 text-foreground"
      data-theme="light"
    >
      <div className="flex items-center gap-2">
        <Button data-testid="btn-plain">All 15</Button>
        <Button data-testid="btn-plain-expr">All {15}</Button>
        <Button data-testid="btn-span-ref">
          <span>All</span>
          <span>15</span>
        </Button>
      </div>
      <Button data-testid="btn-content-plain" size="content" variant="outline">
        Plain content gjpqy
      </Button>
      <Button data-testid="btn-inline-plain" size="inline" variant="link">
        Inline plain
      </Button>
      <ButtonLink data-testid="link-plain" href="#x">
        All 15
      </ButtonLink>
      <Toggle data-testid="toggle-plain">All 15</Toggle>
      <ToggleGroup defaultValue={["a"]}>
        <ToggleGroupItem data-testid="group-plain" value="a">
          All 15
        </ToggleGroupItem>
      </ToggleGroup>
      <Badge data-testid="badge-plain" variant="secondary">
        Today gjpqy
      </Badge>
      <Badge data-testid="badge-wrap-plain" variant="secondary" wrap className="w-32">
        Today wrapping badge gjpqy
      </Badge>
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger data-testid="tab-plain" value="a">
            Overview
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>,
  );

  for (const id of [
    "btn-plain",
    "btn-plain-expr",
    "btn-content-plain",
    "link-plain",
    "toggle-plain",
    "group-plain",
    "badge-plain",
    "badge-wrap-plain",
    "tab-plain",
  ]) {
    const el = screen.getByTestId(id).element();
    const label = el.querySelector<HTMLElement>("[data-slot=control-label]");
    expect(label, `${id} should wrap bare text in a control-label span`).not.toBeNull();
    const style = getComputedStyle(label!);
    expect(style.textBoxTrim, `${id} textBoxTrim`).toBe("trim-both");
    expect(style.textBoxEdge, `${id} textBoxEdge`).toBe("cap alphabetic");
  }

  // Plain-text buttons align vertically at the same optical center as span-wrapped sibling buttons.
  const refBtn = screen.getByTestId("btn-span-ref").element();
  const refBtnRect = refBtn.getBoundingClientRect();
  const refSpanRect = refBtn.querySelector<HTMLElement>("span")!.getBoundingClientRect();
  const refCenterOffset = (refSpanRect.top + refSpanRect.bottom) / 2 - (refBtnRect.top + refBtnRect.bottom) / 2;

  for (const id of ["btn-plain", "btn-plain-expr"]) {
    const btn = screen.getByTestId(id).element();
    const btnRect = btn.getBoundingClientRect();
    const labelRect = btn.querySelector<HTMLElement>("[data-slot=control-label]")!.getBoundingClientRect();
    const centerOffset = (labelRect.top + labelRect.bottom) / 2 - (btnRect.top + btnRect.bottom) / 2;
    expect(Math.abs(centerOffset), `${id} label optically centered in button`).toBeLessThanOrEqual(1);
    expect(Math.abs(centerOffset - refCenterOffset), `${id} matches span-wrapped button`).toBeLessThanOrEqual(0.5);
  }

  // Inline plain-text buttons stay untrimmed so they preserve surrounding text baseline.
  const inlinePlain = screen.getByTestId("btn-inline-plain").element();
  expect(inlinePlain.querySelector("[data-slot=control-label]")).toBeNull();
  expect(getComputedStyle(inlinePlain).textBoxTrim).toBe("none");

  // Bare-text Badge keeps descenders (g, j, p, q, y) unclipped below its trimmed alphabetic baseline.
  const showcase = screen.getByTestId("plain-text-showcase");
  const root = showcase.element() as HTMLElement;
  const shot = await showcase.screenshot({ base64: true });
  const b64 = typeof shot === "string" ? shot : shot.base64;
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = (err) => reject(err);
    img.src = `data:image/png;base64,${b64}`;
  });
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  const rootRect = root.getBoundingClientRect();
  const scaleX = img.width / rootRect.width;
  const scaleY = img.height / rootRect.height;
  const pixels = ctx.getImageData(0, 0, img.width, img.height).data;
  const bgR = pixels[0]!;
  const bgG = pixels[1]!;
  const bgB = pixels[2]!;

  for (const id of ["badge-plain", "badge-wrap-plain"]) {
    const label = screen.getByTestId(id).element().querySelector<HTMLElement>("[data-slot=control-label]")!;
    const rect = label.getBoundingClientRect();
    const x0 = Math.max(0, Math.floor((rect.left - rootRect.left) * scaleX));
    const x1 = Math.min(img.width, Math.ceil((rect.right - rootRect.left) * scaleX));
    const y0 = Math.max(0, Math.round((rect.bottom - rootRect.top) * scaleY));
    const y1 = Math.min(img.height, Math.ceil((rect.bottom - rootRect.top + 4) * scaleY));
    let ink = 0;
    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        const idx = (y * img.width + x) * 4;
        const diff = Math.abs(pixels[idx]! - bgR) + Math.abs(pixels[idx + 1]! - bgG) + Math.abs(pixels[idx + 2]! - bgB);
        if (diff > 40) {
          ink++;
        }
      }
    }
    expect(ink, `${id} descender ink below baseline`).toBeGreaterThan(0);
  }
});
