import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactElement } from "react";
import { ArrowUpRightIcon, MessageCircleMoreIcon, RotateCcwIcon, SendIcon, SparklesIcon, XIcon } from "lucide-react";
import { ChatPanelComposer } from "../../../src/components/assistant-ui/elements/ChatPanel";
import { UserBubble } from "../../../src/components/assistant-ui/elements/UserBubble";
import { Badge } from "../../../src/components/Badge";
import { Bubble, BubbleContent } from "../../../src/components/Bubble";
import { Button } from "../../../src/components/Button";
import { IconText } from "../../../src/components/IconText";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "../../../src/components/Popover";
import { ScrollArea, ScrollAreaContent } from "../../../src/components/ScrollArea";
import { Spinner } from "../../../src/components/Spinner";
import { useMediaQuery } from "../../../src/hooks/useMediaQuery";
import { useScrollViewport } from "../../../src/hooks/useScrollViewport";
import type { IComponentLink } from "../types";

interface IReply {
  text: string;
  name: string;
  path: string;
}

function replyTo(message: string, components: IComponentLink[]): IReply {
  if (/\b(install|setup|start|getting started)\b/i.test(message)) {
    return {
      text: "Install the package and its core peers, then import the theme and the Tailwind source list. The guide includes a working button.",
      name: "Installation guide",
      path: "docs/#install",
    };
  }
  if (/\b(agents?|llms?|markdown|catalog)\b/i.test(message)) {
    return {
      text: "Start with the JSON catalog. Each entry links to a Markdown reference, props and runnable examples.",
      name: "For agents",
      path: "agents/",
    };
  }
  if (/\b(themes?|presets?|dark|light)\b/i.test(message)) {
    return {
      text: "Choose a preset above the examples. The sun and moon button changes the color scheme independently.",
      name: "ThemeProvider",
      path: "components/providers/theme-provider/",
    };
  }
  if (/\b(charts?|graphs?)\b/i.test(message)) {
    return {
      text: "API requests uses an area chart. Try switching between 7 and 30 days.",
      name: "Chart",
      path: "components/data-display/chart/",
    };
  }
  const words = ` ${message.toLowerCase().replaceAll(/[^a-z0-9]+/g, " ")} `;
  let match: IComponentLink | undefined;
  for (const component of components) {
    if (match && match.name.length >= component.name.length) continue;
    const label = component.name.replaceAll(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
    if (words.includes(` ${label} `) || words.includes(` ${component.name.toLowerCase()} `)) match = component;
  }
  if (match) return { text: `Here are the props and examples for ${match.name}.`, name: match.name, path: match.path };
  return {
    text: "I can point you to a component by name or help with installation, charts, themes and agent docs.",
    name: "Browse components",
    path: "components/",
  };
}

interface IExchange {
  question: string;
  reply: IReply;
}

function History({ exchanges, pending }: { exchanges: IExchange[]; pending: string }): ReactElement {
  const viewport = useScrollViewport();
  useLayoutEffect(() => {
    if (viewport) viewport.scrollTop = exchanges.length || pending ? viewport.scrollHeight : 0;
  }, [viewport, exchanges, pending]);

  return (
    <ScrollAreaContent role="log" aria-label="Conversation" className="flex flex-col gap-3 p-panel">
      <Bubble variant="tinted">
        <BubbleContent>Ask about a component. Replies are scripted locally.</BubbleContent>
      </Bubble>
      {exchanges.map(({ question, reply }, index) => (
        <Fragment key={index}>
          <UserBubble>{question}</UserBubble>
          <Bubble variant="tinted">
            <BubbleContent>
              {reply.text}
              <IconText
                render={<a href={reply.path} />}
                className="mt-2 w-fit font-medium underline underline-offset-4"
                endEnhancer={<ArrowUpRightIcon aria-hidden className="size-4" />}
                gap="xs"
                inline={false}
                line="text"
              >
                {reply.name}
              </IconText>
            </BubbleContent>
          </Bubble>
        </Fragment>
      ))}
      {pending && (
        <>
          <UserBubble>{pending}</UserBubble>
          <Spinner aria-label="Preparing reply" />
        </>
      )}
    </ScrollAreaContent>
  );
}

export function DemoChat({ components }: { components: IComponentLink[] }): ReactElement {
  const stackedNav = useMediaQuery("(max-width: 950px)");
  const [open, setOpen] = useState(false);
  const [exchanges, setExchanges] = useState<IExchange[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState("");
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(() => {
      setExchanges((current) => [...current, { question: pending, reply: replyTo(pending, components) }]);
      setPending("");
    }, 450);
    return () => window.clearTimeout(timer);
  }, [components, pending]);

  function send(message: string): void {
    if (pending || !message.trim()) return;
    setPending(message.trim());
    setDraft("");
    form.current?.querySelector("input")?.focus({ preventScroll: true });
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            className="chat-launcher"
            size="icon-lg"
            hitArea="large"
            aria-label={open ? "Close demo chat" : "Open demo chat"}
          />
        }
      >
        {open ? <XIcon aria-hidden className="size-6" /> : <MessageCircleMoreIcon aria-hidden className="size-6" />}
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        sideOffset={stackedNav ? 64 : 20}
        fit="content"
        className="demo-chat"
        initialFocus={(type) => (type === "touch" ? false : form.current?.querySelector("input"))}
      >
        <div className="flex items-center gap-2 border-b px-panel py-3">
          <SparklesIcon aria-hidden className="size-4 text-primary" />
          <PopoverTitle>AI assistant</PopoverTitle>
          <Badge variant="secondary">Demo</Badge>
          <Button
            size="icon-sm"
            variant="outline"
            className="ml-auto"
            aria-label="Clear chat"
            disabled={!exchanges.length && !pending && !draft}
            onClick={() => {
              setPending("");
              setDraft("");
              setExchanges([]);
            }}
          >
            <RotateCcwIcon aria-hidden />
          </Button>
          <Button size="icon-sm" variant="outline" aria-label="Close chat" onClick={() => setOpen(false)}>
            <XIcon aria-hidden />
          </Button>
        </div>
        <ScrollArea grow>
          <History exchanges={exchanges} pending={pending} />
          {!exchanges.length && !pending && (
            <div className="flex flex-col items-start gap-2 px-panel pb-panel">
              {["How do I install it?", "Show me charts", "How do themes work?"].map((prompt) => (
                <Button key={prompt} variant="outline" size="sm" onClick={() => send(prompt)}>
                  <SendIcon aria-hidden data-icon="inline-start" />
                  {prompt}
                </Button>
              ))}
            </div>
          )}
        </ScrollArea>
        <ChatPanelComposer
          ref={form}
          placeholder="Ask about a component…"
          value={draft}
          onValueChange={setDraft}
          onSend={pending ? undefined : () => send(draft)}
        />
      </PopoverContent>
    </Popover>
  );
}
