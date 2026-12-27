import type { LucideIcon } from "lucide-react";
import type { JSX, ComponentProps } from "react";
import { Command, CommandInput } from "../../command/Command.js";
import { CommandPaletteList } from "../../command/CommandPaletteList.js";
import { Kbd, KbdGroup } from "../../Kbd.js";

export interface IPaletteCommand {
  id: string;
  label: string;
  icon?: LucideIcon;
  group: string;
  keys: readonly string[];
}

export function CommandPalette({
  commands,
  query,
  activeId,
  onQueryChange,
  onActiveChange,
  onRun,
  ...props
}: ICommandPaletteProps): JSX.Element {
  const matches = commands.filter((command) => command.label.toLowerCase().includes(query.toLowerCase()));

  const groups = [...new Set(matches.map((command) => command.group))].map((heading) => ({
    key: heading,
    heading,
    items: matches.filter((command) => command.group === heading),
  }));
  return (
    <div
      data-testid="CommandPalette"
      className="w-full max-w-sm overflow-hidden rounded-sm border border-frame-edge shadow-frame"
      {...props}
    >
      <Command label="Type a command" shouldFilter={false} loop value={activeId} onValueChange={onActiveChange}>
        <CommandInput
          value={query}
          onValueChange={onQueryChange}
          readOnly={!onQueryChange}
          placeholder="Type a command"
          aria-label="Type a command"
        />
        <CommandPaletteList
          label="Commands"
          empty={<>No command matches “{query}”</>}
          groups={groups}
          getRow={(command) => ({
            value: command.id,
            disabled: !onRun,
            onSelect: () => onRun?.(command.id),
            icon: command.icon && <command.icon aria-hidden="true" />,
            children: command.label,
            shortcut:
              command.keys.length > 0 ? (
                <KbdGroup>
                  {command.keys.map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </KbdGroup>
              ) : undefined,
          })}
        />
      </Command>
    </div>
  );
}

interface ICommandPaletteProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
  commands: readonly IPaletteCommand[];
  query: string;
  activeId: string;
  onQueryChange?: (query: string) => void;
  onActiveChange?: (id: string) => void;
  onRun?: (id: string) => void;
}
