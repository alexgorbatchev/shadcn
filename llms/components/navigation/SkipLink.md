# SkipLink

SkipLink is the first Tab stop: a link to the main content that stays hidden until it has keyboard focus, then shows as an outline button pinned to the top start corner. It jumps to `targetId`; an `onClick` that calls `preventDefault` lets the app move focus itself.

Story: @alexgorbatchev/shadcn/components/navigation/SkipLink
Source: src/components/stories/navigation/SkipLink.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/navigation/SkipLink.stories.tsx)

## Public imports

```tsx
import { SkipLink } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The id of the element to skip to. Pass `onClick` as well when the app moves focus itself.
  targetId: string;
  align?: "start" | "center" | "end" | null;
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  fullWidth?: boolean | null;
  hitArea?: "control" | "large" | null;
  truncate?: boolean | null;
}
```

## Default component

```tsx
SkipLink
```

## Default args

```tsx
{ targetId: "main-content", children: "Skip to content" }
```

## Default render

```tsx
(args) => (<>
      <SkipLink {...args}/>
      <nav aria-label="Site">
        <a href="#home">Home</a>
      </nav>
      <main id="main-content" tabIndex={-1}>
        <h1>Main content</h1>
      </main>
    </>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### HiddenUntilFocused

```tsx
{}
```

### AppManagedFocus

```tsx
{
    args: {
        onClick: fn((event) => {
            event.preventDefault();
            event.currentTarget.ownerDocument.getElementById("main-content")?.focus();
        }),
    }
}
```
