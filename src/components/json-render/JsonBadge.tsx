import { type BaseComponentProps } from "@json-render/react";
import { Badge } from "../../index.js";
import { type JsonProps } from "./catalog.js";
export const JsonBadge = ({ props }: BaseComponentProps<JsonProps<"Badge">>) => {
  // Wraps rather than being clipped when its cell is narrower than its text.
  return (
    // A grid or row stretches its children to the tallest; the wrapper takes that height so the badge keeps its own.
    <div className="flex min-w-0 max-w-full items-start">
      <Badge variant={props.variant ?? "default"} wrap>
        {props.text}
      </Badge>
    </div>
  );
};
