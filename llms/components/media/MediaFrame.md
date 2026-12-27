# MediaFrame

MediaFrame is the black, rounded surface behind a video or picture. Media of another shape leaves black bars. `ratio` fixes its shape; without it the parent or the media sizes it. It is positioned, so a badge or control can lie over the media.

Story: @alexgorbatchev/shadcn/components/media/MediaFrame
Source: src/components/stories/media/MediaFrame.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/media/MediaFrame.stories.tsx)

## Public imports

```tsx
import { Badge, MediaFrame } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { MediaFrame } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <div className="flex h-48 w-80 flex-col">
      <MediaFrame data-testid="frame" className="min-h-0 flex-1" />
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Width divided by height, such as `16 / 9`. Without it the parent, or the media inside, sizes the frame.
  ratio?: number;
}
```

## Default component

```tsx
MediaFrame
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Letterboxed

```tsx
{
    render: () => (<div className="w-80">
      <MediaFrame ratio={16 / 9} data-testid="frame">
        <img src={PICTURE} alt="A tall picture" className="size-full object-contain"/>
        <div className="absolute end-2 top-2">
          <Badge variant="secondary">2:14</Badge>
        </div>
      </MediaFrame>
    </div>)
}
```

### SizedByItsParent

```tsx
{
    render: () => (<div className="flex h-48 w-80 flex-col">
      <MediaFrame data-testid="frame" className="min-h-0 flex-1"/>
    </div>)
}
```
