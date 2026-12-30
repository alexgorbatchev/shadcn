import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, within } from "storybook/test";

import { fn, spyOn } from "storybook/test";
import { XIcon } from "lucide-react";
import { Button } from "../../../../Button.js";
import { Stack } from "../../../../Stack.js";
import { Text } from "../../../../Text.js";
import { Thread } from "../../../../assistant-ui/native/Thread.js";
import { NativeRuntimeFixture } from "../helpers.js";
import {
  fixture_errorChatModelAdapter,
  fixture_pendingChatModelAdapter,
  fixture_toolCallMessages,
} from "../fixtures.js";
import {
  fixture_groupedMessage,
  fixture_toolsBetweenText,
  fixture_inlineMedia,
  fixture_longConversation,
  fixture_voiceExchange,
  ThreadReasoningFixture,
  ThreadToolsFixture,
  ThreadConsumerControlsFixture,
} from "../fixtures/thread.js";

const meta: Meta<typeof Thread> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/native/conversations/Thread",
  component: Thread,
  argTypes: {
    viewportProps: {
      table: {
        type: { summary: 'Omit<ComponentPropsWithRef<typeof ThreadPrimitive.Viewport>, "children" | "render">' },
      },
    },
  },
  tags: ["test"],
  render: (args) => (
    <NativeRuntimeFixture>
      <Thread {...args} />
    </NativeRuntimeFixture>
  ),
  args: { autoFocus: false },
};
export default meta;
type Story = StoryObj<typeof Thread>;

export const ConsumerControls: Story = {
  render: () => (
    <NativeRuntimeFixture fitContent>
      <ThreadConsumerControlsFixture />
    </NativeRuntimeFixture>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const composer = canvas.getByRole("button", { name: "Focus composer" });
    const transcript = canvas.getByRole("button", { name: "Focus transcript" });
    const first = composer.getBoundingClientRect();
    const second = transcript.getBoundingClientRect();
    await expect(
      Math.max(second.left - first.right, first.left - second.right, second.top - first.bottom),
    ).toBeGreaterThanOrEqual(4);
    await userEvent.click(composer);
    await expect(canvas.getByRole("textbox", { name: "Message input" })).toHaveFocus();
    await userEvent.click(transcript);
    await expect(canvas.getByRole("region", { name: "Conversation" })).toHaveFocus();
    await userEvent.click(canvas.getByRole("button", { name: "Add context" }));
    await expect(canvas.getByRole("button", { name: "Context added" })).toBeVisible();
    await userEvent.type(canvas.getByRole("textbox", { name: "Message input" }), "Inspect this context");
    await userEvent.click(canvas.getByRole("button", { name: "Send Message" }));
    await userEvent.click(await canvas.findByText("Expand user text"));
    // Messages fade in, so each one is in the document before it is visible.
    await waitFor(() => expect(canvas.getByText("Inspect this context")).toBeVisible());
    await waitFor(() => expect(canvas.getByText("Collapse user text")).toBeVisible());
    await waitFor(() => expect(canvas.getByText("Ready to help.")).toBeVisible());
    const shell = canvas.getByRole("textbox", { name: "Message input" }).closest('[data-slot="aui_composer-shell"]')!;
    const fixture = canvas.getByTestId("NativeRuntimeFixture");
    const expectReplyClear = async () => {
      await waitFor(() => {
        for (const name of ["Copy", "Refresh", "More"]) {
          const action = canvas.getByRole("button", { name });
          expect(action.getBoundingClientRect().bottom + 3).toBeLessThanOrEqual(shell.getBoundingClientRect().top);
        }
      });
    };
    try {
      for (const width of [240, 272, 342]) {
        fixture.style.maxWidth = `${width}px`;
        const context = canvas.getByRole("button", { name: "Context added" });
        expect(context.innerText.trim()).toContain("Context");
        for (const name of ["Add Attachment", "Context added", "Send Message"]) {
          const rect = canvas.getByRole("button", { name }).getBoundingClientRect();
          expect(rect.left).toBeGreaterThan(shell.getBoundingClientRect().left);
          expect(rect.right).toBeLessThan(shell.getBoundingClientRect().right);
          expect(rect.top).toBeCloseTo(context.getBoundingClientRect().top, 0);
        }
        await expectReplyClear();
      }
    } finally {
      fixture.style.removeProperty("max-width");
    }
    await expectReplyClear();
  },
};

export const BottomComposer: Story = {
  args: { emptyComposerPosition: "bottom" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const fixture = canvas.getByTestId("NativeRuntimeFixture");
    const input = await canvas.findByRole("textbox", { name: "Message input" });
    const send = canvas.getByRole("button", { name: "Send Message" });
    expect(fixture.getBoundingClientRect().bottom - send.getBoundingClientRect().bottom).toBeLessThan(60);
    await userEvent.type(input, "Keep the composer docked");
    expect(fixture.getBoundingClientRect().bottom - send.getBoundingClientRect().bottom).toBeLessThan(60);
  },
};

const clearSubject = fn();

/** What the next message is about sits right above the message box and is not part of the message. */
export const HeaderAboveComposer: Story = {
  args: {
    emptyComposerPosition: "bottom",
    composerHeader: (
      <Stack direction="horizontal" justify="between" align="center" gap="control">
        <Text size="sm">Talking about: Modern art museum</Text>
        <Button variant="ghost" size="icon-sm" aria-label="Clear subject" onClick={clearSubject}>
          <XIcon />
        </Button>
      </Stack>
    ),
  },
  play: async ({ canvasElement, userEvent }) => {
    clearSubject.mockClear();
    const canvas = within(canvasElement);
    const input = await canvas.findByRole("textbox", { name: "Message input" });
    const subject = canvas.getByText("Talking about: Modern art museum");
    const shell = input.closest('[data-slot="aui_composer-shell"]')!.getBoundingClientRect();
    await expect(subject.getBoundingClientRect().bottom).toBeLessThanOrEqual(shell.top);
    await expect(subject.getBoundingClientRect().left).toBeGreaterThanOrEqual(shell.left);
    await userEvent.type(input, "Is it open late?");
    // Its controls belong to the page: pressing one neither sends nor clears the message.
    await userEvent.click(canvas.getByRole("button", { name: "Clear subject" }));
    await expect(clearSubject).toHaveBeenCalledTimes(1);
    await expect(input).toHaveValue("Is it open late?");
    await userEvent.click(canvas.getByRole("button", { name: "Send Message" }));
    await waitFor(() => expect(canvas.getByText("Is it open late?")).toBeVisible());
    await expect(subject).toBeVisible();
  },
};

export const ComposerGrowsWithText: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const input = await within(canvasElement).findByRole("textbox", { name: "Message input" });
    const oneLine = input.clientHeight;
    await userEvent.click(input);
    await userEvent.paste("Inspect every service in the workspace and report the ones that fail. ".repeat(3));
    await waitFor(() => expect(input.clientHeight).toBeGreaterThan(oneLine));
    await expect(input.scrollHeight).toBeLessThanOrEqual(input.clientHeight + 1);
    // Past its height limit the field scrolls instead of pushing the conversation away.
    await userEvent.paste("Another line.\n".repeat(40));
    await waitFor(() => expect(input.scrollHeight).toBeGreaterThan(input.clientHeight));
    await expect(input.clientHeight).toBeLessThanOrEqual(192);
  },
};

export const SpokenExchange: Story = {
  render: (args) => (
    <NativeRuntimeFixture initialMessages={fixture_voiceExchange}>
      <Thread {...args} />
    </NativeRuntimeFixture>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText("Voice conversation")).toHaveLength(2);
    await expect(canvas.getAllByText("You said")).toHaveLength(2);
    await expect(canvas.getAllByText("Assistant said")).toHaveLength(3);
    const message = canvas.getByText("Spoken summary complete.");
    await userEvent.hover(message);
    const container = message.closest('[data-slot="aui_spoken-message-root"]');
    expect(container).not.toBeNull();
    const write = spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    try {
      await userEvent.click(within(container as HTMLElement).getByRole("button", { name: "Copy" }));
      await waitFor(() => expect(write).toHaveBeenCalledWith("Spoken summary complete."));
    } finally {
      write.mockRestore();
    }
  },
};

export const OpensAtLatestMessage: Story = {
  render: (args) => (
    <NativeRuntimeFixture initialMessages={fixture_longConversation}>
      <Thread {...args} />
    </NativeRuntimeFixture>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const viewport = canvasElement.querySelector<HTMLElement>('[data-slot="aui_thread-viewport"]');
    if (!viewport) throw new globalThis.Error("The thread has no viewport");
    const fromEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop;
    // Off-screen replies gain their real height only as they render, so wait past the last of those changes.
    await new Promise((resolve) => setTimeout(resolve, 1_000));
    await expect(viewport.scrollTop).toBeGreaterThan(viewport.clientHeight);
    await expect(fromEnd()).toBeLessThanOrEqual(1);
    await expect(canvas.getByText("End of reply 12.")).toBeVisible();

    // Reading back stays where the reader put it, even as earlier replies render.
    await userEvent.click(canvas.getByText("End of reply 12."));
    viewport.scrollTop = 0;
    await new Promise((resolve) => setTimeout(resolve, 500));
    await expect(viewport.scrollTop).toBe(0);
  },
};

export const InlineFilesAndImages: Story = {
  render: (args) => (
    <NativeRuntimeFixture initialMessages={fixture_inlineMedia}>
      <Thread {...args} />
    </NativeRuntimeFixture>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("user-notes.txt")).toBeInTheDocument();
    await expect(canvas.getByText("assistant-notes.txt")).toBeInTheDocument();
    const mediaTimeout = { timeout: 5_000 };
    // The previews become accessible as their images load, even when the files are inline.
    await waitFor(() => expect(canvas.getAllByRole("img")).toHaveLength(4), mediaTimeout);
    await userEvent.click(canvas.getByRole("img", { name: "user-file.svg" }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole(
      "dialog",
      { name: "user-file.svg" },
      mediaTimeout,
    );
    await waitFor(() => expect(dialog).toBeVisible(), mediaTimeout);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument(), mediaTimeout);
  },
};

export const CustomPartGroups: Story = {
  render: (args) => (
    <NativeRuntimeFixture fitContent initialMessages={fixture_groupedMessage}>
      <Thread {...args} components={{ ReasoningGroup: ThreadReasoningFixture, ToolGroup: ThreadToolsFixture }} />
    </NativeRuntimeFixture>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByText("Review reasoning (1)"));
    await waitFor(() => expect(canvas.getByText("Review native service metadata.")).toBeVisible());
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByText("Review tools (1)"));
    await userEvent.click(canvas.getByRole("button", { name: "Used tool: inspect_service" }));
    await waitFor(() => expect(canvas.getByText("Result:")).toBeVisible());
    await waitFor(() => {
      const more = canvas.getByRole("button", { name: "More" }).getBoundingClientRect();
      const composer = canvas.getByRole("textbox", { name: "Message input" }).getBoundingClientRect();
      expect(more.bottom).toBeLessThan(composer.top);
    });
  },
};

/** A custom tool group keeps its distance from the text around it. */
export const CustomToolGroupBetweenText: Story = {
  render: (args) => (
    <NativeRuntimeFixture fitContent initialMessages={fixture_toolsBetweenText}>
      <Thread {...args} components={{ ToolGroup: ThreadToolsFixture }} />
    </NativeRuntimeFixture>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const before = await canvas.findByText("Checking the service first.");
    const tools = canvas.getByRole("group");
    const after = canvas.getByText("The service is healthy.");
    // The message has no layout until the browser decides it is on screen.
    await waitFor(() => {
      expect(tools.getBoundingClientRect().top - before.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(8);
      expect(after.getBoundingClientRect().top - tools.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(8);
    });
  },
};

export const Empty: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("How can I help you today?")).toBeVisible());
    await expect(canvas.getByRole("textbox", { name: "Message input" })).toHaveValue("");
    await expect(canvas.getByRole("button", { name: "Send Message" })).toBeDisabled();
  },
};

export const ShortConversationViewport: Story = {
  render: (args) => (
    <NativeRuntimeFixture fitContent>
      <div data-testid="ShortConversationViewport" className="h-35 w-75 max-w-full shrink-0">
        <Thread {...args} />
      </div>
    </NativeRuntimeFixture>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const viewport = canvas.getByTestId("ShortConversationViewport");
    const input = await canvas.findByRole("textbox", { name: "Message input" });
    const send = canvas.getByRole("button", { name: "Send Message" });
    await waitFor(() => {
      expect(input.getBoundingClientRect().top).toBeGreaterThanOrEqual(viewport.getBoundingClientRect().top);
      expect(send.getBoundingClientRect().bottom).toBeLessThanOrEqual(viewport.getBoundingClientRect().bottom);
    });
    {
      const input = await within(canvasElement.ownerDocument.body).findByRole("textbox", { name: "Message input" });
      await userEvent.clear(input);
      await userEvent.type(input, "A small chat panel.");
    }
    await userEvent.click(send);
    await waitFor(() => expect(canvas.getByText("Ready to help.")).toBeVisible());
  },
};

export const SendAndRegenerate: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const input = await canvas.findByRole("textbox", { name: "Message input" });
    {
      const input = await within(canvasElement.ownerDocument.body).findByRole("textbox", { name: "Message input" });
      await userEvent.clear(input);
      await userEvent.type(input, "Explain the stack.");
    }
    await expect(input).toHaveValue("Explain the stack.");
    await expect(canvas.getByRole("button", { name: "Send Message" })).toBeEnabled();
    await userEvent.click(canvas.getByRole("button", { name: "Send Message" }));
    await waitFor(() => expect(canvas.getByText("Ready to help.")).toBeVisible());
    await expect(canvas.getByText("Explain the stack.")).toBeVisible();
    await expect(input).toHaveValue("");
    await userEvent.click(canvas.getByRole("button", { name: "Refresh" }));
    await waitFor(() => expect(canvas.getByRole("button", { name: "Previous" })).toBeEnabled());
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }));
    await waitFor(() => expect(canvas.getByText("Ready to help.")).toBeVisible());
    await expect(canvas.getByRole("button", { name: "Next" })).toBeEnabled();
  },
};

export const EditMessage: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("textbox", { name: "Message input" })).toBeVisible();
    {
      const input = await within(canvasElement.ownerDocument.body).findByRole("textbox", { name: "Message input" });
      await userEvent.clear(input);
      await userEvent.type(input, "Original request");
    }
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole("button", { name: "Send Message" }),
    );
    await waitFor(() => expect(canvas.getByText("Ready to help.")).toBeVisible());
    await userEvent.hover(
      await within(canvasElement.ownerDocument.body).findByText("Original request", { exact: true }),
    );
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("button", { name: "Edit" }));
    const editor = await canvas.findByRole("textbox", { name: "Edit message" });
    await waitFor(() => expect(editor).toHaveValue("Original request"));
    {
      const input = await within(canvasElement.ownerDocument.body).findByRole("textbox", { name: "Edit message" });
      await userEvent.clear(input);
      await userEvent.type(input, "Updated request");
    }
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("button", { name: "Update" }));
    await waitFor(() => expect(canvas.getByText("Updated request")).toBeVisible());
    await waitFor(() => expect(canvas.queryByText("Original request")).not.toBeInTheDocument());
    await expect(canvas.getByRole("textbox", { name: "Message input" })).toBeVisible();
  },
};

export const CancelGeneration: Story = {
  render: (args) => (
    <NativeRuntimeFixture adapter={fixture_pendingChatModelAdapter}>
      <Thread {...args} />
    </NativeRuntimeFixture>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("textbox", { name: "Message input" })).toBeVisible();
    {
      const input = await within(canvasElement.ownerDocument.body).findByRole("textbox", { name: "Message input" });
      await userEvent.clear(input);
      await userEvent.type(input, "Inspect the project.");
    }
    await userEvent.click(canvas.getByRole("button", { name: "Send Message" }));
    await waitFor(() => expect(canvas.getByText("Working on the request.")).toBeVisible());
    const stop = await canvas.findByRole("button", { name: "Stop Generating" });
    await userEvent.hover(stop);
    const tooltip = await within(canvasElement.ownerDocument.body).findByText("Stop Generating");
    await waitFor(() => expect(tooltip).toBeVisible());
    const { width, height } = stop.getBoundingClientRect();
    await expect(Math.abs(width - height)).toBeLessThanOrEqual(1);
    await userEvent.click(stop);
    await waitFor(() => expect(canvas.queryByRole("button", { name: "Stop Generating" })).not.toBeInTheDocument());
    await expect(canvas.getByRole("button", { name: "Send Message" })).toBeDisabled();
    await expect(canvas.getByText("Working on the request.")).toBeVisible();
  },
};

export const Error: Story = {
  render: (args) => (
    <NativeRuntimeFixture adapter={fixture_errorChatModelAdapter}>
      <Thread {...args} />
    </NativeRuntimeFixture>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("textbox", { name: "Message input" })).toBeVisible();
    {
      const input = await within(canvasElement.ownerDocument.body).findByRole("textbox", { name: "Message input" });
      await userEvent.clear(input);
      await userEvent.type(input, "Inspect the project.");
    }
    await userEvent.click(canvas.getByRole("button", { name: "Send Message" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("The harness could not complete this request.");
    await expect(canvas.getByRole("button", { name: "Refresh" })).toBeEnabled();
  },
};

export const ToolResult: Story = {
  render: (args) => (
    <NativeRuntimeFixture initialMessages={fixture_toolCallMessages}>
      <Thread {...args} />
    </NativeRuntimeFixture>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(await canvas.findByRole("button", { name: "1 tool call" }));
    const trigger = await canvas.findByRole("button", { name: "Used tool: inspect_service" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await waitFor(() => expect(canvas.getByText('{"service":"docs"}')).toBeVisible());
    await waitFor(() => expect(canvas.getByText("Result:")).toBeVisible());
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};
