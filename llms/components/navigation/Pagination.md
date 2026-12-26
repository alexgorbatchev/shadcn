# Pagination

Story: @alexgorbatchev/shadcn/components/navigation/Pagination
Source: src/components/stories/navigation/Pagination.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/Pagination.stories.tsx)

## Public imports

```tsx
import { Field, FieldLabel, Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue, Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type MouseEvent } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
}
```

## Default component

```tsx
Pagination
```

## Story controls

```tsx
{ density: { control: "select", options: ["compact", "comfortable"] } }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    render: function Render(args) {
        const [page, setPage] = useState(1);
        return (<div>
        <Pagination {...args}>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href={`#page-${page === 1 ? page : page - 1}`} aria-disabled={page === 1} data-disabled={page === 1 ? "" : undefined} tabIndex={page === 1 ? -1 : undefined} onClick={(event) => {
                event.preventDefault();
                if (page !== 1)
                    setPage(page - 1);
            }}/>
            </PaginationItem>
            {[1, 2, 3].map((number) => (<PaginationItem key={number}>
                <PaginationLink href={`#page-${number}`} isActive={page === number} onClick={(event) => {
                    event.preventDefault();
                    setPage(number);
                }}>
                  {number}
                </PaginationLink>
              </PaginationItem>))}
            <PaginationItem>
              <PaginationNext href={`#page-${page === 3 ? page : page + 1}`} aria-disabled={page === 3} data-disabled={page === 3 ? "" : undefined} tabIndex={page === 3 ? -1 : undefined} onClick={(event) => {
                event.preventDefault();
                if (page !== 3)
                    setPage(page + 1);
            }}/>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
        <output aria-label="Current page" className="mt-2 block text-center text-sm text-muted-foreground">
          Page {page} of 3
        </output>
      </div>);
    }
}
```

### Compact

```tsx
{
    render: function Render(args) {
        const [page, setPage] = useState(1);
        return (<div>
        <Pagination {...args}>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href={`#page-${page === 1 ? page : page - 1}`} aria-disabled={page === 1} data-disabled={page === 1 ? "" : undefined} tabIndex={page === 1 ? -1 : undefined} onClick={(event) => {
                event.preventDefault();
                if (page !== 1)
                    setPage(page - 1);
            }}/>
            </PaginationItem>
            {[1, 2, 3].map((number) => (<PaginationItem key={number}>
                <PaginationLink href={`#page-${number}`} isActive={page === number} onClick={(event) => {
                    event.preventDefault();
                    setPage(number);
                }}>
                  {number}
                </PaginationLink>
              </PaginationItem>))}
            <PaginationItem>
              <PaginationNext href={`#page-${page === 3 ? page : page + 1}`} aria-disabled={page === 3} data-disabled={page === 3 ? "" : undefined} tabIndex={page === 3 ? -1 : undefined} onClick={(event) => {
                event.preventDefault();
                if (page !== 3)
                    setPage(page + 1);
            }}/>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
        <output aria-label="Current page" className="mt-2 block text-center text-sm text-muted-foreground">
          Page {page} of 3
        </output>
      </div>);
    },
    args: { density: "compact" }
}
```

### Simple

```tsx
{
    render: () => (<Pagination>
      <PaginationContent>
        {[1, 2, 3].map((page) => (<PaginationItem key={page}>
            <PaginationLink href={`#page-${page}`} isActive={page === 2} onClick={(event) => event.preventDefault()}>
              {page}
            </PaginationLink>
          </PaginationItem>))}
      </PaginationContent>
    </Pagination>)
}
```

### WithRowsPerPage

```tsx
{
    render: () => (<div className="flex items-center gap-4">
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor="rows-per-page">Rows per page</FieldLabel>
        <Select defaultValue="25">
          <SelectTrigger id="rows-per-page" className="w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#previous" onClick={onPageLink}/>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#next" onClick={onPageLink}/>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>)
}
```

### RightToLeft

```tsx
{
    render: function Render(args) {
        const [page, setPage] = useState(1);
        return (<div>
        <Pagination {...args}>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href={`#page-${page === 1 ? page : page - 1}`} aria-disabled={page === 1} data-disabled={page === 1 ? "" : undefined} tabIndex={page === 1 ? -1 : undefined} onClick={(event) => {
                event.preventDefault();
                if (page !== 1)
                    setPage(page - 1);
            }}/>
            </PaginationItem>
            {[1, 2, 3].map((number) => (<PaginationItem key={number}>
                <PaginationLink href={`#page-${number}`} isActive={page === number} onClick={(event) => {
                    event.preventDefault();
                    setPage(number);
                }}>
                  {number}
                </PaginationLink>
              </PaginationItem>))}
            <PaginationItem>
              <PaginationNext href={`#page-${page === 3 ? page : page + 1}`} aria-disabled={page === 3} data-disabled={page === 3 ? "" : undefined} tabIndex={page === 3 ? -1 : undefined} onClick={(event) => {
                event.preventDefault();
                if (page !== 3)
                    setPage(page + 1);
            }}/>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
        <output aria-label="Current page" className="mt-2 block text-center text-sm text-muted-foreground">
          Page {page} of 3
        </output>
      </div>);
    },
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
        <div dir="ltr">
          <Pagination aria-label="LTR reference">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#previous" aria-label="Previous LTR" onClick={(event) => event.preventDefault()}/>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#next" aria-label="Next LTR" onClick={(event) => event.preventDefault()}/>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>),
    ]
}
```
