# RichTextEditor

Story: @alexgorbatchev/shadcn/components/forms/RichTextEditor
Source: src/components/stories/forms/RichTextEditor.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/RichTextEditor.stories.tsx)

## Public imports

```tsx
import { RichTextEditor, useEditor, StarterKit } from "@alexgorbatchev/shadcn/editor";
```

## Supporting imports

```tsx
import { isMacOS, isiOS } from "@tiptap/core";
```

## Default component

```tsx
RichTextEditor
```

## Default args

```tsx
{ label: "Description" }
```

## Default render

```tsx
(args) => {
    const editor = useEditor({
        extensions: [StarterKit],
        content: "<p>Initial content</p>",
        immediatelyRender: false,
        editorProps: { attributes: { role: "textbox", "aria-label": args.label, "aria-multiline": "true" } },
    });
    return <RichTextEditor {...args} editor={editor}/>;
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### ListsAndItalic

```tsx
{}
```

### NarrowToolbar

```tsx
{
    globals: { density: "comfortable" },
    decorators: [
        (Story) => (<div data-testid="column" className="w-40">
        <Story />
      </div>),
    ]
}
```

### Loading

```tsx
{
    render: (args) => <RichTextEditor {...args} editor={null}/>
}
```
