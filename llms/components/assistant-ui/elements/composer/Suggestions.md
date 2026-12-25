# Suggestions

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/Suggestions
Source: src/components/stories/assistant-ui/elements/composer/Suggestions.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/composer/Suggestions.stories.tsx)

## Public imports

```tsx
import { Suggestions } from "@alexgorbatchev/shadcn/assistant-ui/suggestions";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  cycle: number;
  onSuggestion: (suggestion: string) => void;
  selectedSuggestion: string | null;
  suggestions: readonly string[];
  variant?: "list" | "pills";
}
```

## Default component

```tsx
Suggestions
```

## Default render

```tsx
(args) => <Suggestions {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { suggestions: ["Review the source", "Run the tests"], selectedSuggestion: null, cycle: 0, onSuggestion: fn() }
}
```

### List

```tsx
{
    args: { ...Default.args, variant: "list" }
}
```

### LightTheme

```tsx
{
    args: { suggestions: ["Review the source", "Run the tests"], selectedSuggestion: null, cycle: 0, onSuggestion: fn() },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { suggestions: ["Review the source", "Run the tests"], selectedSuggestion: null, cycle: 0, onSuggestion: fn() },
    globals: { theme: "dark" }
}
```
