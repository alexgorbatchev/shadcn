import { useId } from "react";
import { type BaseComponentProps } from "@json-render/react";
import { Textarea } from "../../index.js";
import { type JsonProps } from "./catalog.js";
import { JsonFieldLabel, JsonFieldMessage, JsonFieldValue } from "./JsonForm.js";
import { useJsonStringField } from "./useJsonStringField.js";
export const JsonTextarea = ({ props, bindings }: BaseComponentProps<JsonProps<"Textarea">>) => {
  const id = useId();
  const { field, value, setValue, validateAt } = useJsonStringField(props, bindings?.value, "blur");
  if (field.mode === "values") return <JsonFieldValue field={field} text={value} />;

  return (
    <div className="w-full space-y-2">
      <JsonFieldLabel field={field} htmlFor={id} />
      <Textarea
        id={id}
        name={props.name ?? undefined}
        placeholder={props.placeholder ?? ""}
        rows={props.rows ?? 3}
        value={value}
        disabled={field.mode === "locked"}
        {...field.controlProps}
        onChange={(e) => {
          setValue(e.target.value);
          validateAt("change");
        }}
        onBlur={() => {
          validateAt("blur");
        }}
      />
      <JsonFieldMessage field={field} />
    </div>
  );
};
