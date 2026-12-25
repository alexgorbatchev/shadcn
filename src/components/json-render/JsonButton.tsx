import { type BaseComponentProps } from "@json-render/react";
import { PanelBottomIcon, PanelTopIcon, RefreshCwIcon, TrashIcon } from "lucide-react";
import { Button } from "../../index.js";
import { type JsonProps } from "./catalog.js";

const ACTION_ICONS = {
  "panel-top": PanelTopIcon,
  "panel-bottom": PanelBottomIcon,
  trash: TrashIcon,
  "refresh-cw": RefreshCwIcon,
};

export const JsonButton = ({ props, emit }: BaseComponentProps<JsonProps<"Button">>) => {
  const variant = props.variant === "danger" ? "destructive" : props.variant === "secondary" ? "secondary" : "default";
  const Icon = props.icon && Object.hasOwn(ACTION_ICONS, props.icon) ? ACTION_ICONS[props.icon] : undefined;

  return (
    <Button variant={variant} disabled={props.disabled ?? false} onClick={() => emit("press")}>
      {Icon && <Icon aria-hidden="true" data-icon="inline-start" />}
      {props.label}
    </Button>
  );
};
