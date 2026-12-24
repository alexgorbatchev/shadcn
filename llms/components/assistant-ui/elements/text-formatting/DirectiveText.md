# DirectiveText

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/text-formatting/DirectiveText
Source: src/components/stories/assistant-ui/elements/text-formatting/DirectiveText.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/text-formatting/DirectiveText.stories.tsx)

## Public imports

```tsx
import { DirectiveText, type IDirectiveTextFormatter, GitHubIcon } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Supporting imports

```tsx
import { FileIcon } from "lucide-react";
```

## Default component

```tsx
DirectiveText
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Plain

```tsx
{
    args: {
        text: "Review the component",
        formatter: { parse: fn<IDirectiveTextFormatter["parse"]>(() => [{ kind: "text", text: "Review the component" }]) },
    }
}
```

### Mention

```tsx
{
    args: {
        text: "Review @Layout",
        formatter: {
            parse: fn<IDirectiveTextFormatter["parse"]>(() => [
                { kind: "text", text: "Review " },
                { kind: "mention", type: "file", label: "Layout.tsx", id: "src/Layout.tsx" },
            ]),
        },
    }
}
```

### MappedIcon

```tsx
{
    args: {
        text: "@Layout",
        options: { iconMap: { file: GitHubIcon } },
        formatter: {
            parse: fn<IDirectiveTextFormatter["parse"]>(() => [
                { kind: "mention", type: "file", label: "Layout.tsx", id: "src/Layout.tsx" },
            ]),
        },
    }
}
```

### FallbackIcon

```tsx
{
    args: {
        text: "@Layout",
        options: { fallbackIcon: FileIcon },
        formatter: {
            parse: fn<IDirectiveTextFormatter["parse"]>(() => [
                { kind: "mention", type: "file", label: "Layout.tsx", id: "src/Layout.tsx" },
            ]),
        },
    }
}
```

### Whitespace

```tsx
{
    args: {
        text: "Review\n  the component",
        formatter: {
            parse: fn<IDirectiveTextFormatter["parse"]>(() => [{ kind: "text", text: "Review\n  the component" }]),
        },
    }
}
```
