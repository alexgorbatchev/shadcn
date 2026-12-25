# LayoutGuard

ThemeProvider installs LayoutGuard in development. Mark a surface with data-layout-boundary="" to check both axes, or "x" / "y" for one axis. collectLayoutViolations(root, tolerance = 1) returns elements, edges, pixel overflow, and diagnostic messages for browser assertions. Checks include text ranges and clipped controls. Native scroll viewports permit displacement on their scrolling axes. Hidden/inert content and screen-reader labels are excluded; ellipsis text is allowed. Use data-layout-exclude="reason" only for intentional escape such as an edge-mounted resize rail. Portals are independent: mark their own surfaces. Finite layout animations settle before development errors; production installs no observer. Check every meaningful interaction state in tests. Axis-aligned DOM geometry does not measure shadows, pseudo-elements, or painted SVG paths.

Story: @alexgorbatchev/shadcn/components/providers/LayoutGuard
Source: src/components/stories/providers/LayoutGuard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/providers/LayoutGuard.stories.tsx)

## Public imports

```tsx
import { LayoutGuard } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Defaults to the current document, including its portals. Supply an iframe's document to observe it instead.
  ownerDocument?: Document;
}
```

## Default component

```tsx
LayoutGuard
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### LayoutGuardExample

```tsx
{
    render: () => (<section data-layout-boundary="" aria-label="Contained panel" className="w-64 border p-4">
      <LayoutGuard />
      <h2>Contained panel</h2>
      <div className="h-24 overflow-x-hidden overflow-y-auto" role="region" aria-label="Scrollable items">
        {Array.from({ length: 20 }, (_, index) => (<p key={index}>Item {index + 1}</p>))}
      </div>
    </section>)
}
```
