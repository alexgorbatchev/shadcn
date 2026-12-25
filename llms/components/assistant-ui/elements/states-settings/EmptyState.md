# EmptyState

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/EmptyState
Source: src/components/stories/assistant-ui/elements/states-settings/EmptyState.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/states-settings/EmptyState.stories.tsx)

## Public imports

```tsx
import { EmptyState } from "@alexgorbatchev/shadcn/assistant-ui/empty-state";
import { EmptyStateGreeting } from "@alexgorbatchev/shadcn/assistant-ui/empty-state-greeting";
import { EmptyStateSuggestion } from "@alexgorbatchev/shadcn/assistant-ui/empty-state-suggestion";
import { EmptyStateSuggestions } from "@alexgorbatchev/shadcn/assistant-ui/empty-state-suggestions";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
}
```

## Default component

```tsx
EmptyState
```

## Default args

```tsx
{
    children: (<>
        <EmptyStateGreeting>What would you like to inspect?</EmptyStateGreeting>
        <EmptyStateSuggestions>
          <EmptyStateSuggestion>Review the workspace</EmptyStateSuggestion>
          <EmptyStateSuggestion index={1}>Explain the changes</EmptyStateSuggestion>
        </EmptyStateSuggestions>
      </>),
}
```

## Default render

```tsx
(args) => <EmptyState {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Suggestions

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
