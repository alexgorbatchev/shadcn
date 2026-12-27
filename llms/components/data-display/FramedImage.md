# FramedImage

Import from `@alexgorbatchev/shadcn/image-viewer`. FramedImage shows a screenshot or other supplied image as evidence: a 1px edge in the `media-edge` token, which keeps at least 3:1 against the page in both themes, so a white image in the light theme and a black one in the dark theme still show where they end. `size="intrinsic"` (the default) keeps the image's own size within its column and at most 70% of the viewport height, scaled and never cropped; `size="fill"` fills its container's width, as in a row of thumbnails; `size="contain"` fits both the width and the height of its container, as in a pane that must not scroll. It takes every `<img>` attribute.

Story: @alexgorbatchev/shadcn/components/data-display/FramedImage
Source: src/components/stories/data-display/FramedImage.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/FramedImage.stories.tsx)

## Public imports

```tsx
import { FramedImage } from "@alexgorbatchev/shadcn/image-viewer";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // `intrinsic` (the default) keeps the image's own size within the column and 70% of the viewport height.
  size?: FramedImageSize;
}
```

## Default component

```tsx
FramedImage
```

## Story controls

```tsx
{ size: { control: "inline-radio", options: ["intrinsic", "fill", "contain"] } }
```

## Default args

```tsx
{ src: fixture_largeScreenshot, alt: "Dashboard screenshot" }
```

## Default render

```tsx
(args) => (<div className="w-full max-w-3xl">
      <FramedImage {...args}/>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Intrinsic

```tsx
{}
```

### TallCappedAtSeventyPercentOfTheViewport

```tsx
{
    args: { src: fixture_tallScreenshot, alt: "Tall page" }
}
```

### TallInFlexColumn

```tsx
{
    args: { src: fixture_tallScreenshot, alt: "Tall page" },
    render: (args) => (<figure className="flex w-full max-w-3xl flex-col gap-1">
      <FramedImage {...args}/>
      <figcaption>Caption</figcaption>
    </figure>)
}
```

### Fill

```tsx
{
    args: { size: "fill" }
}
```

### Contain

```tsx
{
    args: { size: "contain", src: fixture_tallScreenshot, alt: "Tall page" },
    render: (args) => (<div className="flex h-64 w-96 justify-center">
      <FramedImage {...args}/>
    </div>)
}
```
