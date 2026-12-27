import { useId } from "react";
import { type BaseComponentProps } from "@json-render/react";
import { Field, FieldLabel } from "../../index.js";
import { RadioGroup } from "../../index.js";
import { RadioGroupItem } from "../../index.js";
import { type JsonProps } from "./catalog.js";
import { JsonFieldLabel, JsonFieldMessage, JsonFieldValue } from "./JsonForm.js";
import { useJsonStringField } from "./useJsonStringField.js";
export const JsonRadio = ({ props, bindings, emit }: BaseComponentProps<JsonProps<"Radio">>) => {
  const id = useId();
  const rawOptions = props.options ?? [];
  const options = rawOptions.map((opt) => (typeof opt === "string" ? opt : String(opt ?? "")));
  const { field, value, setValue, validateAt } = useJsonStringField(props, bindings?.value, "change", options[0]);
  if (field.mode === "values") return <JsonFieldValue field={field} text={value} />;

  return (
    <div className="space-y-2">
      <JsonFieldLabel field={field} id={id} />
      <RadioGroup
        aria-labelledby={field.label ? id : undefined}
        // Focusable from script only, so a consumer can focus the labelled group rather than an unchecked option.
        tabIndex={-1}
        value={value}
        disabled={field.mode === "locked"}
        {...field.controlProps}
        onValueChange={(v) => {
          setValue(v);
          validateAt("change");
          emit("change");
        }}
      >
        {options.map((opt, idx) => (
          <Field key={`${idx}-${opt}`} orientation="horizontal" data-disabled={field.mode === "locked"}>
            <RadioGroupItem value={opt || `option-${idx}`} id={`${id}-${idx}`} />
            <FieldLabel htmlFor={`${id}-${idx}`}>{opt}</FieldLabel>
          </Field>
        ))}
      </RadioGroup>
      <JsonFieldMessage field={field} />
    </div>
  );
};
