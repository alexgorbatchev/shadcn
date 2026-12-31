import "../../../.storybook/preview.css";
import type { ReactElement } from "react";
import { CheckIcon, ChevronDownIcon, ChevronRightIcon, ChevronUpIcon } from "lucide-react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { Alert, AlertDescription, AlertTitle } from "../../components/Alert.js";
import { Badge } from "../../components/Badge.js";
import { Button } from "../../components/Button.js";
import { IconSlot } from "../../components/IconSlot.js";
import { IconText } from "../../components/IconText.js";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "../../components/Item.js";
import { Text } from "../../components/Text.js";
import { Tabs, TabsList, TabsTrigger } from "../../components/Tabs.js";
import { Command, CommandItem, CommandList } from "../../components/command/index.js";
import { assertIconAlignment, findMisalignedIcons } from "../index.js";

afterEach(cleanup);

const LABELS = {
  short: "Saved",
  descenders: "Copying page",
  wrapped: "Which hosts should the build keep when the queue is longer than the number of free workers?",
};
const COMPONENTS: Record<string, (label: string) => ReactElement> = {
  "icon text": (label) => (
    <IconText startEnhancer={<CheckIcon />} endEnhancer={<ChevronRightIcon />}>
      {label}
    </IconText>
  ),
  "icon text with full lines": (label) => (
    <IconText line="text" startEnhancer={<CheckIcon />}>
      {label}
    </IconText>
  ),
  "a row around an icon slot": (label) => (
    <div className="flex items-start gap-2">
      <IconSlot>
        <CheckIcon className="size-3.5" />
      </IconSlot>
      <p className="min-w-0 flex-1">{label}</p>
    </div>
  ),
  "a row around a large icon slot": (label) => (
    <div className="flex items-start gap-2">
      <IconSlot text="lg">
        <CheckIcon className="size-5" />
      </IconSlot>
      <p className="min-w-0 flex-1 text-lg">{label}</p>
    </div>
  ),
  alert: (label) => (
    <Alert>
      <CheckIcon />
      <AlertTitle>{label}</AlertTitle>
      <AlertDescription>{label}</AlertDescription>
    </Alert>
  ),
  "alert without a title": (label) => (
    <Alert>
      <CheckIcon />
      <AlertDescription>{label}</AlertDescription>
    </Alert>
  ),
  button: () => (
    <Button>
      <CheckIcon data-icon="inline-start" />
      Save page
    </Button>
  ),
  "button that wraps": (label) => (
    <Button size="content" variant="outline">
      <CheckIcon />
      <span>{label}</span>
    </Button>
  ),
  item: (label) => (
    <Item>
      <ItemMedia variant="icon">
        <CheckIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{label}</ItemTitle>
        <ItemDescription>{label}</ItemDescription>
      </ItemContent>
    </Item>
  ),
  badge: () => (
    <Badge>
      <CheckIcon data-icon="inline-start" />
      Copying
    </Badge>
  ),
  tab: () => (
    <Tabs defaultValue="page">
      <TabsList>
        <TabsTrigger value="page">
          <CheckIcon />
          Page
        </TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  "command item": (label) => (
    <Command>
      <CommandList>
        <CommandItem>
          <CheckIcon />
          <span>{label}</span>
        </CommandItem>
      </CommandList>
    </Command>
  ),
};

describe.each(Object.entries(COMPONENTS))("%s", (_name, renderComponent) => {
  test.each(["compact", "comfortable", "desktop", "touch"])("keeps its icon on the first line in %s", (density) => {
    for (const label of Object.values(LABELS)) {
      for (const width of [280, 640]) {
        const { container, unmount } = render(
          <div data-density={density} style={{ width }}>
            {renderComponent(label)}
          </div>,
        );
        expect(
          findMisalignedIcons(container).map(({ offset }) => `${offset.toFixed(1)}px at ${width}px: ${label}`),
        ).toEqual([]);
        // The same icon moved by hand must fail, or the check never measured it.
        const icon = container.querySelector("svg");
        expect(icon).not.toBeNull();
        if (icon) icon.style.transform = "translateY(4px)";
        expect(findMisalignedIcons(container).map((found) => found.icon)).toContain(icon);
        unmount();
      }
    }
  });
});

function Row({ label = LABELS.wrapped, className }: { label?: string; className: string }): ReactElement {
  return (
    <div className="w-56">
      <div className={className}>
        <CheckIcon className="size-4 shrink-0" />
        <p>{label}</p>
      </div>
    </div>
  );
}

test("an icon is as large as its text unless it sets a size, and keeps the line height on request", () => {
  const { container } = render(
    <>
      <IconText className="text-sm" startEnhancer={<CheckIcon />} endEnhancer={<ChevronRightIcon size={20} />}>
        {LABELS.short}
      </IconText>
      <Text size="sm">{LABELS.short}</Text>
      <Text size="sm" iconLine="text" startEnhancer={<CheckIcon size={12} />}>
        {LABELS.short}
      </Text>
    </>,
  );
  const [inherited, large, small] = [...container.querySelectorAll("svg")].map((icon) => icon.clientWidth);
  const [plain, withIcon] = [...container.querySelectorAll("p")].map((text) => text.getBoundingClientRect().height);
  expect(inherited).toBeLessThan(16);
  expect([large, small]).toEqual([20, 12]);
  expect(withIcon).toBeCloseTo(plain ?? 0, 1);
  expect(findMisalignedIcons(container)).toEqual([]);
});

test("a tilted picture is left out, a turned icon is not", () => {
  const row = (
    <div className="flex w-60 items-start gap-2 text-sm">
      <span className="flex h-10 rotate-90 items-center">
        <CheckIcon size={12} />
      </span>
      <span>{LABELS.short}</span>
    </div>
  );
  const { container } = render(
    <>
      <div>{row}</div>
      <div className="rotate-6">{row}</div>
      <div style={{ transform: "rotate(-9deg)" }}>{row}</div>
    </>,
  );
  const [upright, turned, transformed] = [...container.children].map((child) => findMisalignedIcons(child).length);
  expect([upright, turned, transformed]).toEqual([1, 0, 0]);
});

test("the label of a separate button is not the text of an icon, the label of a link is", () => {
  const { container } = render(
    <>
      <div className="flex items-start gap-2 text-sm">
        <CheckIcon size={12} />
        <button type="button" className="pt-1.5">
          {LABELS.short}
        </button>
      </div>
      <div className="flex items-start gap-2 text-sm">
        <CheckIcon size={12} />
        <a href="#top" className="pt-1.5">
          {LABELS.short}
        </a>
      </div>
    </>,
  );
  const [button, link] = [...container.children].map((child) => findMisalignedIcons(child).length);
  expect([button, link]).toEqual([0, 1]);
});

test("the arrow at the end of an item is centred on purpose, a button there is measured", () => {
  const { container } = render(
    <>
      <Item>
        <ItemContent>
          <ItemTitle>{LABELS.short}</ItemTitle>
          <ItemDescription>{LABELS.wrapped}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <ChevronRightIcon />
        </ItemActions>
      </Item>
      <ItemActions>
        <button type="button" className="flex w-24 items-center gap-2">
          <CheckIcon size={12} />
          <span>{LABELS.wrapped}</span>
        </button>
      </ItemActions>
    </>,
  );
  const [arrow, button] = [...container.children].map((child) => findMisalignedIcons(child).length);
  expect([arrow, button]).toEqual([0, 1]);
});

test("select scroll arrows belong to their own controls above the options", () => {
  const { container } = render(
    <div className="relative h-32 w-48 overflow-hidden">
      <div data-slot="select-scroll-up-button" className="absolute inset-x-0 top-5 flex h-6 justify-center">
        <ChevronUpIcon size={16} />
      </div>
      <div role="listbox" aria-label="Select values">
        {["One", "Two", "Three", "Four", "Five"].map((label) => (
          <div key={label} role="option" aria-selected={false} className="h-10">
            {label}
          </div>
        ))}
      </div>
      <div data-slot="select-scroll-down-button" className="absolute inset-x-0 bottom-0 flex h-6 justify-center">
        <ChevronDownIcon size={16} />
      </div>
    </div>,
  );
  expect(findMisalignedIcons(container)).toEqual([]);
});

test("a control around the text sets the size of its icons", () => {
  const { container } = render(
    <Button size="content">
      <IconText startEnhancer={<CheckIcon />}>{LABELS.short}</IconText>
    </Button>,
  );
  expect(container.querySelector("svg")!.getBoundingClientRect().width).toBe(16);
});

test("a slot is 16px wide, or as wide as its icon", () => {
  const { container } = render(
    <div className="flex items-start gap-2 text-sm">
      <IconSlot>
        <CheckIcon size={12} />
      </IconSlot>
      <IconSlot fit>
        <CheckIcon size={20} />
      </IconSlot>
      <Text size="sm" iconGap="xs" startEnhancer={<CheckIcon />}>
        {LABELS.short}
      </Text>
    </div>,
  );
  const [column, fitted] = [...container.querySelectorAll("[data-slot=icon-slot]")].map(
    (slot) => slot.getBoundingClientRect().width,
  );
  expect([column, fitted]).toEqual([16, 20]);
  expect(getComputedStyle(container.querySelector("p")!).columnGap).toBe("4px");
});

test("a badge in a wrapped button stands on the first line of the label", () => {
  const { container } = render(
    <Button size="content" variant="outline" className="w-56">
      <CheckIcon />
      <span>{LABELS.wrapped}</span>
      <Badge>New</Badge>
    </Button>,
  );
  const getMiddle = (selector: string): number => {
    const { top, height } = container.querySelector(selector)!.getBoundingClientRect();
    return top + height / 2;
  };
  expect(Math.abs(getMiddle("[data-slot=badge]") - getMiddle("svg"))).toBeLessThanOrEqual(0.5);
});

test("reports the direction and the text of an icon centred on a wrapped label", () => {
  const { container } = render(<Row className="flex items-center gap-2" />);
  const [found] = findMisalignedIcons(container);
  expect(found?.offset).toBeGreaterThan(10);
  expect(found?.text).toBe(LABELS.wrapped);
  expect(() => assertIconAlignment(container)).toThrow(/below the first line of "Which hosts/);
});

test("reports an icon laid beside an alert title by hand", () => {
  const { container } = render(
    <Alert className="w-56">
      <AlertTitle>
        <span className="relative block ps-6">
          <span className="absolute inset-y-0 start-0 flex items-center">
            <CheckIcon className="size-4" />
          </span>
          {LABELS.wrapped}
        </span>
      </AlertTitle>
    </Alert>,
  );
  expect(findMisalignedIcons(container)).toHaveLength(1);
});

test("reports an icon above the line, and accepts it within a wider tolerance or when it is left out", () => {
  const { container } = render(
    <div className="flex items-start gap-2">
      <CheckIcon className="relative -top-2 size-4" />
      <p>{LABELS.short}</p>
    </div>,
  );
  expect(() => assertIconAlignment(container)).toThrow(/above the first line/);
  expect(findMisalignedIcons(container, { tolerance: 20 })).toEqual([]);
  expect(() => assertIconAlignment(container, { ignore: ".lucide-check" })).not.toThrow();
});

test("leaves out icons that belong to no line of text", () => {
  const { container } = render(
    <div className="w-56">
      <IconText align="center" startEnhancer={<CheckIcon />}>
        {LABELS.wrapped}
      </IconText>
      <div className="flex items-center gap-2">
        <span className="grid size-9 shrink-0 place-items-center">
          <CheckIcon className="size-4" />
        </span>
        <p>{LABELS.wrapped}</p>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" aria-label="Close">
          <CheckIcon className="size-4" />
        </button>
        <p>{LABELS.wrapped}</p>
      </div>
      <div className="flex flex-col items-center">
        <CheckIcon className="size-4" />
        <p>{LABELS.short}</p>
      </div>
      <span className="relative inline-flex">
        <CheckIcon className="size-4" />
        <span className="absolute start-3 -top-3 text-xs">3</span>
      </span>
      <div className="flex items-center">
        <CheckIcon className="invisible size-4" />
        <p>{LABELS.wrapped}</p>
      </div>
    </div>,
  );
  expect(findMisalignedIcons(container)).toEqual([]);
});

test("leaves out an icon that only a screen reader gets", () => {
  const { container } = render(
    <div>
      <div className="sr-only">
        <CheckIcon />
        <input aria-label="Search" />
      </div>
      <p className="ps-12 text-lg">Fast</p>
    </div>,
  );
  expect(findMisalignedIcons(container)).toEqual([]);
});
