# KitchenSink

Try form controls, overlays, charts, tables and feedback together in the active theme.

Story: @alexgorbatchev/shadcn/components/showcase/KitchenSink
Source: src/components/stories/showcase/KitchenSink.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/showcase/KitchenSink.stories.tsx)

## Public imports

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, Alert, AlertTitle, Avatar, AvatarFallback, Badge, Button, Card, CardContent, CardHeader, Checkbox, DescriptionDetails, DescriptionList, DescriptionListItem, DescriptionTerm, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Field, FieldLabel, FieldTitle, Grid, Heading, Input, OptionSelect, PageHeader, Progress, ProgressLabel, ProgressValue, ScrollArea, SearchField, Slider, Stack, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, Textarea, ToggleGroup, ToggleGroupItem } from "@alexgorbatchev/shadcn";
import { DatePicker } from "@alexgorbatchev/shadcn/calendar";
import { AnalyticsChart } from "@alexgorbatchev/shadcn/chart";
```

## Supporting imports

```tsx
import {
  CheckIcon,
  CircleCheckIcon,
  CircleXIcon,
  EyeIcon,
  InfoIcon,
  PlayIcon,
  RotateCcwIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import { useId, useState, type ReactElement, type ReactNode } from "react";
```

## Default component

```tsx
KitchenSink
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Kitchen Sink

```tsx
{
    render: () => <KitchenSink />
}
```
