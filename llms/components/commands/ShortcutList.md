# ShortcutList

Story: @alexgorbatchev/shadcn/components/commands/ShortcutList
Source: src/components/stories/commands/ShortcutList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/commands/ShortcutList.stories.tsx)

## Public imports

```tsx
import { CommandButton, ShortcutEditor, ShortcutList, ShortcutListPanel } from "@alexgorbatchev/shadcn/shortcuts";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Settings to show above the list, after the switch for single-key shortcuts.
  children?: ReactNode;
  group?: string;
  // The shortcuts that open the list. Defaults to `?` and `Mod+/`.
  shortcuts?: readonly string[];
  title?: string;
}
```

## Default component

```tsx
ShortcutList
```

## Default render

```tsx
(args) => (<CommandStory>
      <CommandButton commandId="shortcuts.show" variant="outline"/>
      <ShortcutList {...args}/>
      <ShortcutEditor />
    </CommandStory>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### LeadsToEditor

```tsx
{}
```

### Panel

```tsx
{
    render: () => (<CommandStory platform="mac">
      <ShortcutListPanel />
    </CommandStory>)
}
```
