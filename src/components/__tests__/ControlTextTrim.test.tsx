import { render } from "vitest-browser-react";
import { expect, test } from "vitest";
import { ChevronRightIcon, GitBranchIcon, HomeIcon, InfoIcon, PlusIcon, StarIcon, TagIcon } from "lucide-react";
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
