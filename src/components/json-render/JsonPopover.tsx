import { type BaseComponentProps } from "@json-render/react";
import { ChevronDownIcon, MessageSquareTextIcon } from "lucide-react";
import { Button } from "../../index.js";
import { Popover as PopoverPrimitive } from "../../index.js";
import { PopoverContent } from "../../index.js";
import { PopoverTrigger } from "../../index.js";
import { type JsonProps } from "./catalog.js";
export const JsonPopover = ({ props }: BaseComponentProps<JsonProps<"Popover">>) => {
  return (
    <PopoverPrimitive>
      <PopoverTrigger render={<Button variant="outline" />}>
        <MessageSquareTextIcon aria-hidden="true" data-icon="inline-start" />
        {props.trigger}
        <ChevronDownIcon data-icon="inline-end" aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <p className="text-sm">{props.content}</p>
      </PopoverContent>
    </PopoverPrimitive>
  );
};
