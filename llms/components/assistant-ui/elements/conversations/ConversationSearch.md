# ConversationSearch

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/ConversationSearch
Source: src/components/stories/assistant-ui/elements/conversations/ConversationSearch.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/conversations/ConversationSearch.stories.tsx)

## Public imports

```tsx
import { ConversationSearch } from "@alexgorbatchev/shadcn/assistant-ui/conversation-search";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  activeIndex: number;
  hits: readonly ISearchHit[];
  query: string;
  onQueryChange?: ((query: string) => void);
  onStep?: ((delta: number) => void);
}
```

## Default component

```tsx
ConversationSearch
```

## Default args

```tsx
{
    query: "keyboard",
    activeIndex: 0,
    hits: [
        { id: "first", before: "Review the ", match: "keyboard", after: " controls.", position: 25 },
        { id: "second", before: "Test the ", match: "keyboard", after: " focus.", position: 75 },
    ],
    onQueryChange: fn(),
    onStep: fn(),
}
```

## Default render

```tsx
function Interactive(args) {
    const [query, setQuery] = useState(args.query);
    const [activeIndex, setActiveIndex] = useState(args.activeIndex);
    return (<ConversationSearch {...args} query={query} activeIndex={activeIndex} onQueryChange={args.onQueryChange &&
            ((value) => {
                args.onQueryChange?.(value);
                setQuery(value);
            })} onStep={args.onStep &&
            ((delta) => {
                args.onStep?.(delta);
                setActiveIndex((index) => (index + delta + args.hits.length) % args.hits.length);
            })}/>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Matches

```tsx
{}
```

### Empty

```tsx
{
    args: { hits: [] }
}
```

### ReadOnly

```tsx
{
    args: { onQueryChange: undefined, onStep: undefined }
}
```
