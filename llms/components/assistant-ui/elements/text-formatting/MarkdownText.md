# MarkdownText

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/text-formatting/MarkdownText
Source: src/components/stories/assistant-ui/elements/text-formatting/MarkdownText.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/text-formatting/MarkdownText.stories.tsx)

## Public imports

```tsx
import { MarkdownText } from "@alexgorbatchev/shadcn/assistant-ui/markdown-text";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  components?: Components;
  componentsByLanguage?: ComponentsByLanguage;
  // Runs when a link is followed. Call `event.preventDefault()` for a link the app handles itself.
  onLinkClick?: MarkdownLinkHandler;
  // Changes the Markdown before it is parsed, for example to link names the app knows.
  preprocess?: ((text: string) => string);
  // Size of the running text: `sm` (the default) beside dense content, or `base` where the text is what people came for.
  size?: MarkdownTextSize;
}
```

## Default component

```tsx
MarkdownText
```

## Default args

```tsx
{
    text: "# Service guide\n\nRead the **status** and [reference](https://example.com).\n\n- Inspect\n- Verify\n\n| Service | State |\n| --- | --- |\n| API | Ready |",
}
```

## Default render

```tsx
(args) => <NativeMarkdownFixture text={args.text ?? ""} components={args.components}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### RichText

```tsx
{}
```

### CopyCode

````tsx
{
    args: { text: "```javascript\nconsole.log(4)\n```" }
}
````

### CustomHeading

```tsx
{
    args: { text: "# Custom heading", components: { h1: MarkdownHeading } }
}
```

### SafeHtml

```tsx
{
    args: { text: "<script>alert('unsafe')</script>\n\n[Unsafe](javascript:alert(1))" }
}
```
