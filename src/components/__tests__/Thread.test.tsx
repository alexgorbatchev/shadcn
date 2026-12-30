import type { ReactElement } from "react";
import { SimpleImageAttachmentAdapter, type ChatModelAdapter } from "@assistant-ui/react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { commands, page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { THEME_PRESETS } from "../../theme/constants";
import { MarkdownText } from "../assistant-ui/elements/MarkdownText";
import { Thread } from "../assistant-ui/native/Thread";
import { DensityProvider } from "../DensityProvider";
import { NativeRuntimeFixture } from "../stories/assistant-ui/native/helpers";
import {
  fixture_groupedMessage,
  ThreadReasoningFixture,
  ThreadToolsFixture,
} from "../stories/assistant-ui/native/fixtures/thread";
import { NativeTaskFixture } from "../stories/assistant-ui/native/fixtures/nz/NativeTaskFixture";
import { Text } from "../Text";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

function threadViewport(root: ParentNode): HTMLElement {
  const viewport = root.querySelector<HTMLElement>('[data-slot="aui_thread-viewport"]');
  if (!viewport) throw new Error("Missing thread viewport");
  return viewport;
}

async function settleScroll(viewport: HTMLElement): Promise<void> {
  let previous = Number.NaN;
  let stableFrames = 0;
  while (stableFrames < 4) {
    await new Promise(requestAnimationFrame);
    const position = viewport.scrollTop;
    stableFrames = position === previous ? stableFrames + 1 : 0;
    previous = position;
  }
}

function actionIsExposed(action: Element, viewport: HTMLElement): boolean {
  const rect = action.getBoundingClientRect();
  const visible = viewport.getBoundingClientRect();
  if (rect.top < visible.top + 2 || rect.bottom > visible.bottom - 2) return false;
  const middle = (rect.left + rect.right) / 2;
  return [rect.top + 1, (rect.top + rect.bottom) / 2, rect.bottom - 1].every((y) =>
    action.contains(document.elementFromPoint(middle, y)),
  );
}

function ShortThread({ density = "touch" }: { density?: "compact" | "touch" }): ReactElement {
  return (
    <ThemeProvider forcedTheme="dark">
      <DensityProvider density={density}>
        <NativeRuntimeFixture
          initialMessages={[
            { role: "user", content: "A small chat panel." },
            { role: "assistant", content: "Ready to help." },
          ]}
        >
          <div style={{ height: 140, width: 300, maxWidth: "100%", flexShrink: 0 }}>
            <Thread />
          </div>
        </NativeRuntimeFixture>
      </DensityProvider>
    </ThemeProvider>
  );
}

test.each(["compact", "touch"] as const)(
  "the latest reply and composer share the short %s viewport",
  async (density) => {
    await page.viewport(272, 500);
    const screen = await render(<ShortThread density={density} />);
    const input = screen.getByRole("textbox", { name: "Message input" });
    await expect.element(input).toHaveFocus();
    const viewport = threadViewport(input.element().ownerDocument);
    const reply = screen.getByText("Ready to help.").element();
    const more = screen.getByRole("button", { name: "More" }).element();
    viewport.scrollTo({ top: viewport.scrollHeight, behavior: "instant" });
    await settleScroll(viewport);
    expect(viewport.scrollWidth).toBe(viewport.clientWidth);
    expect(actionIsExposed(input.element(), viewport), "composer input").toBe(true);
    expect(actionIsExposed(reply, viewport), "latest reply").toBe(true);
    expect(actionIsExposed(more, viewport), "reply actions").toBe(true);
  },
);

test("keyboard focus reveals the complete transcript actions in a 140px touch thread", async () => {
  await page.viewport(390, 700);
  const screen = await render(<ShortThread />);
  const input = screen.getByRole("textbox", { name: "Message input" });
  await expect.element(input).toHaveFocus();
  const viewport = threadViewport(input.element().ownerDocument);
  const field = input.element();
  const lineHeight = Number.parseFloat(getComputedStyle(field).lineHeight);
  // The hidden jump action leaves enough room for the prompt on one line.
  await expect.poll(() => field.scrollHeight).toBeLessThan(lineHeight * 2);
  for (const name of ["More", "Refresh", "Copy"]) {
    await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
    const action = screen.getByRole("button", { name, exact: true });
    await expect.element(action).toHaveFocus();
    await settleScroll(viewport);
    expect(actionIsExposed(action.element(), viewport), name).toBe(true);
  }
  for (const name of ["Refresh", "More"]) {
    await userEvent.keyboard("{Tab}");
    const action = screen.getByRole("button", { name, exact: true });
    await expect.element(action).toHaveFocus();
    await settleScroll(viewport);
    expect(actionIsExposed(action.element(), viewport), name).toBe(true);
  }
  await userEvent.keyboard("{Tab}");
  await expect.element(input).toHaveFocus();
  await settleScroll(viewport);
  expect(actionIsExposed(input.element(), viewport)).toBe(true);
});

test("tool and action buttons clear the docked composer in a phone thread", async () => {
  await page.viewport(390, 700);
  const screen = await render(
    <DensityProvider density="touch">
      <NativeRuntimeFixture initialMessages={fixture_groupedMessage}>
        <Thread components={{ ReasoningGroup: ThreadReasoningFixture, ToolGroup: ThreadToolsFixture }} />
      </NativeRuntimeFixture>
    </DensityProvider>,
  );
  await screen.getByText("Review reasoning (1)").click();
  await screen.getByText("Review tools (1)").click();
  const tool = screen.getByRole("button", { name: "Used tool: inspect_service" });
  await tool.click();
  const input = screen.getByRole("textbox", { name: "Message input" });
  (input.element() as HTMLElement).focus();
  const viewport = threadViewport(input.element().ownerDocument);
  const panel = viewport.ownerDocument.getElementById(tool.element().getAttribute("aria-controls") ?? "");
  if (!panel) throw new Error("Missing expanded tool panel");
  for (const name of ["More", "Refresh", "Used tool: inspect_service"]) {
    await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
    const action = screen.getByRole("button", { name, exact: true });
    await expect.element(action).toHaveFocus();
    await Promise.allSettled(panel.getAnimations({ subtree: true }).map((animation) => animation.finished));
    await expect.poll(() => actionIsExposed(action.element(), viewport), { message: name }).toBe(true);
    await settleScroll(viewport);
    expect(actionIsExposed(action.element(), viewport), name).toBe(true);
    if (name === "Refresh") {
      const tooltip = screen.getByText("Refresh", { exact: true });
      await expect.element(tooltip).toBeVisible();
      const hint = tooltip.element().getBoundingClientRect();
      const more = screen.getByRole("button", { name: "More" }).element().getBoundingClientRect();
      // A hint beside the whole group must not point at the neighbouring More button.
      expect(tooltip.element().querySelector("svg")).toBeNull();
      expect(hint.left).toBeGreaterThan(more.right);
      expect(hint.top).toBeGreaterThan(more.top);
      expect(hint.bottom).toBeLessThan(more.bottom);
    }
  }
});

test("the composer lines up with the task cards again after jumping to the latest reply", async () => {
  await page.viewport(390, 700);
  const screen = await render(
    <div style={{ width: 308 }}>
      <NativeTaskFixture group />
    </div>,
  );
  const input = screen.getByRole("textbox", { name: "Message input" });
  const viewport = threadViewport(input.element().ownerDocument);
  const composer = input.element().closest('[data-slot="aui_composer-shell"]')!;
  const task = screen
    .getByRole("button", { name: /Inspect service 4/ })
    .element()
    .closest('[data-slot="task-card"]')!;
  const copy = screen.getByRole("button", { name: "Copy", exact: true });
  const assertAligned = () => {
    expect(copy.element().getBoundingClientRect().left).toBeCloseTo(task.getBoundingClientRect().left, 0);
    expect(composer.getBoundingClientRect().left).toBeCloseTo(task.getBoundingClientRect().left, 0);
    expect(composer.getBoundingClientRect().right).toBeCloseTo(task.getBoundingClientRect().right, 0);
  };
  const distanceToEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop;
  await expect.poll(distanceToEnd).toBeLessThanOrEqual(1);
  await settleScroll(viewport);
  assertAligned();
  // A reader's upward gesture cancels pending automatic scrolling. Setting scrollTop alone does not.
  await commands.nativeWheel('[data-slot="aui_thread-viewport"]', -viewport.scrollHeight);
  await expect.poll(() => viewport.scrollTop).toBe(0);
  const jump = screen.getByRole("button", { name: "Scroll to bottom" });
  await expect.element(jump).toBeEnabled();
  const button = jump.element();
  const bounds = button.getBoundingClientRect();
  expect(bounds.left).toBeGreaterThan(composer.getBoundingClientRect().right);
  // Locator clicks scroll the sticky footer to its natural position before pressing the button.
  // Tap where it is visible and check that the activation itself starts at the top of the transcript.
  const frame = viewport.getBoundingClientRect();
  let scrollAtPress: number | undefined;
  button.addEventListener(
    "pointerdown",
    () => {
      scrollAtPress = viewport.scrollTop;
    },
    { once: true },
  );
  await commands.nativeTouch('[data-slot="aui_thread-viewport"]', [
    [
      {
        x: bounds.x + bounds.width / 2 - (frame.x + frame.width / 2),
        y: bounds.y + bounds.height / 2 - (frame.y + frame.height / 2),
      },
    ],
  ]);
  expect(scrollAtPress).toBe(0);
  await expect.poll(distanceToEnd).toBeLessThanOrEqual(1);
  await settleScroll(viewport);
  assertAligned();
});

test.each(["ltr", "rtl"] as const)("the sixth task is tappable beside the jump control in %s", async (direction) => {
  await page.viewport(390, 700);
  const screen = await render(
    <ThemeProvider forcedTheme="dark">
      <DensityProvider density="compact">
        <div dir={direction} style={{ width: 390 }}>
          <NativeTaskFixture group />
        </div>
      </DensityProvider>
    </ThemeProvider>,
  );
  await screen.getByRole("button", { name: "Show 2 more" }).click();
  const sixth = screen.getByRole("button", { name: /Inspect service 6/ });
  const input = screen.getByRole("textbox", { name: "Message input" });
  (input.element() as HTMLElement).focus();
  const viewport = threadViewport(input.element().ownerDocument);
  for (const name of ["More", "Refresh"]) {
    await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
    const action = screen.getByRole("button", { name, exact: true });
    await expect.element(action).toHaveFocus();
    await settleScroll(viewport);
    expect(actionIsExposed(action.element(), viewport), name).toBe(true);
  }
  await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
  await expect.element(sixth).toHaveFocus();
  await settleScroll(viewport);
  expect(actionIsExposed(sixth.element(), viewport)).toBe(true);
  const jump = screen
    .getByRole("button", { name: "Scroll to bottom", includeHidden: true })
    .element()
    .getBoundingClientRect();
  const task = sixth.element().getBoundingClientRect();
  const intersects =
    task.left < jump.right && task.right > jump.left && task.top < jump.bottom && task.bottom > jump.top;
  expect(intersects).toBe(false);
  sixth.element().setAttribute("data-touch-target", "");
  await commands.nativeTouch("[data-touch-target]", [[{ x: 0, y: 0 }]]);
  await expect.element(sixth).toHaveAttribute("aria-expanded", "true");
});

function luminance(channels: Uint8ClampedArray): number {
  const linear = (channel: number): number => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(channels[0]!) + 0.7152 * linear(channels[1]!) + 0.0722 * linear(channels[2]!);
}

function contrast(first: number, second: number): number {
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

/** Sample the painted top centre of the composer, including the surrounding surface. */
async function composerEdge(root: Element, shell: Element): Promise<{ border: number; ring: number }> {
  // Sample the settled border and its outer pixel in the same frame.
  for (const animation of shell.getAnimations()) animation.finish();
  const image = new Image();
  image.src = `data:image/png;base64,${await page.screenshot({ element: root, save: false })}`;
  await image.decode();
  const surface = root.getBoundingClientRect();
  const field = shell.getBoundingClientRect();
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Missing canvas context");
  context.drawImage(image, 0, 0);
  const x = Math.floor((field.left - surface.left + field.width / 2) * (image.width / surface.width));
  const sample = (offset: number): number =>
    luminance(
      context.getImageData(x, Math.floor((field.top - surface.top + offset) * (image.height / surface.height)), 1, 1)
        .data,
    );
  return { border: contrast(sample(0.1), sample(-3)), ring: contrast(sample(-0.9), sample(-3)) };
}

const modes = ["light", "dark"] as const;
const combinations = THEME_PRESETS.flatMap(({ value: preset }) => modes.map((mode) => ({ preset, mode })));

test.each(combinations)(
  "the composer paints its full keyboard focus edge in $mode $preset",
  async ({ mode, preset }) => {
    await page.viewport(480, 650);
    const screen = await render(
      <ThemeProvider forcedTheme={mode} preset={preset}>
        <NativeRuntimeFixture options={{ adapters: { attachments: new SimpleImageAttachmentAdapter() } }}>
          <Thread autoFocus={false} />
        </NativeRuntimeFixture>
      </ThemeProvider>,
    );
    const input = screen.getByRole("textbox", { name: "Message input" });
    await expect.element(input).toBeVisible();
    await document.fonts.ready;
    const root = screen.getByTestId("NativeRuntimeFixture").element();
    const shell = input.element().parentElement!;
    const resting = await composerEdge(root, shell);
    await userEvent.keyboard("{Tab}");
    await expect.element(input).toHaveFocus();
    const focused = await composerEdge(root, shell);
    await userEvent.keyboard("{Tab}");
    await expect.element(screen.getByRole("button", { name: "Add Attachment" })).toHaveFocus();
    const toolbar = await composerEdge(root, shell);
    console.info(
      `composer ${preset}/${mode} rest=${resting.border.toFixed(2)} focus=${focused.border.toFixed(2)}/${focused.ring.toFixed(2)} toolbar=${toolbar.border.toFixed(2)}`,
    );
    expect(resting.border).toBeGreaterThanOrEqual(3);
    expect(focused.border).toBeGreaterThanOrEqual(3);
    expect(focused.border).toBeGreaterThan(resting.border);
    expect(toolbar.border).toBeGreaterThanOrEqual(3);
    expect(toolbar.ring).toBeLessThan(1.1);
  },
);

function ResizableThread({ height }: { height: number }): ReactElement {
  return (
    <ThemeProvider forcedTheme="dark">
      <DensityProvider density="touch">
        <NativeRuntimeFixture
          fitContent
          initialMessages={Array.from({ length: 6 }, (_, index) => [
            { role: "user" as const, content: `Question ${index + 1}` },
            {
              role: "assistant" as const,
              content: `Answer ${index + 1}. ${"The lake loop is flat and shaded. ".repeat(6)}`,
            },
          ]).flat()}
        >
          <div style={{ height }}>
            <Thread autoFocus={false} />
          </div>
        </NativeRuntimeFixture>
      </DensityProvider>
    </ThemeProvider>
  );
}

// An on-screen keyboard takes this much from a phone's chat panel.
test("the latest reply stays above the composer when the panel shrinks and grows back", async () => {
  await page.viewport(412, 761);
  const screen = await render(<ResizableThread height={630} />);
  const viewport = threadViewport(document);
  const end = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop;
  await expect.poll(end).toBeLessThanOrEqual(1);
  await settleScroll(viewport);
  // Pressing the composer, which opens the keyboard, also ends the phase in which an opening thread follows its end.
  await screen.getByRole("textbox", { name: "Message input" }).click();
  await settleScroll(viewport);
  const reply = screen.getByText(/^Answer 6/).element();
  const composerTop = () =>
    screen.getByRole("textbox", { name: "Message input" }).element().getBoundingClientRect().top;

  await screen.rerender(<ResizableThread height={318} />);
  await expect.poll(() => viewport.clientHeight).toBe(318);
  await settleScroll(viewport);
  expect(end()).toBeLessThanOrEqual(1);
  expect(reply.getBoundingClientRect().bottom).toBeLessThanOrEqual(composerTop());

  await screen.rerender(<ResizableThread height={630} />);
  await expect.poll(() => viewport.clientHeight).toBe(630);
  await settleScroll(viewport);
  expect(end()).toBeLessThanOrEqual(1);
});

test("a reader above the end keeps their place when the panel shrinks", async () => {
  await page.viewport(412, 761);
  const screen = await render(<ResizableThread height={630} />);
  const viewport = threadViewport(document);
  await expect.poll(() => viewport.scrollTop).toBeGreaterThan(300);
  await settleScroll(viewport);
  await commands.nativeWheel('[data-slot="aui_thread-viewport"]', -300);
  await settleScroll(viewport);
  const position = viewport.scrollTop;
  expect(viewport.scrollHeight - viewport.clientHeight - position).toBeGreaterThan(100);
  await screen.rerender(<ResizableThread height={318} />);
  await expect.poll(() => viewport.clientHeight).toBe(318);
  await settleScroll(viewport);
  expect(viewport.scrollTop).toBe(position);
});

test("a phone's message box puts its buttons beside the text and leaves the height to the conversation", async () => {
  await page.viewport(412, 761);
  const screen = await render(<ResizableThread height={630} />);
  const input = screen.getByRole("textbox", { name: "Message input" });
  await expect.element(input).toBeVisible();
  const box = document.querySelector('[data-slot="aui_composer-shell"]')!.getBoundingClientRect();
  const send = screen
    .getByRole("button", { name: /send message/i })
    .element()
    .getBoundingClientRect();
  const field = input.element().getBoundingClientRect();
  expect(send.left).toBeGreaterThanOrEqual(field.right);
  expect(Math.abs(send.bottom - field.bottom)).toBeLessThanOrEqual(1);
  expect(box.height).toBeLessThanOrEqual(52);
  // iOS zooms the page into a field whose text is smaller than this.
  expect(getComputedStyle(input.element()).fontSize).toBe("16px");
  // The reply, the message box and the panels of a phone share one 12px margin.
  const reply = screen.getByText(/^Answer 6/).element();
  expect(Math.round(reply.getBoundingClientRect().left)).toBe(12);
  expect(Math.round(box.left)).toBe(12);

  // A phone zoomed out in the browser reports a wider page and keeps the same margin.
  await page.viewport(523, 850);
  await expect.poll(() => Math.round(reply.getBoundingClientRect().left)).toBe(12);
  await page.viewport(412, 761);

  await input.fill("A longer question that cannot fit on a single line beside the two buttons of a phone");
  await expect.poll(() => input.element().getBoundingClientRect().height).toBeGreaterThan(38);
  const wrapped = input.element().getBoundingClientRect();
  const lowered = screen
    .getByRole("button", { name: /send message/i })
    .element()
    .getBoundingClientRect();
  expect(Math.abs(lowered.bottom - wrapped.bottom)).toBeLessThanOrEqual(1);
});

function ReplyTextFixture({ onFollow }: { onFollow: (href: string) => void }): ReactElement {
  return (
    <MarkdownText
      preprocess={(text) => text.replace("lake", "[lake](#stop-lake)")}
      onLinkClick={(href, event) => {
        if (!href.startsWith("#stop-")) return;
        event.preventDefault();
        onFollow(href);
      }}
    />
  );
}

test("an app can link names in a reply and follow those links itself", async () => {
  const followed: string[] = [];
  const AssistantText = (): ReactElement => <ReplyTextFixture onFollow={(href) => followed.push(href)} />;
  const screen = await render(
    <ThemeProvider forcedTheme="dark">
      <NativeRuntimeFixture
        initialMessages={[
          { role: "user", content: "Which lake?" },
          { role: "assistant", content: "Start at the lake, **then** walk." },
        ]}
      >
        <div style={{ height: 400, width: 400 }}>
          <Thread autoFocus={false} components={{ AssistantText }} />
        </div>
      </NativeRuntimeFixture>
    </ThemeProvider>,
  );
  const link = screen.getByRole("link", { name: "lake" });
  await expect.element(link).toBeVisible();
  const before = window.location.hash;
  await link.click();
  expect(followed).toEqual(["#stop-lake"]);
  expect(window.location.hash).toBe(before);
  expect(screen.getByText("then").element().tagName).toBe("STRONG");
  await expect.element(screen.getByText("Which lake?")).toBeVisible();
});

function createWorkingAdapter(finishTool: Promise<void>, finishReply: Promise<void>): ChatModelAdapter {
  const call = { type: "tool-call", toolCallId: "call-1", toolName: "search", args: {}, argsText: "{}" } as const;
  return {
    async *run() {
      yield { content: [call] };
      await finishTool;
      yield { content: [{ ...call, result: "Two places" }] };
      await finishReply;
      yield {
        content: [
          { ...call, result: "Two places" },
          { type: "text", text: "Start at the lake." },
        ],
      };
    },
  };
}

test("a working reply shows one sign of progress: the running tool, or a dot between tools", async () => {
  const tool = Promise.withResolvers<void>();
  const reply = Promise.withResolvers<void>();
  const screen = await render(
    <ThemeProvider forcedTheme="dark">
      <NativeRuntimeFixture adapter={createWorkingAdapter(tool.promise, reply.promise)}>
        <div style={{ height: 400, width: 400 }}>
          <Thread autoFocus={false} components={{ ToolFallback: ({ toolName }) => <span>{toolName} step</span> }} />
        </div>
      </NativeRuntimeFixture>
    </ThemeProvider>,
  );
  await screen.getByRole("textbox").fill("Which lake?");
  await userEvent.keyboard("{Enter}");
  await expect.element(screen.getByText("Which lake?")).toBeVisible();
  const toolSteps = (): Element | null => screen.container.querySelector('[data-slot="aui_chain-of-thought"]');
  const dot = (): Element | null => screen.container.querySelector('[data-slot="aui_assistant-message-indicator"]');
  await expect.poll(() => toolSteps()).not.toBeNull();
  expect(dot()).toBeNull();
  tool.resolve();
  await expect.poll(() => dot()).not.toBeNull();
  reply.resolve();
  await expect.element(screen.getByText("Start at the lake.")).toBeVisible();
  await expect.poll(() => dot()).toBeNull();
});

test("an app can set the text of a reply larger than the text around it", async () => {
  const AssistantText = (): ReactElement => <MarkdownText size="base" />;
  const UserText = ({ text }: { text: string }): ReactElement => <Text>{text}</Text>;
  const screen = await render(
    <ThemeProvider forcedTheme="dark">
      <NativeRuntimeFixture
        initialMessages={[
          { role: "user", content: "Which lake?" },
          { role: "assistant", content: "Start at the lake." },
        ]}
      >
        <div style={{ height: 400, width: 400 }}>
          <Thread autoFocus={false} components={{ AssistantText, UserText }} />
        </div>
      </NativeRuntimeFixture>
    </ThemeProvider>,
  );
  const sizeOf = (text: string): string => getComputedStyle(screen.getByText(text).element()).fontSize;
  await expect.element(screen.getByText("Start at the lake.")).toBeVisible();
  expect(sizeOf("Start at the lake.")).toBe(sizeOf("Which lake?"));
});
