# ScrollGuard

ThemeProvider mounts ScrollGuard automatically in development. Mark any HTML element with data-scroll="none" to reject accidental scrolling on that element. Place intentional scrolling in a nested ScrollArea or native scroll viewport. Errors identify the offending element and axis. Production builds install no observers.

Story: @alexgorbatchev/shadcn/components/providers/ScrollGuard
Source: src/components/stories/providers/ScrollGuard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/providers/ScrollGuard.stories.tsx)

## Public imports

```tsx
import { ScrollGuard, ScrollArea } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Defaults to the current document, including its portals. Supply an iframe's document to observe it instead.
  ownerDocument?: Document;
}
```

## Default component

```tsx
ScrollGuard
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ScrollGuardExample

```tsx
{
    render: () => (<>
      <ScrollGuard />
      <section data-scroll="none" aria-label="Stationary panel" className="flex w-64 flex-col gap-3 border p-4">
        <h2>Stationary panel</h2>
        <ScrollArea className="h-32">
          <div className="flex flex-col gap-3">
            {Array.from({ length: 20 }, (_, index) => (<p key={index}>Scrollable item {index + 1}</p>))}
          </div>
        </ScrollArea>
      </section>
    </>)
}
```
