# Sources

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/sources-research/Sources
Source: src/components/stories/assistant-ui/native/sources-research/Sources.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/native/sources-research/Sources.stories.tsx)

## Public imports

```tsx
import { Source, SourceIcon, Sources } from "@alexgorbatchev/shadcn/assistant-ui/native/sources";
```

## Default component

```tsx
Source
```

## Default args

```tsx
{ href: "https://example.com/reference", children: "Source reference" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Outline

```tsx
{
    args: { variant: "outline" }
}
```

### Secondary

```tsx
{
    args: { variant: "secondary" }
}
```

### Muted

```tsx
{
    args: { variant: "muted" }
}
```

### Ghost

```tsx
{
    args: { variant: "ghost" }
}
```

### Info

```tsx
{
    args: { variant: "info" }
}
```

### Warning

```tsx
{
    args: { variant: "warning" }
}
```

### Success

```tsx
{
    args: { variant: "success" }
}
```

### Destructive

```tsx
{
    args: { variant: "destructive" }
}
```

### Document

```tsx
{
    render: () => (<MessageMetadataFixture messages={[
            {
                role: "assistant",
                content: [
                    {
                        type: "source",
                        sourceType: "document",
                        id: "manual",
                        title: "Project manual",
                        mediaType: "application/pdf",
                    },
                ],
            },
        ]} components={{ Source: Sources }}/>)
}
```

### UnsafeUrl

```tsx
{
    render: () => (<MessageMetadataFixture messages={[
            {
                role: "assistant",
                content: [
                    {
                        type: "source",
                        sourceType: "url",
                        id: "untrusted",
                        title: "Untrusted reference",
                        url: "javascript:alert(1)",
                    },
                ],
            },
        ]} components={{ Source: Sources }}/>)
}
```

### IconFallback

```tsx
{
    render: () => (<Source href="https://example.com">
      <SourceIcon url="https://example.com" faviconUrl={() => "data:image/png;base64,invalid"}/>
      Example reference
    </Source>)
}
```
