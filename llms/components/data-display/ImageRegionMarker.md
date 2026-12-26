# ImageRegionMarker

Import from `@alexgorbatchev/shadcn/image-viewer`. Outlines a region over an image: a 2px outline 1px outside the region over a 4px halo in the page background, so the outline keeps 3:1 against any screenshot in both themes; forced colours draw it in Highlight. Variants: `comment` (a saved comment's region), `draft` (dashed, a region being drawn) and `difference` (changed pixels, used by ImageComparison's Highlight differences). Position it with `region` (left, top, width, height in pixels or any CSS length) over a positioned image box. `ImageRegionMarkerBadge` pins an interactive control, such as a comment count, beside the marker with the same outline and halo; place it with `position`, and pass `interactive={false}` while another gesture owns the pointer. The theme's `target-emphasis` utility is the matching two-tone mark for a jump target on the page.

Story: @alexgorbatchev/shadcn/components/data-display/ImageRegionMarker
Source: src/components/stories/data-display/ImageRegionMarker.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/ImageRegionMarker.stories.tsx)

## Public imports

```tsx
import { Button } from "@alexgorbatchev/shadcn";
import { ImageRegionMarker, ImageRegionMarkerBadge } from "@alexgorbatchev/shadcn/image-viewer";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Emphasizes the currently focused or stepped-to marker above its siblings.
  active?: boolean;
  // The region's box inside the positioned image box. Lets consumers place the marker without passing `style`.
  region?: IImageRegionBox;
  // Which kind of region the marker outlines. Defaults to `comment`.
  variant?: ImageRegionMarkerVariant;
}
```

## Default component

```tsx
ImageRegionMarker
```

## Story controls

```tsx
{ variant: { control: "inline-radio", options: ["comment", "draft", "difference"] } }
```

## Default args

```tsx
{ variant: "comment" }
```

## Default render

```tsx
(args) => (<div className="flex flex-wrap gap-6">
      {screenshots.map((screenshot) => (<figure key={screenshot.label} className="flex flex-col gap-2">
          <div role="img" aria-label={screenshot.label} className="relative h-40 w-72" style={{ background: screenshot.background }}>
            <ImageRegionMarker {...args} region={{ left: "20%", top: "35%", width: "45%", height: "30%" }}>
              <ImageRegionMarkerBadge position={{ left: "calc(100% + 8px)", top: -32 }}>
                <Button size="sm" variant="secondary" aria-label={`Open comments on ${screenshot.label}`}>
                  3
                </Button>
              </ImageRegionMarkerBadge>
            </ImageRegionMarker>
          </div>
          <figcaption className="text-sm text-muted-foreground">{screenshot.label}</figcaption>
        </figure>))}
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Comment

```tsx
{}
```

### Draft

```tsx
{
    args: { variant: "draft" }
}
```

### Difference

```tsx
{
    args: { variant: "difference" }
}
```

### InertBadge

```tsx
{
    render: () => (<div role="img" aria-label="Screenshot being drawn on" className="relative h-40 w-72 bg-muted">
      <ImageRegionMarker region={{ left: 40, top: 50, width: 120, height: 60 }}>
        <ImageRegionMarkerBadge position={{ left: 128, top: -32 }} interactive={false}>
          <Button size="sm" variant="secondary" aria-label="Open comments">
            1
          </Button>
        </ImageRegionMarkerBadge>
      </ImageRegionMarker>
    </div>)
}
```

### TargetEmphasis

```tsx
{
    render: () => (<div className="flex flex-col gap-6 p-4">
      <p className="w-fit target-emphasis">A paragraph a jump landed on keeps a two-tone mark until you move on.</p>
      <div className="h-24 w-72 max-w-full target-emphasis" style={{ background: "#1e293b" }} role="img" aria-label="Dark chart"/>
    </div>)
}
```
