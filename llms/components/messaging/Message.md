# Message

Story: @alexgorbatchev/shadcn/components/messaging/Message
Source: src/components/stories/messaging/Message.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/messaging/Message.stories.tsx)

## Public imports

```tsx
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader, MessageThread, MessageThreadReplies, MessageThreadSummary, Avatar, AvatarFallback, Bubble, BubbleContent, Button, Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle, AttachmentTrigger } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ComponentProps, ReactElement } from "react";
import { useState } from "react";
import { ChevronsUpDownIcon, ExternalLinkIcon, EyeIcon, FileTextIcon, Rows3Icon, ThumbsUpIcon } from "lucide-react";
```

## React example

```tsx
import {
  Message,
  MessageAvatar,
  Avatar,
  AvatarFallback,
  MessageContent,
  Bubble,
  BubbleContent,
} from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <div className="w-96">
      <Message role="article" aria-label="Review reply">
        <MessageAvatar role="img" aria-label="Sender avatar">
          <Avatar>
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble>
            <BubbleContent>The component review is ready.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  align?: "start" | "end";
  density?: Density;
}
```

## Default component

```tsx
Message
```

## Story controls

```tsx
{ align: { control: "select", options: ["start", "end"] } }
```

## Default args

```tsx
{ role: "article", "aria-label": "Review reply" }
```

## Default render

```tsx
(args) => (<div className="w-96">
      <Reply {...args}/>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### FileReply

```tsx
{
    render: function Render(args) {
        const [isOpen, setOpen] = useState(false);
        return (<div className="flex w-80 flex-col gap-4">
        <Message {...args}>
          <MessageAvatar>
            <Avatar>
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>Alex</MessageHeader>
            <Attachment state="done" size="sm">
              <AttachmentTrigger aria-label="Open review.pdf" onClick={() => setOpen(true)}/>
              <AttachmentMedia>
                <FileTextIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>review.pdf</AttachmentTitle>
                <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
              </AttachmentContent>
            </Attachment>
            <MessageFooter>Delivered</MessageFooter>
          </MessageContent>
        </Message>
        <output aria-label="Attachment result">{isOpen ? "Review opened" : "Review closed"}</output>
      </div>);
    }
}
```

### Start

```tsx
{}
```

### End

```tsx
{
    args: { align: "end" }
}
```

### RTL

```tsx
{
    args: { align: "end" },
    render: (args) => (<div dir="rtl" lang="ar" className="w-96">
      <Reply {...args}/>
    </div>)
}
```

### WithoutFooter

```tsx
{
    render: (args) => (<div className="w-96">
      <Message {...args}>
        <MessageAvatar role="img" aria-label="Sender avatar">
          <Avatar>
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble>
            <BubbleContent>The component review is ready.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </div>)
}
```

### TallFooter

```tsx
{
    render: (args) => (<div className="w-96">
      <Message {...args}>
        <MessageAvatar role="img" aria-label="Sender avatar">
          <Avatar>
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble>
            <BubbleContent>The component review is ready.</BubbleContent>
          </Bubble>
          <MessageFooter className="flex-col items-start gap-2">
            <p>Delivered to the review queue.</p>
            <Button size="lg">
              <ExternalLinkIcon data-icon="inline-start"/>
              Open review
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
    </div>)
}
```

### ChangingFooter

```tsx
{
    render: () => <DynamicFooter />
}
```

### Group

```tsx
{
    render: () => (<div className="w-96">
      <MessageGroup role="region" aria-label="Replies">
        <Message>
          <MessageAvatar />
          <MessageContent>
            <Bubble>
              <BubbleContent>First reply</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble>
              <BubbleContent>Second reply</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </MessageGroup>
    </div>)
}
```

### Actions

```tsx
{
    render: () => <ActionFooter />
}
```

### GrowingFooterContent

```tsx
{
    render: () => <GrowingFooter />
}
```

### CustomFooterSpacing

```tsx
{
    render: () => (<div className="w-96">
      <Message density="compact">
        <MessageAvatar role="img" aria-label="Sender avatar">
          <Avatar>
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent className="gap-8">
          <Bubble>
            <BubbleContent>The component review is ready.</BubbleContent>
          </Bubble>
          <MessageFooter density="comfortable">
            <Button size="lg">
              <EyeIcon data-icon="inline-start"/>
              Review details
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
    </div>)
}
```

### StandaloneFooter

```tsx
{
    render: () => (<MessageFooter role="group" aria-label="Reply actions">
      <Button onClick={standaloneClick}>
        <EyeIcon data-icon="inline-start"/>
        Review details
      </Button>
    </MessageFooter>)
}
```

### PaddedContent

```tsx
{
    render: () => (<div className="w-96">
      <Message density="compact">
        <MessageAvatar role="img" aria-label="Sender avatar">
          <Avatar>
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent className="gap-8 p-4">
          <Bubble>
            <BubbleContent>The component review is ready.</BubbleContent>
          </Bubble>
          <MessageFooter className="mt-4">
            <Button>
              <EyeIcon data-icon="inline-start"/>
              Review details
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
    </div>)
}
```

### CollapsedThread

```tsx
{
    render: function Render() {
        const [isOpen, setOpen] = useState(false);
        return (<div className="flex w-96 flex-col gap-2">
        <Message role="article" aria-label="Your comment">
          <MessageContent>
            <Bubble variant="tinted">
              <BubbleContent>Can the More tab hold Settings?</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <MessageThread open={isOpen} onOpenChange={setOpen}>
          <MessageThreadSummary>3 replies · last: your agent, 2m ago</MessageThreadSummary>
          <MessageThreadReplies>
            <Message role="article" aria-label="Agent reply">
              <MessageContent>
                <Bubble variant="muted">
                  <BubbleContent>Yes, Settings moves under More.</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
          </MessageThreadReplies>
        </MessageThread>
      </div>);
    }
}
```

### ExpandedThread

```tsx
{
    render: () => (<div className="w-96">
      <MessageThread defaultOpen density="compact">
        <MessageThreadSummary density="compact">1 reply · last: you, 10:38</MessageThreadSummary>
        <MessageThreadReplies density="compact">
          <p>Reply text</p>
        </MessageThreadReplies>
      </MessageThread>
    </div>)
}
```
