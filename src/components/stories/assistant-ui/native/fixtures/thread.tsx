import { IconText } from "../../../../IconText";
import { useRef, useState, type PropsWithChildren, type ReactElement } from "react";
import type { TextMessagePartProps } from "@assistant-ui/react";
import { TooltipIconButton } from "../../../../assistant-ui/elements/TooltipIconButton.js";
import { Thread } from "../../../../assistant-ui/native/Thread.js";
import { Button } from "../../../../Button.js";
import type { ThreadMessageLike } from "@assistant-ui/react";
import type { ThreadGroupPart } from "../../../../assistant-ui/native/Thread.js";
import { disclosureTrigger } from "../../../../assistant-ui/elements/disclosureTrigger.js";
import { IconSlot } from "../../../../IconSlot.js";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ListIcon,
  PaperclipIcon,
  TextCursorInputIcon,
} from "lucide-react";

const image = `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="navy"/></svg>')}`;

export const fixture_voiceExchange: readonly ThreadMessageLike[] = [
  { role: "user", content: "Start the spoken review.", metadata: { modality: "voice" } },
  { role: "assistant", content: "I can inspect the service.", metadata: { modality: "voice" } },
  { role: "user", content: "Check its health.", metadata: { modality: "voice" } },
  { role: "assistant", content: "The service is healthy.", metadata: { modality: "voice" } },
  { role: "user", content: "Continue in text." },
  { role: "assistant", content: "Spoken summary complete.", metadata: { modality: "voice" } },
];

const longReply = Array.from({ length: 12 }, (_, line) => `Paragraph ${line + 1} of a long saved reply.`).join("\n\n");

export const fixture_longConversation: readonly ThreadMessageLike[] = Array.from(
  { length: 12 },
  (_, turn) => turn + 1,
).flatMap((turn): ThreadMessageLike[] => [
  { role: "user", content: `Question ${turn}` },
  { role: "assistant", content: `${longReply}\n\nEnd of reply ${turn}.` },
]);

export const fixture_inlineMedia: readonly ThreadMessageLike[] = [
  {
    role: "user",
    content: [
      { type: "text", text: "Review these inline files." },
      { type: "file", data: "User notes", mimeType: "text/plain", filename: "user-notes.txt" },
      { type: "file", data: image, sourceType: "url", mimeType: "image/svg+xml", filename: "user-file.svg" },
      { type: "image", image, filename: "user-image.svg" },
    ],
  },
  {
    role: "assistant",
    content: [
      { type: "text", text: "The inline files are ready." },
      { type: "file", data: "Assistant notes", mimeType: "text/plain", filename: "assistant-notes.txt" },
      { type: "file", data: image, sourceType: "url", mimeType: "image/svg+xml", filename: "assistant-file.svg" },
      { type: "image", image, filename: "assistant-image.svg" },
    ],
  },
];

interface IThreadGroupFixtureProps {
  group: ThreadGroupPart;
}

function ThreadComposerActionFixture(): ReactElement {
  const [hasContext, setHasContext] = useState(false);
  const label = hasContext ? "Context added" : "Add context";
  const Icon = hasContext ? CheckIcon : PaperclipIcon;
  return (
    <TooltipIconButton
      tooltip={label}
      type="button"
      variant="outline"
      className="w-auto gap-[3px] px-[3px] text-xs @min-[360px]:gap-control-gap @min-[360px]:px-control-x @min-[360px]:text-sm"
      onClick={() => setHasContext(true)}
    >
      <Icon aria-hidden="true" data-icon="inline-start" />
      <span className="@min-[360px]:hidden">Context</span>
      <span className="hidden @min-[360px]:block">{label}</span>
    </TooltipIconButton>
  );
}

function ThreadUserTextFixture({ text }: TextMessagePartProps): ReactElement {
  const [open, setOpen] = useState(false);
  return (
    <details onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="flex cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <IconText
          line="text"
          gap="xs"
          startEnhancer={
            <ChevronDownIcon aria-hidden="true" className={open ? "size-3" : "size-3 -rotate-90 rtl:rotate-90"} />
          }
        >
          {open ? "Collapse user text" : "Expand user text"}
        </IconText>
      </summary>
      <p className="mt-2">{text}</p>
    </details>
  );
}

export function ThreadConsumerControlsFixture(): ReactElement {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="flex flex-wrap gap-3 pb-3">
        <Button variant="outline" onClick={() => inputRef.current?.focus()}>
          <TextCursorInputIcon aria-hidden="true" data-icon="inline-start" />
          Focus composer
        </Button>
        <Button variant="outline" onClick={() => viewportRef.current?.focus()}>
          <ListIcon aria-hidden="true" data-icon="inline-start" />
          Focus transcript
        </Button>
      </div>
      <div className="flex h-96 min-w-0 flex-col">
        <Thread
          autoFocus={false}
          emptyComposerPosition="bottom"
          composerInputRef={inputRef}
          viewportProps={{
            ref: viewportRef,
            tabIndex: 0,
            role: "region",
            "aria-label": "Conversation",
            autoScroll: false,
          }}
          components={{ ComposerActions: ThreadComposerActionFixture, UserText: ThreadUserTextFixture }}
        />
      </div>
    </>
  );
}

export const fixture_groupedMessage: readonly ThreadMessageLike[] = [
  {
    role: "assistant",
    content: [
      { type: "reasoning", text: "Review native service metadata." },
      {
        type: "tool-call",
        toolCallId: "service-scan",
        toolName: "inspect_service",
        args: { service: "docs" },
        argsText: '{"service":"docs"}',
        result: { healthy: true },
      },
    ],
  },
];

export const fixture_toolsBetweenText: readonly ThreadMessageLike[] = [
  {
    role: "assistant",
    content: [
      { type: "text", text: "Checking the service first." },
      {
        type: "tool-call",
        toolCallId: "service-scan",
        toolName: "inspect_service",
        args: { service: "docs" },
        argsText: '{"service":"docs"}',
        result: { healthy: true },
      },
      { type: "text", text: "The service is healthy." },
    ],
  },
];

function ThreadReviewGroup({ children, label }: PropsWithChildren<{ label: string }>): ReactElement {
  return (
    <details className="group/review py-1">
      <summary className={`${disclosureTrigger} w-fit list-none items-start [&::-webkit-details-marker]:hidden`}>
        <IconSlot>
          <ChevronRightIcon
            aria-hidden
            className="size-4 group-open/review:rotate-90 rtl:rotate-180 rtl:group-open/review:rotate-90"
          />
        </IconSlot>
        {label}
      </summary>
      <div className="pt-1 ps-7">{children}</div>
    </details>
  );
}

export function ThreadReasoningFixture({ children, group }: PropsWithChildren<IThreadGroupFixtureProps>): ReactElement {
  return <ThreadReviewGroup label={`Review reasoning (${group.indices.length})`}>{children}</ThreadReviewGroup>;
}

export function ThreadToolsFixture({ children, group }: PropsWithChildren<IThreadGroupFixtureProps>): ReactElement {
  return <ThreadReviewGroup label={`Review tools (${group.indices.length})`}>{children}</ThreadReviewGroup>;
}
