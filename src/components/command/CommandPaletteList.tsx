import type { ComponentProps, ReactElement, ReactNode } from "react";
import { CommandEmpty, CommandGroup, CommandItem, CommandList, CommandShortcut } from "./Command.js";

interface ICommandPaletteListProps<Item> {
  label: string;
  className?: string;
  empty?: ReactNode;
  groups: readonly {
    key: string;
    heading: string | undefined;
    items: readonly Item[];
    footer?: ReactNode;
  }[];
  getRow: (
    item: Item,
  ) => ComponentProps<typeof CommandItem> & { value: string; icon?: ReactNode; shortcut?: ReactNode };
}

/** Renders palette rows while the caller owns search, selection and command dispatch. */
export function CommandPaletteList<Item>({
  label,
  className,
  empty,
  groups,
  getRow,
}: ICommandPaletteListProps<Item>): ReactElement {
  return (
    <CommandList label={label} className={className}>
      {empty != null && <CommandEmpty>{empty}</CommandEmpty>}
      {groups.map(({ key, heading, items, footer }) => (
        <CommandGroup key={key} heading={heading}>
          {items.map((item) => {
            const { value, children, icon, shortcut, ...props } = getRow(item);
            return (
              <CommandItem key={value} value={value} {...props}>
                {icon}
                {children}
                {shortcut != null && <CommandShortcut>{shortcut}</CommandShortcut>}
              </CommandItem>
            );
          })}
          {footer}
        </CommandGroup>
      ))}
    </CommandList>
  );
}
