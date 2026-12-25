# RegenerateMenu

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/RegenerateMenu
Source: src/components/stories/assistant-ui/elements/conversations/RegenerateMenu.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/conversations/RegenerateMenu.stories.tsx)

## Public imports

```tsx
import { RegenerateMenu } from "@alexgorbatchev/shadcn/assistant-ui/regenerate-menu";
```

## React example

```tsx
import { RegenerateMenu } from "@alexgorbatchev/shadcn/assistant-ui/regenerate-menu";

export function Example() {
  return (
    <RegenerateMenu
      options={[
        { id: "fast", label: "Fast model", detail: "Short answers" },
        { id: "deep", label: "Deep model", detail: "Detailed reasoning" },
      ]}
      open
      currentId="fast"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  currentId: string;
  open: boolean;
  options: readonly IRegenerateOption[];
  onOpenChange?: ((open: boolean) => void);
  onPick?: ((id: string) => void);
}
```

## Default component

```tsx
RegenerateMenu
```

## Default render

```tsx
(args) => <RegenerateMenu {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        options: [
            { id: "fast", label: "Fast model", detail: "Short answers" },
            { id: "deep", label: "Deep model", detail: "Detailed reasoning" },
        ],
        open: true,
        currentId: "fast",
        onOpenChange: fn(),
        onPick: fn(),
    }
}
```

### LightTheme

```tsx
{
    args: {
        options: [
            { id: "fast", label: "Fast model", detail: "Short answers" },
            { id: "deep", label: "Deep model", detail: "Detailed reasoning" },
        ],
        open: true,
        currentId: "fast",
        onOpenChange: fn(),
        onPick: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        options: [
            { id: "fast", label: "Fast model", detail: "Short answers" },
            { id: "deep", label: "Deep model", detail: "Detailed reasoning" },
        ],
        open: true,
        currentId: "fast",
        onOpenChange: fn(),
        onPick: fn(),
    },
    globals: { theme: "dark" }
}
```

### KeyboardSelection

```tsx
{
    args: {
        options: [
            { id: "fast", label: "Fast model", detail: "Short answers" },
            { id: "deep", label: "Deep model", detail: "Detailed reasoning" },
        ],
        open: true,
        currentId: "fast",
        onOpenChange: fn(),
        onPick: fn(),
    },
    render: (args) => <RegenerateMenuFixture {...args}/>
}
```

### EscapeDismissal

```tsx
{
    args: {
        options: [
            { id: "fast", label: "Fast model", detail: "Short answers" },
            { id: "deep", label: "Deep model", detail: "Detailed reasoning" },
        ],
        open: true,
        currentId: "fast",
        onOpenChange: fn(),
        onPick: fn(),
    },
    render: (args) => <RegenerateMenuFixture {...args}/>
}
```
