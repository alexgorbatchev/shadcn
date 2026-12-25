# Image

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/Image
Source: src/components/stories/assistant-ui/elements/media-voice/Image.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/media-voice/Image.stories.tsx)

## Public imports

```tsx
import { Image, ImageActions, ImageContentFilterError, ImageFilename, ImageGenerating, ImagePreview, ImageRoot, ImageRegenerateButton, ImageSource } from "@alexgorbatchev/shadcn/assistant-ui/image";
```

## Default component

```tsx
Image
```

## Default args

```tsx
{ type: "image", image, filename: "preview.svg", status: { type: "complete" } }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Zoom

```tsx
{}
```

### Generating

```tsx
{
    args: { status: { type: "running" } }
}
```

### Filtered

```tsx
{
    args: { status: { type: "incomplete", reason: "content-filter" } }
}
```

### LoadFailure

```tsx
{
    render: () => <ImagePreview src="data:image/png;base64,broken"/>
}
```

### Attribution

```tsx
{
    render: () => (<ImageRoot variant="muted" size="sm">
      <ImagePreview src={image} ratio="16:9" fit="cover"/>
      <ImageFilename>Photo</ImageFilename>
      <ImageSource url="https://example.com/photo"/>
    </ImageRoot>)
}
```

### UnsafeAttribution

```tsx
{
    render: () => <ImageSource label="Untrusted source" url="javascript:alert(1)"/>
}
```

### Regenerate

```tsx
{
    args: {},
    render: () => <ImageActions part={{ type: "image", image }} onRegenerate={regenerate}/>
}
```

### States

```tsx
{
    render: () => (<ImageRoot>
      <ImageGenerating />
      <ImageContentFilterError reason="Provider declined"/>
    </ImageRoot>)
}
```

### SourceIconFailure

```tsx
{
    render: () => (<ImageRoot>
      <ImageSource label="Provider" url="https://example.com/photo" iconUrl="data:image/png;base64,broken"/>
      <ImageSource />
      <ImageFilename />
    </ImageRoot>)
}
```

### PortraitPreview

```tsx
{
    render: () => <ImagePreview src={image} ratio="9:16" fit="contain"/>
}
```

### FourThreePreview

```tsx
{
    render: () => <ImagePreview src={image} ratio="4:3" fit="cover"/>
}
```

### SquareFailure

```tsx
{
    render: () => <ImagePreview src="data:image/png;base64,broken" ratio="1:1"/>
}
```

### RegenerationFailure

```tsx
{
    render: () => <ImageActions part={{ type: "image", image }} onRegenerate={rejectRegeneration}/>
}
```

### ClipboardFailureAndRetry

```tsx
{
    render: () => <ImageActions part={{ type: "image", image }}/>
}
```

### RegenerationRetry

```tsx
{
    beforeEach: () => {
        regenerationRetry.mockReset().mockRejectedValueOnce("Provider offline").mockResolvedValueOnce();
    },
    render: () => <ImageRegenerateButton onRegenerate={regenerationRetry}/>
}
```

### CopyPending

```tsx
{
    render: () => <ImageActions part={{ type: "image", image }}/>
}
```

### DownloadFailureAndRetry

```tsx
{
    render: () => <ImageActions part={{ type: "image", image }}/>
}
```

### RegenerationSourceChange

```tsx
{
    render: () => <ImageActionSourceFixture onRegenerate={sourceRegeneration}/>
}
```

### CopySourceChange

```tsx
{
    render: () => <ImageActionSourceFixture />
}
```

### InvalidCopySource

```tsx
{
    render: () => <ImageActions part={{ type: "image", image: "data:image/png;base64,?" }}/>
}
```
