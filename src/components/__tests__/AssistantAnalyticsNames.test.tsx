import "../../../.storybook/preview.css";
import type { ReactNode } from "react";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { ComposerPrimitive, MessagePrimitive, ThreadPrimitive } from "@assistant-ui/react";
import { afterEach, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { AnalyticsNamedButton } from "../analytics/AnalyticsNamedButton.js";
import { AnalyticsProvider, type UIAnalyticsEvent } from "../analytics/index.js";
import { ContextDisplayContent } from "../assistant-ui/elements/ContextDisplayContent.js";
import { ContextDisplayRoot } from "../assistant-ui/elements/ContextDisplayRoot.js";
import { ContextDisplayTrigger } from "../assistant-ui/elements/ContextDisplayTrigger.js";
import { ModelSelectorEffort } from "../assistant-ui/elements/ModelSelectorEffort.js";
import { ModelSelectorList } from "../assistant-ui/elements/ModelSelectorList.js";
import { ComposerQuotePreview } from "../assistant-ui/native/ComposerQuotePreview.js";
import { McpConfigDialog } from "../assistant-ui/native/McpConfigDialog.js";
import { MessageTiming } from "../assistant-ui/native/MessageTiming.js";
import { SelectionToolbar } from "../assistant-ui/native/SelectionToolbar.js";
import { Thread } from "../assistant-ui/native/Thread.js";
import { AudioPlayer } from "../AudioPlayer.js";
import audio from "../stories/assistant-ui/elements/fixtures/sample.wav?url";
import { ModelSelectorFixture } from "../stories/assistant-ui/elements/fixtures/modelSelector.js";
import { fixture_mcpConfig } from "../stories/assistant-ui/native/fixtures/mcp.js";
import { MessageMetadataFixture } from "../stories/assistant-ui/native/fixtures/metadata.js";
import { fixture_suggestionAdapter } from "../stories/assistant-ui/native/fixtures/suggestions.js";
import { NativeRuntimeFixture } from "../stories/assistant-ui/native/helpers.js";

const track = vi.fn<(event: UIAnalyticsEvent) => void>();

afterEach(() => {
  cleanup();
  track.mockReset();
  vi.restoreAllMocks();
});

function show(children: ReactNode): void {
  render(<AnalyticsProvider transport={{ track }}>{children}</AnalyticsProvider>);
}

function reported(name: UIAnalyticsEvent["name"]): string[] {
  return track.mock.calls.filter(([event]) => event.name === name).map(([event]) => event.component);
}

/** Presses a control and returns the component name of every activation that press reported. */
async function press(name: string, role: "button" | "combobox" = "button"): Promise<string[]> {
  const button = await screen.findByRole(role, { name });
  track.mockClear();
  await userEvent.click(button);
  await waitFor(() => expect(reported("ui.activate")).not.toHaveLength(0));
  return reported("ui.activate");
}

function SelectableMessage(): ReactNode {
  return (
    <MessagePrimitive.Root>
      <MessagePrimitive.Parts />
    </MessagePrimitive.Root>
  );
}

test("model selection and effort report their own names once per press", async () => {
  show(
    <ModelSelectorFixture defaultValue="reasoning">
      <ModelSelectorList />
      <ModelSelectorEffort />
    </ModelSelectorFixture>,
  );
  expect.soft(await press("Choose model", "combobox")).toEqual(["ModelSelectorTrigger"]);
  expect.soft(await press("High")).toEqual(["ModelSelectorEffort"]);
  expect(reported("ui.change-request")).toEqual([]);
});

test("the context display reports its trigger once per press", async () => {
  show(
    <ContextDisplayRoot modelContextWindow={10000} usage={{ totalTokens: 7500 }}>
      <ContextDisplayTrigger>Usage</ContextDisplayTrigger>
      <ContextDisplayContent />
    </ContextDisplayRoot>,
  );
  expect.soft(await press("Usage")).toEqual(["ContextDisplayTrigger"]);
});

test("message timing reports its own name once per press", async () => {
  show(
    <MessageMetadataFixture
      messages={[
        {
          role: "assistant",
          content: "Complete",
          metadata: { timing: { streamStartTime: 0, totalStreamTime: 50, totalChunks: 1, toolCallCount: 0 } },
        },
      ]}
    >
      <MessageTiming />
    </MessageMetadataFixture>,
  );
  expect.soft(await press("Message timing")).toEqual(["MessageTiming"]);
});

test("the selection toolbar and quote preview report their own names once per press", async () => {
  show(
    // The quote toolbar floats above the selection, so the message needs room over it.
    <div className="pt-24">
      <NativeRuntimeFixture initialMessages={[{ role: "assistant", content: "Select this answer to quote it." }]}>
        <ThreadPrimitive.Root>
          <ThreadPrimitive.Messages
            components={{ UserMessage: SelectableMessage, AssistantMessage: SelectableMessage }}
          />
          <SelectionToolbar />
          <ComposerPrimitive.Root>
            <ComposerQuotePreview />
            <ComposerPrimitive.Input aria-label="Message" />
          </ComposerPrimitive.Root>
        </ThreadPrimitive.Root>
      </NativeRuntimeFixture>
    </div>,
  );
  window.getSelection()?.selectAllChildren(await screen.findByText("Select this answer to quote it."));
  expect.soft(await press("Quote")).toEqual(["SelectionToolbarQuote"]);
  expect.soft(await press("Dismiss quote")).toEqual(["ComposerQuotePreviewDismiss"]);
});

test("a follow-up suggestion reports its own name once per press", async () => {
  show(
    <NativeRuntimeFixture options={{ adapters: { suggestion: fixture_suggestionAdapter } }}>
      <Thread />
    </NativeRuntimeFixture>,
  );
  await userEvent.fill(await screen.findByRole("textbox", { name: "Message input" }), "Inspect service status");
  await userEvent.click(screen.getByRole("button", { name: "Send Message" }));
  expect.soft(await press("Recovery Next steps")).toEqual(["FollowupSuggestionsRow"]);
});

test("server controls report their own names once per press", async () => {
  show(
    <NativeRuntimeFixture config={fixture_mcpConfig}>
      <McpConfigDialog />
    </NativeRuntimeFixture>,
  );
  await userEvent.click(await screen.findByRole("button", { name: "MCP servers" }));
  expect.soft(await press("Add server")).toEqual(["CustomServersSection"]);
  await userEvent.fill(await screen.findByRole("textbox", { name: "Name" }), "Local inspection");
  await userEvent.fill(screen.getByRole("textbox", { name: "URL" }), "https://example.com/mcp");
  await userEvent.click(screen.getByRole("combobox", { name: "Auth" }));
  await userEvent.click(await screen.findByRole("option", { name: "None" }));
  await userEvent.click(screen.getByRole("button", { name: "Add server" }));
  // A server that never answers keeps the connection pending, which is when Disconnect shows.
  vi.spyOn(window, "fetch").mockReturnValue(new Promise(() => {}));
  expect.soft(await press("Connect")).toEqual(["ServerActions"]);
  expect.soft(await press("Disconnect")).toEqual(["ServerActions"]);
});

test("a named button keeps the analytics options and the opt-out of the control it belongs to", async () => {
  show(
    <>
      <AnalyticsNamedButton component="Picker" analytics={{ id: "open", properties: { plan: "pro" } }}>
        Tracked
      </AnalyticsNamedButton>
      <AnalyticsNamedButton component="Picker" analytics={false}>
        Private
      </AnalyticsNamedButton>
    </>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Private" }));
  await userEvent.click(screen.getByRole("button", { name: "Tracked" }));
  await waitFor(() => expect(track).toHaveBeenCalled());
  expect(track).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ component: "Picker", id: "open", properties: { plan: "pro" } }),
  );
});

test("seeking in the audio player reports the player", async () => {
  show(<AudioPlayer src={audio} title="Narration" />);
  const seek = await screen.findByRole("slider", { name: "Seek" });
  await waitFor(() => expect(seek).toBeEnabled());
  seek.focus();
  await userEvent.keyboard("{ArrowRight}");
  await waitFor(() => expect(reported("ui.commit")).toEqual(["AudioPlayer"]));
});
