# EmptyStateComposer

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/EmptyStateComposer
Source: src/components/stories/assistant-ui/elements/states-settings/EmptyStateComposer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/states-settings/EmptyStateComposer.stories.tsx)

## Public imports

```tsx
import { EmptyStateComposer } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
EmptyStateComposer
```

## Default args

```tsx
{ placeholder: "Ask about the workspace", onSend: fn() }
```

## Default render

```tsx
(args) => <EmptyStateComposer {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Uncontrolled

```tsx
{}
```

### Disabled

```tsx
{
    args: { onSend: undefined }
}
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

### Controlled

```tsx
{
    render: () => <EmptyStateComposerFixture />
}
```

### WhitespaceDraft

```tsx
{
    args: { defaultValue: "   " }
}
```

### ReadOnlyValue

```tsx
{
    args: { value: "Review source" }
}
```
