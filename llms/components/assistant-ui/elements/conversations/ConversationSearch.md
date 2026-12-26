# ConversationSearch

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/ConversationSearch
Source: src/components/stories/assistant-ui/elements/conversations/ConversationSearch.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/conversations/ConversationSearch.stories.tsx)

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
    const needle = query.trim().toLowerCase();
    const hits = needle
        ? args.hits.flatMap((hit) => {
            const text = hit.before + hit.match + hit.after;
            const index = text.toLowerCase().indexOf(needle);
            if (index === -1)
                return [];
            const end = index + needle.length;
            return [{ ...hit, before: text.slice(0, index), match: text.slice(index, end), after: text.slice(end) }];
        })
        : [];
    return (<ConversationSearch {...args} query={query} hits={hits} activeIndex={activeIndex} onQueryChange={args.onQueryChange &&
            ((value) => {
                args.onQueryChange?.(value);
                setQuery(value);
                setActiveIndex(0);
            })} onStep={args.onStep &&
            ((delta) => {
                args.onStep?.(delta);
                if (hits.length > 0)
                    setActiveIndex((index) => (index + delta + hits.length) % hits.length);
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
