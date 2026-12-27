# File

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/File
Source: src/components/stories/assistant-ui/elements/media-voice/File.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/media-voice/File.stories.tsx)

## Public imports

```tsx
import { File, FileDownload, FileIconDisplay, FileName, FileRoot, FileSize, FilePlayer } from "@alexgorbatchev/shadcn/assistant-ui/file";
```

## Supporting imports

```tsx
import { DownloadIcon } from "lucide-react";
```

## React example

```tsx
import {
  FileRoot,
  FileIconDisplay,
  FileName,
  FilePlayer,
} from "@alexgorbatchev/shadcn/assistant-ui/file";

export function Example() {
  return (
    <FileRoot>
      <FileIconDisplay mimeType="text/plain" />
      <FileName>Attachment</FileName>
      <FilePlayer data="YQ==" mimeType="text/plain" />
      <FilePlayer data="reference" mimeType="audio/wav" sourceType="id" />
    </FileRoot>
  );
}
```

## Default component

```tsx
File
```

## Default args

```tsx
{ type: "file", data: "SGVsbG8=", mimeType: "text/plain", filename: "hello.txt", status: { type: "complete" } }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### AudioAttachment

```tsx
{
    args: {
        data: new URL(audio, globalThis.location?.href ?? "http://localhost/").href,
        mimeType: "audio/wav",
        filename: "voice.wav",
        sourceType: "url",
    }
}
```

### VideoAttachment

```tsx
{
    args: {
        data: new URL(video, globalThis.location?.href ?? "http://localhost/").href,
        mimeType: "video/webm",
        filename: undefined,
        sourceType: "url",
    }
}
```

### UnnamedText

```tsx
{
    args: { filename: undefined }
}
```

### NonMediaPlayer

```tsx
{
    render: () => (<FileRoot>
      <FileIconDisplay mimeType="text/plain"/>
      <FileName>Attachment</FileName>
      <FilePlayer data="YQ==" mimeType="text/plain"/>
      <FilePlayer data="reference" mimeType="audio/wav" sourceType="id"/>
    </FileRoot>)
}
```

### Base64

```tsx
{}
```

### Url

```tsx
{
    args: {
        data: "https://example.com/report.pdf",
        mimeType: "application/pdf",
        sourceType: "url",
        filename: "report.pdf",
    }
}
```

### DataUri

```tsx
{
    args: { data: "data:text/plain,%FF%00a" }
}
```

### Reference

```tsx
{
    args: { data: "file-123", sourceType: "id" }
}
```

### UnsafeSource

```tsx
{
    args: { data: "javascript:alert(1)" }
}
```

### Parts

```tsx
{
    render: () => (<FileRoot variant="muted" size="sm">
      <FileIconDisplay mimeType="application/pdf"/>
      <FileName />
      <FileSize bytes={1536}/>
      <FileDownload data="YQ==" mimeType="text/plain">
        <DownloadIcon data-icon="inline-start"/>
        Save file
      </FileDownload>
    </FileRoot>)
}
```
