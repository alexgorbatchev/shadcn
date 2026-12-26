# ImageCrop

Story: @alexgorbatchev/shadcn/components/forms/ImageCrop
Source: src/components/stories/forms/ImageCrop.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/ImageCrop.stories.tsx)

## Public imports

```tsx
import { ImageCrop, cropToCanvas, convertToPercentCrop, type Crop, type PixelCrop } from "@alexgorbatchev/shadcn/image-crop";
import { Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { FileOutputIcon } from "lucide-react";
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
    render: (args) => {
        const [size, setSize] = useState("");
        return (<div className="flex flex-col items-start gap-3">
        <div role="img" aria-label="Fixed 100 by 80 pixel crop of the source image" className="max-w-full">
          <div inert>
            <ImageCrop {...args} disabled crop={convertToPercentCrop(exportSelection, 320, 240)}>
              <img src={image} alt="" width={320} height={240}/>
            </ImageCrop>
          </div>
        </div>
        <Button onClick={async () => {
                setSize("");
                // Use the original image's pixels even when the preview shrinks to fit a phone.
                const source = new Image();
                source.src = image;
                await source.decode();
                const canvas = document.createElement("canvas");
                await cropToCanvas(source, canvas, exportSelection);
                setSize(`${canvas.width} × ${canvas.height}`);
            }}>
          <FileOutputIcon data-icon="inline-start"/>
          Export crop
        </Button>
        <output aria-label="Export dimensions">{size ? `Export dimensions: ${size}` : ""}</output>
      </div>);
    }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
