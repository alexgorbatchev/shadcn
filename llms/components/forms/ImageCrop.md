# ImageCrop

Story: @alexgorbatchev/shadcn/components/forms/ImageCrop
Source: src/components/stories/forms/ImageCrop.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/forms/ImageCrop.stories.tsx)

## Public imports

```tsx
import { ImageCrop, cropToCanvas, type Crop } from "@alexgorbatchev/shadcn/image-crop";
import { Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
import "react-image-crop/dist/ReactCrop.css";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  density?: Density;
}
```

## Default component

```tsx
ImageCrop
```

## Default args

```tsx
{ onChange: fn(), onComplete: fn() }
```

## Default render

```tsx
(args) => {
    const [crop, setCrop] = useState<Crop>({ unit: "px", x: 20, y: 20, width: 100, height: 100 });
    return (<ImageCrop {...args} crop={crop} onChange={(pixel, percent) => {
            setCrop(pixel);
            args.onChange(pixel, percent);
        }}>
        <img src={image} alt="Image to crop" width={320} height={240}/>
      </ImageCrop>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Export

```tsx
{
    render: () => {
        const [size, setSize] = useState("");
        return (<>
        <img src={image} alt="Source" width={320} height={240}/>
        <Button onClick={async (event) => {
                const source = event.currentTarget.parentElement?.querySelector("img");
                if (!source)
                    return;
                const canvas = document.createElement("canvas");
                await cropToCanvas(source, canvas, { unit: "px", x: 20, y: 20, width: 100, height: 80 });
                setSize(`${canvas.width} × ${canvas.height}`);
            }}>
          Export crop
        </Button>
        <output aria-label="Export dimensions">{size}</output>
      </>);
    }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
