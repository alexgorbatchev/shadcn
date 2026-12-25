# ShortcutHint

Story: @alexgorbatchev/shadcn/components/commands/ShortcutHint
Source: src/components/stories/commands/ShortcutHint.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/commands/ShortcutHint.stories.tsx)

## Public imports

```tsx
import { ShortcutHint } from "@alexgorbatchev/shadcn/shortcuts";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  commandId: string;
  density?: Density;
  // Hides the keys from assistive technology, for a control that names them with `aria-keyshortcuts` so that they stay
  // out of its name.
  isDecorative?: boolean;
}
```

## Default component

```tsx
ShortcutHint
```

## Default args

```tsx
{ commandId: "duplicate" }
```

## Default render

```tsx
(args) => (<CommandStory>
      <ShortcutHint {...args}/>
    </CommandStory>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Mac

```tsx
{
    render: (args) => (<CommandStory platform="mac">
      <ShortcutHint {...args}/>
    </CommandStory>)
}
```

### MacDeleteKeys

```tsx
{
    render: () => (<CommandStory platform="mac">
      <ShortcutHint commandId="delete"/>
    </CommandStory>)
}
```

### Sequence

```tsx
{
    args: { commandId: "home" }
}
```
