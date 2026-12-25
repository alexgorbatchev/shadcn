# StreamingText

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/text-formatting/StreamingText
Source: src/components/stories/assistant-ui/elements/text-formatting/StreamingText.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/text-formatting/StreamingText.stories.tsx)

## Public imports

```tsx
import { StreamingText } from "@alexgorbatchev/shadcn/assistant-ui/streaming-text";
```

## React example

```tsx
import { StreamingText } from "@alexgorbatchev/shadcn/assistant-ui/streaming-text";

export function Example() {
  return (
    <StreamingText
      segments={[{ text: "Inspect the workspace" }]}
      count={3}
      streaming={false}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  count: number;
  segments: ISegment[];
  streaming: boolean;
}
```

## Default component

```tsx
StreamingText
```

## Default render

```tsx
(args) => <StreamingText {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { segments: [{ text: "Inspect the workspace" }], count: 3, streaming: false }
}
```

### Partial

```tsx
{
    args: { ...Default.args, count: 1, streaming: true }
}
```

### LightTheme

```tsx
{
    args: { segments: [{ text: "Inspect the workspace" }], count: 3, streaming: false },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { segments: [{ text: "Inspect the workspace" }], count: 3, streaming: false },
    globals: { theme: "dark" }
}
```
