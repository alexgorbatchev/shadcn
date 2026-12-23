# ComposerToolbar

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerToolbar
Source: src/components/stories/assistant-ui/elements/composer/ComposerToolbar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/ComposerToolbar.stories.tsx)

## Public imports

```tsx
import { ComposerToolbar, ComposerAttachButton, ComposerSend } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ComposerToolbar
```

## Default args

```tsx
{
    children: (<>
        <ComposerAttachButton onClick={fn()}/>
        <ComposerSend streaming={false} idle={false}/>
      </>),
    onClick: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.
