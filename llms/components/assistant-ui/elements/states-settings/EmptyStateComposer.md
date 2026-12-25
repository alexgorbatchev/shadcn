# EmptyStateComposer

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/EmptyStateComposer
Source: src/components/stories/assistant-ui/elements/states-settings/EmptyStateComposer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/states-settings/EmptyStateComposer.stories.tsx)

## Public imports

```tsx
import { EmptyStateComposer } from "@alexgorbatchev/shadcn/assistant-ui/empty-state-composer";
```

## React example

```tsx
import { EmptyStateComposer } from "@alexgorbatchev/shadcn/assistant-ui/empty-state-composer";

export function Example() {
  return <EmptyStateComposer placeholder="Ask about the workspace" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  placeholder: string;
  defaultValue?: string;
  onSend?: ((value: string) => void);
  onValueChange?: ((value: string) => void);
  value?: string;
}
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
