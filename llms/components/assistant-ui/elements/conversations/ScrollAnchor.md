# ScrollAnchor

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/ScrollAnchor
Source: src/components/stories/assistant-ui/elements/conversations/ScrollAnchor.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/conversations/ScrollAnchor.stories.tsx)

## Public imports

```tsx
import { ScrollAnchor } from "@alexgorbatchev/shadcn/assistant-ui/scroll-anchor";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  isFollowing: boolean;
  messages: readonly IScrollAnchorMessage[];
  onFollowingChange: (isFollowing: boolean) => void;
  unreadCount: number;
}
```

## Default component

```tsx
ScrollAnchor
```

## Default render

```tsx
() => <ScrollAnchorFixture />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### ScrollingUpAsAMessageArrives

```tsx
{}
```

### LightTheme

```tsx
{
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    globals: { theme: "dark" }
}
```
