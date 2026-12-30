# PrintDocument

PrintDocument is what the page prints instead of itself. Mount it anywhere on a page that can be printed: it shows nothing on screen, and `window.print()` or the browser's own print command then prints it alone, always in the light palette on white paper. Build it from `PrintSection`, whose title stays with its content; `PrintEntry`, which a page break never splits; `PrintNote`, a line between two entries; and `PrintLink`, an address written out in full. Mount one document at a time.

Story: @alexgorbatchev/shadcn/components/data-display/PrintDocument
Source: src/components/stories/data-display/PrintDocument.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/PrintDocument.stories.tsx)

## Public imports

```tsx
import { Button, PrintDocument, PrintEntry, PrintLink, PrintNote, PrintSection, Stack, Text } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { PrinterIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  title: string;
  children?: ReactNode;
  // One line under the title, such as the dates the document or the section covers.
  description?: ReactNode;
}
```

## Default component

```tsx
PrintDocument
```

## Story controls

```tsx
{ children: { control: false } }
```

## Default args

```tsx
{ title: "Conference day", description: "Thu, May 14" }
```

## Default render

```tsx
(args) => (<Stack gap="control" align="start">
      <Text>Three sessions on Thursday.</Text>
      <Button variant="outline" onClick={() => window.print()}>
        <PrinterIcon data-icon="inline-start"/>
        Print
      </Button>
      <PrintDocument {...args}>
        <PrintSection title="Morning" description="Hall A">
          <PrintEntry marker="1" lead="9:00 – 10:00 AM" title="Opening talk" trailing="Free">
            <div>12 Harbor Street</div>
            <PrintLink label="Book" href="https://example.com/opening/"/>
          </PrintEntry>
          <PrintNote>5 min walk</PrintNote>
          <PrintEntry marker="2" lead="" title="Coffee"/>
        </PrintSection>
        <PrintSection title="Later">
          <PrintEntry marker="3" title="Workshop" trailing="$20">
            <PrintLink label="Call" href="tel:+15550100"/>
          </PrintEntry>
        </PrintSection>
      </PrintDocument>
    </Stack>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### PrintsASchedule

```tsx
{}
```
