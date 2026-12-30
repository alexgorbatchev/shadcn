import { type BaseComponentProps } from "@json-render/react";
import { Avatar as AvatarPrimitive } from "../../index.js";
import { AvatarImage } from "../../index.js";
import { AvatarFallback } from "../../index.js";
import { getInitials } from "../../utils/getInitials.js";
import { type JsonProps } from "./catalog.js";
export const JsonAvatar = ({ props }: BaseComponentProps<JsonProps<"Avatar">>) => {
  const name = props.name || "?";
  const sizeClass = props.size === "lg" ? "h-12 w-12" : props.size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <AvatarPrimitive className={sizeClass}>
      {props.src && <AvatarImage src={props.src} alt={name} />}
      <AvatarFallback>{getInitials(name)}</AvatarFallback>
    </AvatarPrimitive>
  );
};
