# ScrollGuard

ThemeProvider mounts ScrollGuard automatically in development. Mark any HTML element with data-scroll="none" to reject accidental scrolling on that element. Place intentional scrolling in a nested ScrollArea or native scroll viewport. Errors identify the offending element and axis. Production builds install no observers.

Story: @alexgorbatchev/shadcn/components/providers/ScrollGuard
Source: src/components/stories/providers/ScrollGuard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/providers/ScrollGuard.stories.tsx)

## Public imports

```tsx
import { ScrollGuard, ScrollArea } from "@alexgorbatchev/shadcn";
```

## Default component

```tsx
ScrollGuard
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.
