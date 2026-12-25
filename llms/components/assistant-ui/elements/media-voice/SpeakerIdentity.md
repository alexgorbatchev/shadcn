# SpeakerIdentity

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/SpeakerIdentity
Source: src/components/stories/assistant-ui/elements/media-voice/SpeakerIdentity.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/media-voice/SpeakerIdentity.stories.tsx)

## Public imports

```tsx
import { SpeakerIdentity } from "@alexgorbatchev/shadcn/assistant-ui/speaker-identity";
```

## React example

```tsx
import { SpeakerIdentity } from "@alexgorbatchev/shadcn/assistant-ui/speaker-identity";

export function Example() {
  return (
    <SpeakerIdentity
      turns={[
        {
          id: "one",
          kind: "agent",
          name: "Reviewer",
          text: "The workspace is ready.",
          detail: "Source analysis",
        },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  turns: readonly ISpeakerTurn[];
}
```

## Default component

```tsx
SpeakerIdentity
```

## Default render

```tsx
(args) => <SpeakerIdentity {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        turns: [{ id: "one", kind: "agent", name: "Reviewer", text: "The workspace is ready.", detail: "Source analysis" }],
    }
}
```

### LightTheme

```tsx
{
    args: {
        turns: [{ id: "one", kind: "agent", name: "Reviewer", text: "The workspace is ready.", detail: "Source analysis" }],
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        turns: [{ id: "one", kind: "agent", name: "Reviewer", text: "The workspace is ready.", detail: "Source analysis" }],
    },
    globals: { theme: "dark" }
}
```
