# CanvasSplit

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/CanvasSplit
Source: src/components/stories/assistant-ui/elements/conversations/CanvasSplit.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/conversations/CanvasSplit.stories.tsx)

## Public imports

```tsx
import { CanvasSplit, CanvasSplitBody, CanvasSplitDocument, CanvasSplitHeader, CanvasSplitLine, CanvasSplitMessage, CanvasSplitThread } from "@alexgorbatchev/shadcn/assistant-ui/canvas-split";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // - `card`: a framed demo-sized card.
  // - `fill`: fills its container as a page layout; the thread and document panes scroll independently and stack
  //   below a 48rem container width.
  layout?: "fill" | "card";
}
```

## Default component

```tsx
CanvasSplitHeader
```

## Default args

```tsx
{ title: "Service guide", version: 2, saved: true, onCopy: fn(), onClose: fn() }
```

## Default render

```tsx
(args) => (<CanvasSplit>
      <CanvasSplitThread>
        <CanvasSplitMessage speaker="user">Write a guide</CanvasSplitMessage>
        <CanvasSplitMessage speaker="assistant">Here is the draft.</CanvasSplitMessage>
      </CanvasSplitThread>
      <CanvasSplitDocument>
        <CanvasSplitHeader {...args}/>
        <CanvasSplitBody writing={!args.saved}>
          <CanvasSplitLine heading>Service operations</CanvasSplitLine>
          <CanvasSplitLine>Inspect logs before restarting.</CanvasSplitLine>
        </CanvasSplitBody>
      </CanvasSplitDocument>
    </CanvasSplit>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Actions

```tsx
{}
```

### Editing

```tsx
{
    args: { saved: false }
}
```

### ReadOnly

```tsx
{
    args: { onCopy: undefined, onClose: undefined }
}
```

### FillSideBySide

```tsx
{
    decorators: [
        (Story) => (<div className="relative left-1/2 h-[504px] w-[min(960px,calc(100vw-3rem))] -translate-x-1/2 min-[816px]:h-[400px]" data-scroll="none">
        <Story />
      </div>),
    ],
    render: fillRender
}
```

### FillStacked

```tsx
{
    decorators: [
        (Story) => (<div className="h-[520px] w-[360px] max-w-full" data-scroll="none">
        <Story />
      </div>),
    ],
    render: fillRender
}
```

### CardSize

```tsx
{
    decorators: [
        (Story) => (<div className="relative left-1/2 w-[min(960px,calc(100vw-3rem))] -translate-x-1/2">
        <Story />
      </div>),
    ]
}
```
