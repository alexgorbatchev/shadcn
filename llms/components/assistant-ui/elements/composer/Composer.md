# Composer

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/Composer
Source: src/components/stories/assistant-ui/elements/composer/Composer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/composer/Composer.stories.tsx)

## Public imports

```tsx
import { Composer } from "@alexgorbatchev/shadcn/assistant-ui/composer";
```

## Default component

```tsx
Composer
```

## Default render

```tsx
() => <ComposerExample />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Message

```tsx
{}
```

### SlashCommand

```tsx
{
    render: () => <ComposerExample defaultValue="/rev"/>
}
```

### Mention

```tsx
{
    render: () => <ComposerExample defaultValue="Ask @rev"/>
}
```

### Attachments

```tsx
{}
```

### VoiceInput

```tsx
{}
```
