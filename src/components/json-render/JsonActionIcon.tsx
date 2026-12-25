import { PanelBottomIcon, PanelTopIcon, PinIcon, RefreshCwIcon, TrashIcon } from "lucide-react";
import type { JsonProps } from "./catalog.js";

const ACTION_ICONS = {
  "panel-top": PanelTopIcon,
  "panel-bottom": PanelBottomIcon,
  trash: TrashIcon,
  pin: PinIcon,
  "refresh-cw": RefreshCwIcon,
};

export function JsonActionIcon({ name }: { name: JsonProps<"Button">["icon"] }) {
  if (!name || !Object.hasOwn(ACTION_ICONS, name)) return null;
  const Icon = ACTION_ICONS[name];
  return <Icon aria-hidden="true" data-icon="inline-start" />;
}
