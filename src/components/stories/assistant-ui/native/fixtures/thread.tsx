import { useRef, useState, type PropsWithChildren, type ReactElement } from "react";
import type { TextMessagePartProps } from "@assistant-ui/react";
import { TooltipIconButton } from "../../../../assistant-ui/elements/TooltipIconButton.js";
import { Thread } from "../../../../assistant-ui/native/Thread.js";
import { Button } from "../../../../Button.js";
import type { ThreadMessageLike } from "@assistant-ui/react";
import type { ThreadGroupPart } from "../../../../assistant-ui/native/Thread.js";
import { CheckIcon, ChevronDownIcon, ListIcon, PaperclipIcon, TextCursorInputIcon } from "lucide-react";

const image = `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="navy"/></svg>')}`;

export const fixture_voiceExchange: readonly ThreadMessageLike[] = [
  { role: "user", content: "Start the spoken review.", metadata: { modality: "voice" } },
  { role: "assistant", content: "I can inspect the service.", metadata: { modality: "voice" } },
  { role: "user", content: "Check its health.", metadata: { modality: "voice" } },
  { role: "assistant", content: "The service is healthy.", metadata: { modality: "voice" } },
  { role: "user", content: "Continue in text." },
  { role: "assistant", content: "Spoken summary complete.", metadata: { modality: "voice" } },
];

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
      <span className="@min-[264px]:hidden">{hasContext ? "Added" : "Add"}</span>
      <span className="hidden @min-[264px]:block @min-[360px]:hidden">Context</span>
      <span className="hidden @min-[360px]:block">{label}</span>
    </TooltipIconButton>
  );
}

function ThreadUserTextFixture({ text }: TextMessagePartProps): ReactElement {
  const [open, setOpen] = useState(false);
  return (
    <details onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="flex cursor-pointer list-none items-start gap-1 [&::-webkit-details-marker]:hidden">
        <ChevronDownIcon
          aria-hidden="true"
          className={open ? "mt-1 size-3 shrink-0" : "mt-1 size-3 shrink-0 -rotate-90 rtl:rotate-90"}
        />
        <span>{open ? "Collapse user text" : "Expand user text"}</span>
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

export function ThreadReasoningFixture({ children, group }: PropsWithChildren<IThreadGroupFixtureProps>): ReactElement {
  return (
    <details>
      <summary>Review reasoning ({group.indices.length})</summary>
      {children}
    </details>
  );
}

export function ThreadToolsFixture({ children, group }: PropsWithChildren<IThreadGroupFixtureProps>): ReactElement {
  return (
    <details>
      <summary>Review tools ({group.indices.length})</summary>
      {children}
    </details>
  );
}
