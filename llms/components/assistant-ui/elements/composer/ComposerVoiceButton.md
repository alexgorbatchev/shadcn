# ComposerVoiceButton

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerVoiceButton
Source: src/components/stories/assistant-ui/elements/composer/ComposerVoiceButton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/ComposerVoiceButton.stories.tsx)

## Public imports

```tsx
import { ComposerVoiceButton } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ComposerVoiceButton
```

## Default args

```tsx
{ active: false, onClick: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Start

```tsx
{}
```

### Stop

```tsx
{
    args: { active: true }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
