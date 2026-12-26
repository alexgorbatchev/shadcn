# ComposerMenu

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerMenu
Source: src/components/stories/assistant-ui/elements/composer/ComposerMenu.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/ComposerMenu.stories.tsx)

## Public imports

```tsx
import { Composer } from "@alexgorbatchev/shadcn/assistant-ui/composer";
import { ComposerBar } from "@alexgorbatchev/shadcn/assistant-ui/composer-bar";
import { ComposerInput } from "@alexgorbatchev/shadcn/assistant-ui/composer-input";
import { ComposerMenu } from "@alexgorbatchev/shadcn/assistant-ui/composer-menu";
import { ComposerMenuItem } from "@alexgorbatchev/shadcn/assistant-ui/composer-menu-item";
import { ComposerCommandItem } from "@alexgorbatchev/shadcn/assistant-ui/composer-command-item";
```

## Supporting imports

```tsx
import { ListChecksIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  open: boolean;
  align?: "start" | "end";
}
```

## Default component

```tsx
ComposerMenu
```

## Default args

```tsx
{
    open: true,
    children: (<ComposerCommandItem command={{ name: "review", description: "Review changes", icon: ListChecksIcon }} active={false}/>),
    onClick: fn(),
}
```

## Default render

```tsx
(args) => (<Composer>
      <ComposerMenu {...args}/>
      <ComposerBar>
        <ComposerInput aria-label="Message" placeholder="Message" defaultValue={args.open ? "/rev" : ""}/>
      </ComposerBar>
    </Composer>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Open

```tsx
{}
```

### Closed

```tsx
{
    args: { open: false }
}
```

### EndAligned

```tsx
{
    args: { align: "end" }
}
```

### Scrollable

```tsx
{
    args: {
        children: Array.from({ length: 36 }, (_, index) => (<ComposerMenuItem key={index}>
        <ListChecksIcon aria-hidden="true" data-icon="inline-start"/>
        Review change {index + 1}
      </ComposerMenuItem>)),
    }
}
```
