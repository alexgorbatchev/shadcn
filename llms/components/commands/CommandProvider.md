# CommandProvider

Story: @alexgorbatchev/shadcn/components/commands/CommandProvider
Source: src/components/stories/commands/CommandProvider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/commands/CommandProvider.stories.tsx)

## Public imports

```tsx
import { CommandPalette } from "@alexgorbatchev/shadcn/command-palette";
import { CommandProvider, ShortcutEditor, ShortcutList } from "@alexgorbatchev/shadcn/shortcuts";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  // From `createCommands`.
  commands: ICommands<unknown>;
  // Draws a command's icon in palettes and menus.
  renderIcon?: ((entry: ICommandEntry) => ReactNode);
}
```

## Default component

```tsx
CommandProvider
```

## Default render

```tsx
() => (<CommandStory>
      <CommandPalette />
      <ShortcutList />
      <ShortcutEditor />
    </CommandStory>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Everything

```tsx
{}
```
