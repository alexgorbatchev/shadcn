# DataViewer

Story: @alexgorbatchev/shadcn/components/data-display/DataViewer
Source: src/components/stories/data-display/DataViewer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/DataViewer.stories.tsx)

## Public imports

```tsx
import { DataViewer, formatDataLabel } from "@alexgorbatchev/shadcn";
```

## Default component

```tsx
DataViewer
```

## Default args

```tsx
{ label: "Result" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### TrackResult

```tsx
{
    args: {
        value: {
            track_id: 42,
            playlistIds: [3, 12],
            original_path: "/Music/First light.flac",
            timing_cleared: false,
            reanalysis_required: true,
            album: null,
            comment: "",
        },
    }
}
```

### NestedRecords

```tsx
{
    args: {
        value: {
            imported: [
                { id: "staged-1", track_id: 7 },
                { id: "staged-2", track_id: 8 },
            ],
            failed: [],
            source: { percent: 50, metadata: {} },
        },
    }
}
```

### PlainValue

```tsx
{
    args: { value: "Finished", label: "Status" }
}
```

### Empty

```tsx
{
    args: { value: undefined }
}
```

### CustomLabels

```tsx
{
    args: {
        value: { bpm: 128, source_url: "https://example.com/track" },
        formatLabel: (key) => (key === "bpm" ? "Tempo (BPM)" : formatDataLabel(key)),
    }
}
```
