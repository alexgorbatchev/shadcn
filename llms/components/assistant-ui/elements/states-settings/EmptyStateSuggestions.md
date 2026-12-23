# EmptyStateSuggestions

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/EmptyStateSuggestions
Source: src/components/stories/assistant-ui/elements/states-settings/EmptyStateSuggestions.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/states-settings/EmptyStateSuggestions.stories.tsx)

## Public imports

```tsx
import { EmptyStateSuggestions, EmptyStateSuggestion } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
EmptyStateSuggestions
```

## Default args

```tsx
{
    children: (<>
        <EmptyStateSuggestion>Review files</EmptyStateSuggestion>
        <EmptyStateSuggestion index={1}>Explain changes</EmptyStateSuggestion>
      </>),
}
```

## Default render

```tsx
(args) => <EmptyStateSuggestions {...args}/>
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
