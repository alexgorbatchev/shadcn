# EmptyStateSuggestion

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/EmptyStateSuggestion
Source: src/components/stories/assistant-ui/elements/states-settings/EmptyStateSuggestion.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/states-settings/EmptyStateSuggestion.stories.tsx)

## Public imports

```tsx
import { EmptyStateSuggestion } from "@alexgorbatchev/shadcn/assistant-ui/empty-state-suggestion";
import { EmptyStateSuggestions } from "@alexgorbatchev/shadcn/assistant-ui/empty-state-suggestions";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  align?: "start" | "center" | "end" | null;
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  // Disables activation while keeping the button focusable and explaining why on focus or hover.
  disabledReason?: string;
  fullWidth?: boolean | null;
  // How far around the button a press still counts. `control` (default) follows the density: the painted button, and
  // at least 44px at touch density. `large` takes at least 44px at every density, for a small button that stands alone
  // over other content, such as a carousel arrow. Leave it out where other controls sit within a few pixels.
  hitArea?: "control" | "large";
  index?: number;
  // Shows a spinner in place of the leading icon and blocks activation while the action it started runs. The button
  // keeps its accessible name and keyboard focus, and reports `aria-busy`.
  loading?: boolean;
  size?: "default" | "content" | "inline" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | null;
  truncate?: boolean | null;
}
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
