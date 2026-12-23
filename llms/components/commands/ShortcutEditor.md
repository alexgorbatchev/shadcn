# ShortcutEditor

Story: @alexgorbatchev/shadcn/components/commands/ShortcutEditor
Source: src/components/stories/commands/ShortcutEditor.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/commands/ShortcutEditor.stories.tsx)

## Public imports

```tsx
import { CommandButton, ShortcutEditor, ShortcutEditorPanel } from "@alexgorbatchev/shadcn/shortcuts";
```

## Default component

```tsx
ShortcutEditor
```

## Default render

```tsx
(args) => (<CommandStory>
      <CommandButton commandId="shortcuts.edit" variant="outline"/>
      <ShortcutEditor {...args}/>
    </CommandStory>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### TakenShortcut

```tsx
{}
```

### RefusedShortcut

```tsx
{}
```

### Filter

```tsx
{}
```

### Panel

```tsx
{
    render: () => (<CommandStory presets={[{ id: "vim", label: "Vim", keymap: { home: ["G G"], delete: ["X"] } }]} settings={{ isSingleKeyEnabled: false }}>
      <ShortcutEditorPanel />
    </CommandStory>)
}
```
