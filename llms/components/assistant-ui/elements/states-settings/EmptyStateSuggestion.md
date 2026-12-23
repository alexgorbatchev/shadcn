# EmptyStateSuggestion

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/EmptyStateSuggestion
Source: src/components/stories/assistant-ui/elements/states-settings/EmptyStateSuggestion.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/states-settings/EmptyStateSuggestion.stories.tsx)

## Public imports

```tsx
import { EmptyStateSuggestion, EmptyStateSuggestions } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
EmptyStateSuggestion
```

## Default args

```tsx
{ children: "Review files", onClick: fn() }
```

## Default render

```tsx
(args) => (<EmptyStateSuggestions>
      <EmptyStateSuggestion {...args}/>
    </EmptyStateSuggestions>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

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

### ReducedMotion

```tsx
{
    args: { index: 3 }
}
```
