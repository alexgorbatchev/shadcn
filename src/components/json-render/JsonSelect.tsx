import { useId } from "react";
import { type BaseComponentProps } from "@json-render/react";
import { Select } from "../../index.js";
import { SelectContent } from "../../index.js";
import { SelectItem } from "../../index.js";
import { SelectTrigger } from "../../index.js";
import { SelectValue } from "../../index.js";
import { type JsonProps } from "./catalog.js";
import { JsonFieldLabel, JsonFieldMessage, JsonFieldValue } from "./JsonForm.js";
import { useJsonStringField } from "./useJsonStringField.js";
export const JsonSelect = ({ props, bindings, emit }: BaseComponentProps<JsonProps<"Select">>) => {
  const id = useId();
  const rawOptions = props.options ?? [];
  const options = rawOptions.map((opt) => (typeof opt === "string" ? opt : String(opt ?? "")));
  const { field, value, setValue, validateAt } = useJsonStringField(props, bindings?.value, "change");
  if (field.mode === "values") return <JsonFieldValue field={field} text={value} />;

  return (
    <div className="space-y-2">
      <JsonFieldLabel field={field} htmlFor={id} />
      <Select
        value={value}
        disabled={field.mode === "locked"}
        onValueChange={(v) => {
          setValue(v ?? "");
          validateAt("change");
          emit("change");
        }}
      >
        <SelectTrigger id={id} className="w-full" {...field.controlProps}>
          <SelectValue placeholder={props.placeholder ?? "Select..."} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt, idx) => (
            <SelectItem key={`${idx}-${opt}`} value={opt || `option-${idx}`}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <JsonFieldMessage field={field} />
    </div>
  );
};
