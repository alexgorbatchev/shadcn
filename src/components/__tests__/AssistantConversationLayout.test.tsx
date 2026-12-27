import type { ReactElement, ReactNode } from "react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { ApprovalCard } from "../assistant-ui/elements/ApprovalCard";
import { ModelSelector } from "../assistant-ui/elements/ModelSelector";
import { OptionList } from "../assistant-ui/elements/OptionList";
import { PermissionGrant } from "../assistant-ui/elements/PermissionGrant";
import { ReasoningContent } from "../assistant-ui/elements/ReasoningContent";
import { ReasoningRoot } from "../assistant-ui/elements/ReasoningRoot";
import { ReasoningText } from "../assistant-ui/elements/ReasoningText";
import { ReasoningTrigger } from "../assistant-ui/elements/ReasoningTrigger";
import { Sources } from "../assistant-ui/elements/Sources";
import { TaskCard } from "../assistant-ui/elements/TaskCard";
import { AssistantSidebar } from "../assistant-ui/native/AssistantSidebar";
import { DensityProvider } from "../DensityProvider";
import { ThemeProvider } from "../ThemeProvider";
import { NativeRuntimeFixture } from "../stories/assistant-ui/native/helpers";
import { SidebarPage } from "../stories/assistant-ui/native/fixtures/sidebarPage";
import type { Density } from "../../density/types";
import "../../../.storybook/preview.css";

interface IFrameProps {
  children: ReactNode;
  density?: Density;
  width: number;
}

function Frame({ children, density = "comfortable", width }: IFrameProps): ReactElement {
  return (
    <ThemeProvider forcedTheme="dark">
      <DensityProvider density={density}>
        <div style={{ width }}>{children}</div>
      </DensityProvider>
    </ThemeProvider>
  );
}

function box(element: Element): DOMRect {
  return element.getBoundingClientRect();
}

/** How bright the middle of a horizontal strip is painted, from 0 to 255, at a distance from an edge of the element. */
async function brightness(element: Element, edge: "top" | "bottom", distance: number): Promise<number> {
  const image = new Image();
  image.src = `data:image/png;base64,${await page.screenshot({ element, save: false })}`;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("The browser has no 2D canvas");
  context.drawImage(image, 0, 0);
  const row = distance * (image.height / box(element).height);
  const y = Math.round(edge === "top" ? row : image.height - 1 - row);
  return context.getImageData(Math.round(image.width / 2), y, 1, 1).data[0] ?? 0;
}

const LINE = 24;

/** Reasoning whose lines are solid white, so what is painted at an edge shows how much of the line is faded there. */
function Reasoning({ lines }: { lines: number }): ReactElement {
  return (
    <Frame width={400}>
      <ReasoningRoot defaultOpen>
        <ReasoningTrigger />
        <ReasoningContent>
          <ReasoningText style={{ padding: 0 }}>
            <div role="img" aria-label="Lines" style={{ height: lines * LINE, background: "white" }} />
          </ReasoningText>
        </ReasoningContent>
      </ReasoningRoot>
    </Frame>
  );
}

test("reasoning text fades only the edges that hide more of it", async () => {
  await page.viewport(800, 600);
  await render(<Reasoning lines={40} />);
  const text = page.getByTestId("ReasoningText").element();
  await expect.poll(() => text.scrollHeight - text.clientHeight).toBeGreaterThan(200);

  expect(await brightness(text, "top", 1)).toBeGreaterThan(250);
  expect(await brightness(text, "top", LINE / 2)).toBeGreaterThan(250);
  expect(await brightness(text, "bottom", 1)).toBeLessThan(100);

  text.scrollTo({ top: 200, behavior: "instant" });
  await expect.poll(() => brightness(text, "top", 1)).toBeLessThan(100);
  expect(await brightness(text, "bottom", 1)).toBeLessThan(100);

  text.scrollTo({ top: text.scrollHeight, behavior: "instant" });
  await expect.poll(() => brightness(text, "bottom", 1)).toBeGreaterThan(250);
  expect(await brightness(text, "top", 1)).toBeLessThan(100);
});

test("reasoning text that fits is not faded", async () => {
  await page.viewport(800, 600);
  await render(<Reasoning lines={3} />);
  const text = page.getByTestId("ReasoningText").element();
  await expect.poll(() => box(text).height).toBe(3 * LINE);
  expect(await brightness(text, "top", 1)).toBeGreaterThan(250);
  expect(await brightness(text, "bottom", 1)).toBeGreaterThan(250);
});

test("the agent's name moves below a task's name before the task's name is cut", async () => {
  await page.viewport(390, 844);
  const card = (meta: string): ReactElement => (
    <Frame width={330} density="touch">
      <TaskCard label="Review the workspace" meta={meta} state="working" />
    </Frame>
  );
  const view = await render(card("documentation-explorer"));
  const name = page.getByText("Review the workspace").element();
  const long = page.getByText("documentation-explorer").element();
  expect(name.scrollWidth).toBeLessThanOrEqual(name.clientWidth);
  expect(long.scrollWidth).toBeLessThanOrEqual(long.clientWidth);
  expect(box(long).top).toBeGreaterThanOrEqual(box(name).bottom - 1);

  await view.rerender(card("docs"));
  const short = page.getByText("docs", { exact: true });
  await expect.poll(() => box(short.element()).left).toBeGreaterThanOrEqual(box(name).right);
});

test("sources share one column until each card has room, with every title on one edge", async () => {
  await page.viewport(800, 600);
  const sources = [
    {
      title: "Release notes of the month",
      url: "https://example.com/a",
      snippet: "What changed",
      publishedAt: "2026-05-02",
    },
    { title: "Without a site", snippet: "A local document", author: "A documentation team with a long name" },
  ];
  const view = await render(
    <Frame width={300}>
      <Sources sources={sources} open onOpenChange={() => {}} hideTrigger layout="list" />
    </Frame>,
  );
  const titles = sources.map(({ title }) => page.getByText(title, { exact: true }).element());
  const snippets = sources.map(({ snippet }) => page.getByText(snippet, { exact: true }).element());
  const [start] = titles.map((title) => box(title).left);
  for (const element of [...titles, ...snippets]) expect(Math.abs(box(element).left - start!)).toBeLessThanOrEqual(1);

  const domain = page.getByText("example.com", { exact: true });
  expect(titles[0]!.scrollWidth).toBeLessThanOrEqual(titles[0]!.clientWidth);
  expect(box(domain.element()).right).toBeLessThanOrEqual(300);

  await view.rerender(
    <Frame width={300}>
      <Sources sources={sources} open onOpenChange={() => {}} hideTrigger />
    </Frame>,
  );
  const cards = Array.from(view.container.querySelectorAll('[data-slot="source-card"]'), box);
  expect(cards).toHaveLength(2);
  expect(cards[1]!.top).toBeGreaterThanOrEqual(cards[0]!.bottom);
});

test("a model selector keeps its height in a column that is too short for its content", async () => {
  await page.viewport(800, 600);
  await render(
    <Frame width={300}>
      <div style={{ display: "flex", flexDirection: "column", height: 60 }}>
        <ModelSelector models={[{ id: "fast", name: "Fast" }]} />
        <div style={{ flex: "none", height: 58 }} />
      </div>
      <ModelSelector models={[{ id: "deep", name: "Deep" }]} />
    </Frame>,
  );
  const [short, free] = page
    .getByRole("combobox")
    .elements()
    .map((trigger) => box(trigger).height);
  expect(short).toBe(free);
});

test("approval cards give their titles one size and one distance from the frame", async () => {
  await page.viewport(800, 900);
  await render(
    <Frame width={500}>
      <ApprovalCard
        state="request"
        title="Run the command"
        subtitle="The assistant asks"
        onDeny={() => {}}
        onAllowOnce={() => {}}
      />
      <PermissionGrant capability="Read the issues" requester="The assistant" reach={["Titles"]} scope="pending" />
    </Frame>,
  );
  const measure = (title: string, slot: string): number[] => {
    const element = page.getByText(title, { exact: true }).element();
    const card = element.closest(slot);
    if (!card) throw new Error(`Nothing matches ${slot}`);
    return [Number.parseFloat(getComputedStyle(element).fontSize), box(element).top - box(card).top];
  };
  expect(measure("Read the issues", '[data-slot="permission-grant"]')).toEqual(
    measure("Run the command", '[data-slot="approval-card"]'),
  );
});

test("a phone gives the page and the chat the full width in turn", async () => {
  await page.viewport(390, 844);
  await render(
    <Frame width={390} density="touch">
      <NativeRuntimeFixture>
        <AssistantSidebar>
          <SidebarPage />
        </AssistantSidebar>
      </NativeRuntimeFixture>
    </Frame>,
  );
  const usePage = page.getByRole("button", { name: "Use project page" });
  await userEvent.click(usePage);
  expect(page.getByRole("separator").elements()).toHaveLength(0);
  expect(box(page.getByRole("main", { name: "Project page" }).element()).width).toBe(390);

  await userEvent.click(page.getByRole("button", { name: "Open chat" }));
  const chat = page.getByRole("dialog", { name: "Chat" });
  await expect.element(chat.getByRole("textbox", { name: "Message input" })).toBeVisible();
  await expect.poll(() => box(chat.element()).left).toBe(0);
  expect(box(chat.element()).width).toBe(390);

  await userEvent.click(page.getByRole("button", { name: "Back to page" }));
  await expect.poll(() => chat.elements()).toHaveLength(0);
  await expect.element(usePage).toBeVisible();
  await expect.element(page.getByRole("status", { name: "Page interactions" })).toHaveTextContent("Page clicks 1");
});

test.each<Density>(["comfortable", "compact", "touch"])(
  "a failed choice's message starts where the option names start at %s density",
  async (density) => {
    await page.viewport(800, 600);
    await render(
      <Frame width={360} density={density}>
        <OptionList
          options={[
            { id: "wide", label: "Wide" },
            { id: "narrow", label: "Narrow" },
          ]}
          onConfirm={() => Promise.reject(new Error("Harness disconnected"))}
        />
      </Frame>,
    );
    await userEvent.click(page.getByRole("button", { name: "Wide" }));
    await expect.element(page.getByRole("alert")).toBeVisible();
    const textStart = (element: Element): number => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getBoundingClientRect().left;
    };
    const message = textStart(page.getByRole("alert").element());
    expect(Math.abs(message - textStart(page.getByText("Narrow", { exact: true }).element()))).toBeLessThanOrEqual(1);
  },
);
