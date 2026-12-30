# AppShell

Story: @alexgorbatchev/shadcn/components/layout/AppShell
Source: src/components/stories/layout/AppShell.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/AppShell.stories.tsx)

## Public imports

```tsx
import { AnalyticsProvider } from "@alexgorbatchev/shadcn/analytics";
import { AccountMenu, AppShell, AppShellDock, AppShellHeader, AppShellStickyColumn, Button, Grid, PageHeader, Stack, StatCard, Text, WorkspaceSwitcher } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { ActivityIcon, HomeIcon, MapIcon, PlayIcon, SearchIcon, SettingsIcon } from "lucide-react";
import { useState } from "react";
```

## React example

```tsx
import { PageHeader, StatCard, AppShell } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <AppShell
      brand="Acme"
      height={480}
      header="Workspace"
      sidebarFooter="Your account"
      footer="All changes saved"
      navigation={[
        { id: "overview", label: "Overview", href: "#overview", active: true },
        { id: "settings", label: "Settings", href: "#settings" },
      ]}
    >
      <PageHeader title="Overview" description="Your workspace at a glance." />
      <StatCard label="Projects" value={24} />
      <p>Workspace content.</p>
    </AppShell>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  brand: ReactNode;
  children: ReactNode;
  navigation: AppShellNavigation;
  content?: AppShellContent;
  defaultSidebarOpen?: boolean;
  density?: Density;
  footer?: ReactNode;
  header?: ReactNode;
  // The shell's height, by default the whole window (`100dvh`). A shell as tall as the window shrinks to the space above
  // the on-screen keyboard while it is open.
  height?: Property.Height<string | number>;
  label?: string;
  // Shown at the end of the More sheet, after its destinations, such as appearance settings.
  moreContent?: ReactNode;
  // The last tab's name and the title of its sheet.
  moreLabel?: string;
  // Preserve and restore scroll position inside the shell's scroll viewport across browser Back/Forward navigations,
  // and reset to the top on forward navigations. Defaults to `true` when `content` is `"scroll"`.
  restoreScroll?: boolean;
  sidebarFooter?: ReactNode;
  // The ids of the destinations that narrow screens show as a tab bar at the bottom, in this order. Every other
  // destination moves under a last tab, `moreLabel`, which opens a sheet listing them with their descriptions, then
  // `moreContent`; it carries the sum of their badges. Narrow screens then have no sidebar toggle, and show the top bar
  // only for a `header`.
  tabs?: readonly string[];
  // Show the top bar with the sidebar toggle and `header` on every screen size (the default). With `false`, wide
  // screens drop the top bar and show the sidebar toggle at the end of the sidebar footer, after `sidebarFooter`;
  // narrow screens keep the top bar, because its toggle is the only way to open the navigation sheet there, unless
  // `tabs` replaces the sheet.
  topBar?: boolean;
}
```

## Default component

```tsx
AppShell
```

## Default args

```tsx
{
    brand: "Acme",
    height: 480,
    header: "Workspace",
    sidebarFooter: "Your account",
    footer: "All changes saved",
    navigation: [
        { id: "overview", label: "Overview", href: "#overview", active: true },
        { id: "settings", label: "Settings", href: "#settings" },
    ],
    children: (<>
        <PageHeader title="Overview" description="Your workspace at a glance."/>
        <StatCard label="Projects" value={24}/>
        <p>Workspace content.</p>
      </>),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### WorkspaceHeader

```tsx
{
    args: {
        header: (<WorkspaceSwitcher label="Switch workspace" workspaces={[
                { value: "personal", label: "Personal" },
                { value: "team", label: "Team" },
            ]}/>),
    }
}
```

### Scrolling

```tsx
{
    args: {
        sidebarFooter: undefined,
        footer: undefined,
        children: (<>
        {Array.from({ length: 30 }, (_, i) => (<p key={i}>Project {i + 1}</p>))}
      </>),
    }
}
```

### RouterLinks

```tsx
{
    render: function RouterExample(args) {
        const [route, setRoute] = useState("/plans");
        const titles = [
            { id: "plans", label: "Plans" },
            { id: "settings", label: "Settings" },
        ];
        const onNavigate = (destination: string): void => {
            navigate(destination);
            setRoute(destination);
        };
        return (<AppShell {...args} navigation={[
                ...titles.map(({ id, label }) => ({
                    id,
                    label,
                    render: <ClientRouterLink to={`/${id}`} onNavigate={onNavigate}/>,
                    active: route === `/${id}`,
                })),
                { id: "help", label: "Help", href: "#help" },
            ]}>
        {route === "/plans" ? (<>
            <PageHeader title="Plans" description="Review the plans for your workspace."/>
            <StatCard label="Projects" value={24}/>
          </>) : (<PageHeader title="Settings" description="Manage your workspace preferences."/>)}
      </AppShell>);
    },
    decorators: [
        (Story) => (<AnalyticsProvider enabled transport={{ track: trackNavigation }}>
        <Story />
      </AnalyticsProvider>),
    ]
}
```

### FillContent

```tsx
{
    args: {
        content: "fill",
        footer: undefined,
        children: (<Stack height="full" render={<section aria-label="Workspace canvas"/>}>
        <Text>Full-height content owns its own scrolling.</Text>
      </Stack>),
    }
}
```

### Dock

```tsx
{
    args: {
        footer: undefined,
        children: (<Stack grow gap="section">
        <PageHeader title="Saturday" description="One ten-minute recording."/>
        <Text>08:12 Conversation</Text>
        <AppShellDock aria-label="Player">
          <Stack align="start" gap="control">
            <Button size="sm">
              <PlayIcon data-icon="inline-start"/>
              Play
            </Button>
            <Text tabular>
              Playback time <bdi>08:12</bdi>
            </Text>
          </Stack>
        </AppShellDock>
      </Stack>),
    }
}
```

### StickyColumn

```tsx
{
    args: {
        footer: undefined,
        children: (<Stack grow gap="section">
        <Grid columns={2} gap="section" align="start">
          <AppShellStickyColumn data-testid="AppShell--column">
            {Array.from({ length: 30 }, (_, index) => (<Text key={index}>Recording {index + 1}</Text>))}
          </AppShellStickyColumn>
          <Stack>
            {Array.from({ length: 60 }, (_, index) => (<Text key={index}>Transcript line {index + 1}</Text>))}
          </Stack>
        </Grid>
        <AppShellDock aria-label="Player">
          <Button size="sm">
            <PlayIcon data-icon="inline-start"/>
            Play
          </Button>
        </AppShellDock>
      </Stack>),
    }
}
```

### WithoutTopBar

```tsx
{
    args: {
        topBar: false,
        header: undefined,
        sidebarFooter: <AccountMenu name="Sam Rivera" onAction={fn()}/>,
    }
}
```

### WithoutTopBarOnPhone

```tsx
{
    args: { topBar: false, header: undefined },
    globals: { viewport: { value: "phone", isRotated: false } }
}
```

### PageHeaderOnPhone

```tsx
{
    args: {
        topBar: false,
        header: <AccountMenu name="Sam Rivera" onAction={fn()}/>,
        sidebarFooter: <AccountMenu name="Sam Rivera" onAction={fn()}/>,
        children: (<>
        <AppShellHeader>
          <Text weight="semibold" truncate>
            A lakeside evening with a very long name
          </Text>
          <Button variant="outline" size="sm">
            <MapIcon data-icon="inline-start"/>
            Plan
          </Button>
        </AppShellHeader>
        <Text>Start with an early dinner by the water.</Text>
      </>),
    },
    globals: { viewport: { value: "phone", isRotated: false }, density: "touch" }
}
```

### GroupedNavigation

```tsx
{
    args: { navigation: groupedNavigation, topBar: false, header: undefined, tabs: ["home", "search"] }
}
```

### PhoneTabs

```tsx
{
    args: {
        navigation: groupedNavigation,
        topBar: false,
        header: undefined,
        footer: undefined,
        tabs: ["home", "search"],
        moreContent: <Text>Appearance</Text>,
    },
    globals: { viewport: { value: "phone", isRotated: false } }
}
```

### PhoneTabsOnHiddenDestination

```tsx
{
    args: {
        navigation: [
            { id: "home", label: "Home", href: "#home", icon: <HomeIcon /> },
            { id: "settings", label: "Settings", href: "#settings", active: true },
        ],
        topBar: false,
        header: "Settings",
        children: <PageHeader title="Workspace settings" description="Manage your workspace preferences."/>,
        tabs: ["home"],
    },
    globals: { viewport: { value: "phone", isRotated: false } }
}
```
