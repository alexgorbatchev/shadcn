# ComposerToolbar

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerToolbar
Source: src/components/stories/assistant-ui/elements/composer/ComposerToolbar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/composer/ComposerToolbar.stories.tsx)

## Public imports

```tsx
import { ComposerToolbar } from "@alexgorbatchev/shadcn/assistant-ui/composer-toolbar";
import { ComposerAttachButton } from "@alexgorbatchev/shadcn/assistant-ui/composer-attach-button";
import { ComposerSend } from "@alexgorbatchev/shadcn/assistant-ui/composer-send";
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

### ComposerToolbar

```tsx
{}
```
