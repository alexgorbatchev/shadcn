# AspectRatio

Story: @alexgorbatchev/shadcn/components/layout/AspectRatio
Source: src/components/stories/layout/AspectRatio.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/layout/AspectRatio.stories.tsx)

## Public imports

```tsx
import { AspectRatio } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  ratio: number;
}
```

## Default component

```tsx
AspectRatio
```

## Default args

```tsx
{ ratio: 16 / 9 }
```

## Default render

```tsx
(args) => (<div className="w-80">
      <AspectRatio {...args} aria-label="Preview frame">
        <img src={fixture_avatarImage} alt="Media preview" className="absolute inset-0 size-full object-cover"/>
      </AspectRatio>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Widescreen

```tsx
{}
```

### Square

```tsx
{
    args: { ratio: 1 }
}
```

### Portrait

```tsx
{
    args: { ratio: 9 / 16 }
}
```

### RightToLeft

```tsx
{
    args: { ratio: 16 / 9, dir: "rtl" }
}
```
