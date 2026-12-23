# VoiceOrb

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/VoiceOrb
Source: src/components/stories/assistant-ui/elements/media-voice/VoiceOrb.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/media-voice/VoiceOrb.stories.tsx)

## Public imports

```tsx
import { VoiceOrb } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
VoiceOrb
```

## Default render

```tsx
(args) => <VoiceOrb {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { state: "idle", volume: 0, variant: "default" }
}
```

### Connecting

```tsx
{
    args: { ...Default.args, state: "connecting" }
}
```

### Listening

```tsx
{
    args: { ...Default.args, state: "listening" }
}
```

### Speaking

```tsx
{
    args: { ...Default.args, state: "speaking" }
}
```

### Muted

```tsx
{
    args: { ...Default.args, state: "muted" }
}
```

### Primary

```tsx
{
    args: { ...Default.args, variant: "primary" }
}
```

### Warning

```tsx
{
    args: { ...Default.args, variant: "warning" }
}
```

### Success

```tsx
{
    args: { ...Default.args, variant: "success" }
}
```

### LightTheme

```tsx
{
    args: { state: "idle", volume: 0, variant: "default" },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { state: "idle", volume: 0, variant: "default" },
    globals: { theme: "dark" }
}
```
