# DirectiveText

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/text-formatting/DirectiveText
Source: src/components/stories/assistant-ui/elements/text-formatting/DirectiveText.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/text-formatting/DirectiveText.stories.tsx)

## Public imports

```tsx
import { DirectiveText, type IDirectiveTextFormatter } from "@alexgorbatchev/shadcn/assistant-ui/directive-text";
import { GitHubIcon } from "@alexgorbatchev/shadcn/assistant-ui/git-hub-icon";
```

## Supporting imports

```tsx
import { FileIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  formatter: IDirectiveTextFormatter;
  text: string;
  options?: ICreateDirectiveTextOptions;
}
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
