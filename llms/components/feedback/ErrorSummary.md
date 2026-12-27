# ErrorSummary

Story: @alexgorbatchev/shadcn/components/feedback/ErrorSummary
Source: src/components/stories/feedback/ErrorSummary.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/feedback/ErrorSummary.stories.tsx)

## Public imports

```tsx
import { ErrorSummary, ErrorSummaryItem } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Names what is missing, such as "3 answers needed".
  title: ReactNode;
  appearance?: "outline" | "tint" | "solid" | null;
  density?: Density;
  // The heading level of the title within the page.
  headingLevel?: 2 | 3 | 4;
}
```

## Default component

```tsx
ErrorSummary
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        title: "2 answers needed",
        children: (<>
        <ErrorSummaryItem onSelect={goToDescription}>
          Describe the company in one sentence: Describe the company
        </ErrorSummaryItem>
        <ErrorSummaryItem onSelect={goToDeadline}>Launch deadline: Enter a deadline</ErrorSummaryItem>
      </>),
    }
}
```

### NestedHeading

```tsx
{
    args: { ...Default.args, headingLevel: 3 }
}
```
