"use client";

import type { ReactElement } from "react";
import { CommandIcon } from "lucide-react";
import { formatShortcut } from "../command-core/formatShortcut.js";
import type { IDensityProps } from "../../density/types.js";
import { Kbd, KbdGroup } from "../Kbd.js";
import { useCommand } from "./hooks/useCommand.js";
import { useCommandRegistry } from "./hooks/useCommandRegistry.js";

interface IShortcutKeysProps extends IDensityProps {
  /** A shortcut as commands write it, such as `Mod+K`. */
  shortcut: string;
  /**
   * Hides the keys from assistive technology, for a control that names them with `aria-keyshortcuts` so that they stay
   * out of its name.
   */
  isDecorative?: boolean;
}

/** A shortcut as keycaps, named for the person's keyboard. */
export function ShortcutKeys({ shortcut, isDecorative = false, density }: IShortcutKeysProps): ReactElement {
  const { platform } = useCommandRegistry();
  const { steps, text } = formatShortcut(shortcut, platform);
  return (
    <KbdGroup
      density={density}
      // Keys read left to right in every language.
      dir="ltr"
      {...(isDecorative ? { "aria-hidden": true } : { role: "img", "aria-label": text })}
    >
      {steps.map((keys, index) => (
        <span key={index} aria-hidden className="inline-flex items-center gap-1">
          {index > 0 && <span className="text-xs font-normal text-muted-foreground">then</span>}
          {keys.map((key) => (
            // JetBrains Mono has no ⌘, and the fallback font draws it at another size and weight.
            <Kbd key={key}>{key === "⌘" ? <CommandIcon /> : key}</Kbd>
          ))}
        </span>
      ))}
    </KbdGroup>
  );
}

type ShortcutHintProps = Omit<IShortcutKeysProps, "shortcut"> & { commandId: string };

/** The keys that run a command now, or nothing when it has none. */
export function ShortcutHint({ commandId, ...props }: ShortcutHintProps): ReactElement | null {
  const [shortcut] = useCommand(commandId)?.activeShortcuts ?? [];
  return shortcut === undefined ? null : <ShortcutKeys shortcut={shortcut} {...props} />;
}
