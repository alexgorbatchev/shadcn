# RichTextEditor

Story: @alexgorbatchev/shadcn/components/forms/RichTextEditor
Source: src/components/stories/forms/RichTextEditor.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/forms/RichTextEditor.stories.tsx)

## Public imports

```tsx
import { RichTextEditor, useEditor, StarterKit } from "@alexgorbatchev/shadcn/editor";
```

## Supporting imports

```tsx
import { isMacOS, isiOS } from "@tiptap/core";
```

## React example

```tsx
import { RichTextEditor } from "@alexgorbatchev/shadcn/editor";

export function Example() {
  return <RichTextEditor label="Description" editor={null} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  editor: Editor | null;
  label: string;
  analytics?: false | IAnalyticsOptions;
  density?: Density;
}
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
