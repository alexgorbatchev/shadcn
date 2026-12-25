# TerminalAnsiFragment

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/TerminalAnsiFragment
Source: src/components/stories/assistant-ui/elements/code-diffs/TerminalAnsiFragment.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/code-diffs/TerminalAnsiFragment.stories.tsx)

## Public imports

```tsx
import { Card, CardContent } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import Color from "colorjs.io";
```

## Default component

```tsx
TerminalAnsiFragment
```

## Default args

```tsx
{ fragment }
```

## Default render

```tsx
(args) => (<Card>
      <CardContent>
        <TerminalAnsiFragment {...args}/>
      </CardContent>
    </Card>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ForegroundContrast

```tsx
{}
```

### Dim

```tsx
{
    args: { fragment: { ...fragment, isDim: true } }
}
```

### Light

```tsx
{
    globals: { theme: "light" }
}
```
