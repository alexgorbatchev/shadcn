"use client";

import type { ReactElement } from "react";
import {
  ArrowBigUpIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowRightToLineIcon,
  ArrowUpIcon,
  ChevronUpIcon,
  CommandIcon,
  CornerDownLeftIcon,
  DeleteIcon,
  OptionIcon,
  type LucideIcon,
} from "lucide-react";
import { formatShortcut } from "../command-core/formatShortcut.js";
import type { IDensityProps } from "../../density/types.js";
import { Kbd, KbdGroup } from "../Kbd.js";
import { useCommand } from "./hooks/useCommand.js";
import { useCommandRegistry } from "./hooks/useCommandRegistry.js";

/** Drawn, because the interface fonts lack most of these signs and fallback fonts draw them at other sizes and weights. */
const KEY_ICONS: Readonly<Record<string, LucideIcon>> = {
  "⌘": CommandIcon,
  "⌥": OptionIcon,
  "⇧": ArrowBigUpIcon,
  "⌃": ChevronUpIcon,
  "⌫": DeleteIcon,
  "↵": CornerDownLeftIcon,
  "⇥": ArrowRightToLineIcon,
  "↑": ArrowUpIcon,
  "↓": ArrowDownIcon,
  "←": ArrowLeftIcon,
  "→": ArrowRightIcon,
};

/** A key's sign as an icon, or its name with its capitals centred in the keycap, level with the label beside it. */
function KeyName({ name }: { name: string }): ReactElement {
  const Icon = KEY_ICONS[name];
  return Icon ? <Icon /> : <span className="text-trim-cap">{name}</span>;
}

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
          {index > 0 && <span className="font-sans text-xs font-normal text-muted-foreground">then</span>}
          {keys.map((key) => (
            <Kbd key={key}>
              <KeyName name={key} />
            </Kbd>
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
