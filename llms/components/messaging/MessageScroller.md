# MessageScroller

Story: @alexgorbatchev/shadcn/components/messaging/MessageScroller
Source: src/components/stories/messaging/MessageScroller.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/messaging/MessageScroller.stories.tsx)

## Public imports

```tsx
import { type Density, Button, Bubble, BubbleContent, Marker, MarkerContent } from "@alexgorbatchev/shadcn";
import { MessageScroller, MessageScrollerProvider, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton, useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility } from "@alexgorbatchev/shadcn/message-scroller";
```

## Supporting imports

```tsx
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ExternalLinkIcon,
  HistoryIcon,
  PlayIcon,
  PlusIcon,
  SearchIcon,
} from "lucide-react";
import type { ComponentProps, ReactElement } from "react";
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
}
```

## Default component

```tsx
MessageScroller
```

## Default render

```tsx
(args) => <Transcript density={args.density}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### AnimatedNewTurn

```tsx
{
    render: () => (<AnimatedTranscript onUpdate={(values) => animationUpdate({ ...values })} ref={(element) => {
            animationRef(element);
        }}/>)
}
```

### VirtualizedHistory

```tsx
{
    render: () => <VirtualizedTranscript />
}
```

### InterruptedResponse

```tsx
{
    render: () => <StreamingTranscript />
}
```

### End

```tsx
{}
```

### Start

```tsx
{
    render: () => <Transcript defaultScrollPosition="start"/>
}
```

### LastAnchor

```tsx
{
    render: () => (<Transcript defaultScrollPosition="last-anchor" rowCount={10} initialStreamCount={2} scrollPreviousItemPeek={20}/>)
}
```

### Fits

```tsx
{
    render: () => <Transcript rowCount={1}/>
}
```

### Empty

```tsx
{
    render: () => <Transcript rowCount={0}/>
}
```

### CommandsAndVisibility

```tsx
{
    render: () => <Transcript defaultScrollPosition="start" scrollPreviousItemPeek={16}/>
}
```

### PrependHistory

```tsx
{
    render: () => <Transcript defaultScrollPosition="start"/>
}
```

### StreamAtLiveEdge

```tsx
{
    render: () => <Transcript autoScroll/>
}
```

### ReaderStaysPut

```tsx
{
    render: () => <Transcript defaultScrollPosition="start"/>
}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### NewTurn

```tsx
{
    render: () => <Transcript defaultScrollPosition="start" scrollPreviousItemPeek={24}/>
}
```

### CustomControl

```tsx
{
    render: () => (<MessageScrollerProvider defaultScrollPosition="start">
      <div className="h-64 w-96">
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent>
              {[0, 1, 2, 3].map((row) => (<MessageScrollerItem key={row} messageId={`custom-${row}`}>
                  <p className="h-32">Custom reply {row}</p>
                </MessageScrollerItem>))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton behavior="instant" onClick={customButtonClick} ref={customButtonRef} render={<Button variant="outline" size="sm"/>}>
            Jump to latest
          </MessageScrollerButton>
        </MessageScroller>
      </div>
    </MessageScrollerProvider>)
}
```

### NativeRootRef

```tsx
{
    render: () => <Transcript rootRef={rootRef} defaultScrollPosition="start"/>
}
```

### QueuedPermalink

```tsx
{
    render: () => (<MessageScrollerProvider defaultScrollPosition="start">
      <SavedThread />
    </MessageScrollerProvider>)
}
```

### SystemMarkerAnchor

```tsx
{
    render: () => (<MessageScrollerProvider defaultScrollPosition="last-anchor" scrollPreviousItemPeek={24}>
      <div className="flex w-full max-w-96 min-w-0 flex-col gap-4">
        <div className="h-64">
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent className="gap-4 p-4">
                {[0, 1, 2].map((index) => (<MessageScrollerItem key={index} messageId={`earlier-${index}`}>
                    <Bubble variant="muted">
                      <BubbleContent>
                        <p className="h-20">Earlier reply {index}</p>
                      </BubbleContent>
                    </Bubble>
                  </MessageScrollerItem>))}
                <MessageScrollerItem messageId="handoff" scrollAnchor role="article" aria-label="Team handoff">
                  <Marker variant="separator">
                    <MarkerContent>Alex joined the review</MarkerContent>
                  </Marker>
                </MessageScrollerItem>
                <MessageScrollerItem messageId="handoff-reply">
                  <Bubble variant="muted">
                    <BubbleContent>
                      <div className="flex min-h-80 flex-col justify-between gap-4">
                        <p>The review continues with Alex.</p>
                        <p>Sam confirmed the draft and flagged two open questions for the team.</p>
                        <p>Alex will share the next draft after the team reviews the accessibility notes.</p>
                        <p>Next review is Thursday. Add any remaining feedback here.</p>
                      </div>
                    </BubbleContent>
                  </Bubble>
                </MessageScrollerItem>
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton behavior="instant"/>
          </MessageScroller>
        </div>
        <Controls isSystemMarker/>
      </div>
    </MessageScrollerProvider>)
}
```
