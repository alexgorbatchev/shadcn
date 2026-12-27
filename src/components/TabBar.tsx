import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";
import { AnalyticsLink } from "./analytics/AnalyticsLink.js";
import { Badge } from "./Badge.js";

type TabBarItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  /** The page the person is on. */
  active?: boolean;
  /** A count shown on the tab, such as items that need attention; nothing is shown for 0. */
  badge?: number;
} & (
  | { href: string; render?: never }
  | {
      href?: never;
      /** A router link element, such as `<Link to="/settings" />`; it owns the destination and navigation. */
      render: ReactElement;
    }
);

type TabBarProps = Omit<ComponentProps<"nav">, "children" | "aria-label"> &
  IDensityProps & {
    /** The navigation's accessible name, such as "Main". */
    label: string;
    items: readonly TabBarItem[];
    /** Keep the bar at the bottom of the window while the page scrolls under it. */
    sticky?: boolean;
  };

const TAB_CLASS_NAME =
  "relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 px-0.5 py-1.5 text-xs text-muted-foreground outline-hidden transition-colors ring-inset ring-focus hover:text-foreground focus-visible:ring-(length:--focus-line) data-active:font-medium data-active:text-primary [&_svg]:size-5 [&_svg]:shrink-0";
const BAR_CLASS_NAME =
  "grid shrink-0 auto-cols-[minmax(0,1fr)] grid-flow-col border-t border-border bg-background pb-[env(safe-area-inset-bottom)]";

function hasBadge(count: number | undefined): count is number {
  return count !== undefined && count > 0;
}

function TabBadge({ count }: { count: number }): ReactElement {
  return (
    <Badge data-slot="tab-bar-badge" className="absolute top-1 start-[calc(50%+0.75rem)] min-w-5 px-1">
      {count}
    </Badge>
  );
}

type TabLinkProps = {
  item: TabBarItem;
  /** The component reported to analytics. */
  component: string;
};

function TabLink({ item, component }: TabLinkProps): ReactElement {
  return (
    <AnalyticsLink
      component={component}
      render={item.render}
      // Omit unset keys: a router link computes its own href and active state.
      {...(item.href === undefined ? {} : { href: item.href })}
      {...(item.active ? { "aria-current": "page" } : {})}
      data-active={item.active ? "" : undefined}
      className={TAB_CLASS_NAME}
    >
      <span className="flex h-5 shrink-0 items-center" aria-hidden="true">
        {item.icon}
      </span>
      <span className="max-w-full truncate">{item.label}</span>
      {hasBadge(item.badge) && <TabBadge count={item.badge} />}
    </AnalyticsLink>
  );
}

/**
 * The bar of an app's few main pages at the bottom of the screen, each an icon above its name, with the current page
 * marked. It keeps clear of a phone's home indicator, and on a wide screen its tabs stay together in the middle. An app
 * with a sidebar takes `AppShell` with `tabs`, which shows this bar on phones only.
 */
function TabBar({ label, items, sticky = false, density, className, ...props }: TabBarProps): ReactElement {
  return (
    <nav
      aria-label={label}
      data-slot="tab-bar"
      data-density={density}
      data-scroll="none"
      className={cn(
        BAR_CLASS_NAME,
        "auto-cols-[minmax(0,12rem)] justify-center",
        sticky && "sticky bottom-0 z-20",
        className,
      )}
      {...props}
    >
      {items.map((item) => (
        <TabLink key={item.id} component="TabBar" item={item} />
      ))}
    </nav>
  );
}

export { BAR_CLASS_NAME, hasBadge, TAB_CLASS_NAME, TabBadge, TabBar, TabLink };
export type { TabBarItem, TabBarProps };
