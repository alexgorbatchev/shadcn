# ReadAloud

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/ReadAloud
Source: src/components/stories/assistant-ui/elements/media-voice/ReadAloud.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/media-voice/ReadAloud.stories.tsx)

## Public imports

```tsx
import { ReadAloud } from "@alexgorbatchev/shadcn/assistant-ui/read-aloud";
```

## React example

```tsx
import { ReadAloud } from "@alexgorbatchev/shadcn/assistant-ui/read-aloud";

export function Example() {
  return (
    <ReadAloud
      words={["Hello", "workspace"]}
      spokenIndex={1}
      playing={false}
      rate={1}
      elapsed="0:01"
      duration="0:02"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  duration: string;
  elapsed: string;
  playing: boolean;
  rate: number;
  spokenIndex: number;
  words: readonly string[];
  onRateChange?: (() => void);
  onToggle?: (() => void);
}
```

## Default component

```tsx
ReadAloud
```

## Default render

```tsx
(args) => <ReadAloud {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        words: ["Hello", "workspace"],
        spokenIndex: 1,
        playing: false,
        rate: 1,
        elapsed: "0:01",
        duration: "0:02",
        onToggle: fn(),
        onRateChange: fn(),
    }
}
```

### Playing

```tsx
{
    args: { ...Default.args, playing: true }
}
```

### LightTheme

```tsx
{
    args: {
        words: ["Hello", "workspace"],
        spokenIndex: 1,
        playing: false,
        rate: 1,
        elapsed: "0:01",
        duration: "0:02",
        onToggle: fn(),
        onRateChange: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        words: ["Hello", "workspace"],
        spokenIndex: 1,
        playing: false,
        rate: 1,
        elapsed: "0:01",
        duration: "0:02",
        onToggle: fn(),
        onRateChange: fn(),
    },
    globals: { theme: "dark" }
}
```
