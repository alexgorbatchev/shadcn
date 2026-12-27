# NavigationMenu

Story: @alexgorbatchev/shadcn/components/navigation/NavigationMenu
Source: src/components/stories/navigation/NavigationMenu.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/NavigationMenu.stories.tsx)

## Public imports

```tsx
import { DirectionProvider, NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
import { FileIcon, SettingsIcon } from "lucide-react";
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
NavigationMenu
```

## Default args

```tsx
{ delay: 0, closeDelay: 0, className: fn(() => "font-normal") }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    render: (args) => (<NavigationMenu {...args} aria-label="Main navigation">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#components" active>
              Components
            </NavigationMenuLink>
            <NavigationMenuLink href="#themes">Themes</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="learn">
          <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#about">About</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>)
}
```

### Compact

```tsx
{
    render: (args) => (<NavigationMenu {...args} aria-label="Main navigation">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#components" active>
              Components
            </NavigationMenuLink>
            <NavigationMenuLink href="#themes">Themes</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="learn">
          <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#about">About</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>),
    globals: { density: "compact" }
}
```

### RightToLeft

```tsx
{
    render: (args) => (<NavigationMenu {...args} aria-label="Main navigation">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#components" active>
              Components
            </NavigationMenuLink>
            <NavigationMenuLink href="#themes">Themes</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="learn">
          <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#about">About</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>),
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### ControlledValue

```tsx
{
    render: function Render() {
        const [value, setValue] = useState<number | null>(null);
        return (<div className="flex flex-col items-start gap-4">
        <NavigationMenu<number> value={value} onValueChange={(nextValue) => setValue(nextValue)} delay={0} closeDelay={0} aria-label="Controlled navigation">
          <NavigationMenuList>
            <NavigationMenuItem value={1}>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#components">Components</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <output aria-label="Open navigation item">{value?.toFixed(0) ?? "Closed"}</output>
      </div>);
    }
}
```

### LinkComponent

```tsx
{
    render: (args) => (<NavigationMenu {...args} aria-label="Custom link navigation">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#navigation-documentation" active ref={linkRef} onClick={linkClick} render={<a target="_self" onClick={renderClick}/>} className={navigationMenuTriggerStyle()}>
            Documentation
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>)
}
```

### RightToLeftLinkComponent

```tsx
{
    render: (args) => (<NavigationMenu {...args} aria-label="Custom link navigation">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#navigation-documentation" active ref={linkRef} onClick={linkClick} render={<a target="_self" onClick={renderClick}/>} className={navigationMenuTriggerStyle()}>
            Documentation
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>),
    decorators: RightToLeft.decorators
}
```

### RightToLeftCompact

```tsx
{
    render: (args) => (<NavigationMenu {...args} aria-label="Main navigation">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#components" active>
              Components
            </NavigationMenuLink>
            <NavigationMenuLink href="#themes">Themes</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="learn">
          <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#about">About</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>),
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ],
    globals: { density: "compact" }
}
```

### WithIcons

```tsx
{
    render: function Render(args) {
        const [destination, setDestination] = useState("No destination");
        return (<div className="flex flex-col items-start gap-4">
        <NavigationMenu {...args} aria-label="Workspace navigation">
          <NavigationMenuList>
            <NavigationMenuItem value="workspace">
              <NavigationMenuTrigger>Workspace</NavigationMenuTrigger>
              <NavigationMenuContent className="w-64">
                <NavigationMenuLink href="#navigation-files" target="_self" closeOnClick onClick={() => setDestination("Files")}>
                  <FileIcon aria-hidden="true"/>
                  Files
                </NavigationMenuLink>
                <NavigationMenuLink href="#navigation-settings" target="_self" closeOnClick onClick={() => setDestination("Settings")}>
                  <SettingsIcon aria-hidden="true"/>
                  Settings
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <output aria-label="Navigation destination">{destination}</output>
      </div>);
    }
}
```

### RightToLeftWithIcons

```tsx
{
    render: function Render(args) {
        const [destination, setDestination] = useState("No destination");
        return (<div className="flex flex-col items-start gap-4">
        <NavigationMenu {...args} aria-label="Workspace navigation">
          <NavigationMenuList>
            <NavigationMenuItem value="workspace">
              <NavigationMenuTrigger>Workspace</NavigationMenuTrigger>
              <NavigationMenuContent className="w-64">
                <NavigationMenuLink href="#navigation-files" target="_self" closeOnClick onClick={() => setDestination("Files")}>
                  <FileIcon aria-hidden="true"/>
                  Files
                </NavigationMenuLink>
                <NavigationMenuLink href="#navigation-settings" target="_self" closeOnClick onClick={() => setDestination("Settings")}>
                  <SettingsIcon aria-hidden="true"/>
                  Settings
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <output aria-label="Navigation destination">{destination}</output>
      </div>);
    },
    decorators: RightToLeft.decorators
}
```

### CancelOpening

```tsx
{
    render: (args) => (<NavigationMenu {...args} aria-label="Main navigation">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#components" active>
              Components
            </NavigationMenuLink>
            <NavigationMenuLink href="#themes">Themes</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="learn">
          <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#about">About</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>),
    args: { onValueChange: (_value, details) => details.cancel() }
}
```

### CancelClosing

```tsx
{
    render: (args) => (<NavigationMenu {...args} aria-label="Main navigation">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#components" active>
              Components
            </NavigationMenuLink>
            <NavigationMenuLink href="#themes">Themes</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="learn">
          <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#about">About</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>),
    args: {
        onValueChange: (value, details) => {
            if (value === null)
                details.cancel();
        },
    }
}
```

### DefaultOpen

```tsx
{
    render: (args) => (<NavigationMenu {...args} aria-label="Main navigation">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#components" active>
              Components
            </NavigationMenuLink>
            <NavigationMenuLink href="#themes">Themes</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="learn">
          <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#about">About</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>),
    args: { defaultValue: "products" }
}
```
