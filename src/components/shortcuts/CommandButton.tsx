"use client";

import type { ComponentProps, ReactElement } from "react";
import { Button } from "../Button.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "../Tooltip.js";
import { getAriaShortcuts } from "./getAriaShortcuts.js";
import { useCommand } from "./hooks/useCommand.js";
import { useCommandContext } from "./hooks/useCommandContext.js";
import { ShortcutKeys } from "./ShortcutHint.js";

type CommandButtonProps = Omit<ComponentProps<typeof Button>, "onClick" | "disabledReason"> & {
  commandId: string;
  /** Where the keys show: beside the label, in a tooltip with the command's name, or nowhere. */
  hint?: "inline" | "tooltip" | "none";
};

/**
 * A button that runs a command. The command supplies its icon, name, keys and the reason it cannot run; children replace
 * the icon and name people see. It is not shown while the command is not offered.
 */
export function CommandButton({ commandId, hint, children, size, ...props }: CommandButtonProps): ReactElement | null {
  const { commands, renderIcon } = useCommandContext();
  const entry = useCommand(commandId);
  if (!entry) return null;
  const isIcon = size?.startsWith("icon") ?? false;
  const place = hint ?? (isIcon ? "tooltip" : "inline");
  const [shortcut] = entry.activeShortcuts;
  const icon = renderIcon?.(entry);
  const name = (
    <>
      {icon && (
        <span data-icon="inline-start" className="inline-flex">
          {icon}
        </span>
      )}
      {entry.label}
    </>
  );
  const button = (
    <Button
      size={size}
      aria-label={isIcon ? entry.label : undefined}
      aria-keyshortcuts={getAriaShortcuts(entry, commands.platform)}
      {...props}
      disabledReason={entry.disabledReason}
      onClick={() => void commands.run(commandId, "button")}
    >
      {children ?? (isIcon && icon ? icon : name)}
      {place === "inline" && shortcut !== undefined && <ShortcutKeys shortcut={shortcut} isDecorative />}
    </Button>
  );
  if (place !== "tooltip" || entry.disabledReason) return button;
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>
        {entry.label}
        {shortcut !== undefined && <ShortcutKeys shortcut={shortcut} isDecorative />}
      </TooltipContent>
    </Tooltip>
  );
}
