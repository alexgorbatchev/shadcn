# ComposerInput

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerInput
Source: src/components/stories/assistant-ui/elements/composer/ComposerInput.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/ComposerInput.stories.tsx)

## Public imports

```tsx
import { ComposerInput } from "@alexgorbatchev/shadcn/assistant-ui/composer-input";
import { ComposerBar } from "@alexgorbatchev/shadcn/assistant-ui/composer-bar";
```

## Supporting imports

```tsx
import { useId, type KeyboardEvent } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  onSubmit?: (() => void);
}
```

## Default component

```tsx
ComposerInput
```

## Default args

```tsx
{ "aria-label": "Message", onSubmit: fn() }
```

## Default render

```tsx
function Render(args) {
    const id = useId();
    return (<div className="flex w-full max-w-lg flex-col gap-1.5">
        <label htmlFor={id} className="text-sm text-muted-foreground">
          Message
        </label>
        <ComposerBar>
          <ComposerInput {...args} id={id}/>
        </ComposerBar>
      </div>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Submit

```tsx
{}
```

### Prevented

```tsx
{
    args: { onKeyDown: fn((event: KeyboardEvent<HTMLInputElement>) => event.preventDefault()) }
}
```

### Disabled

```tsx
{
    args: { disabled: true, defaultValue: "Saved message" }
}
```
