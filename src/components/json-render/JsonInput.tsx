import { useId } from "react";
import { type BaseComponentProps } from "@json-render/react";
import { Input } from "../../index.js";
import { type JsonProps } from "./catalog.js";
import { JsonFieldLabel, JsonFieldMessage, JsonFieldValue } from "./JsonForm.js";
import { useJsonStringField } from "./useJsonStringField.js";
export const JsonInput = ({ props, bindings, emit }: BaseComponentProps<JsonProps<"Input">>) => {
  const id = useId();
  const { field, value, setValue, validateAt } = useJsonStringField(props, bindings?.value, "blur");
  if (field.mode === "values") return <JsonFieldValue field={field} text={value} />;

  return (
    <div className="w-full space-y-2">
      <JsonFieldLabel field={field} htmlFor={id} />
      <Input
        id={id}
        name={props.name ?? undefined}
        type={props.type ?? "text"}
        placeholder={props.placeholder ?? ""}
        value={value}
        disabled={field.mode === "locked"}
        {...field.controlProps}
        onChange={(e) => {
          setValue(e.target.value);
          validateAt("change");
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") emit("submit");
        }}
        onFocus={() => emit("focus")}
        onBlur={() => {
          validateAt("blur");
          emit("blur");
        }}
      />
      <JsonFieldMessage field={field} />
    </div>
  );
};
