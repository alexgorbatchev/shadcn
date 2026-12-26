import type { IAnalyticsProps } from "../../analytics/types.js";
import { useAnalyticsEnabled } from "../../hooks/useAnalyticsEnabled.js";
import { useAnalytics } from "../../hooks/useAnalytics.js";
import { useLayoutEffect, useRef, useState, type ReactElement } from "react";
import { HexAlphaColorPicker, HexColorInput, HexColorPicker } from "react-colorful";
import type { IDensityProps } from "../../density/types.js";
import { cn } from "../../utils/cn.js";
import { inputClasses } from "../Input.js";

type ColorPickerProps = IAnalyticsProps &
  IDensityProps & {
    label: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (color: string) => void;
    alpha?: boolean;
    disabled?: boolean;
    name?: string;
  };
/**
 * react-colorful draws the saturation area, the hue strip and the optional alpha strip as three children, each around an
 * interactive layer whose only child is the thumb. The thumbs are 20px on 24px strips and the layers are inset by half a
 * thumb, so a thumb at either end stays inside the picker. The inset still takes a press, and the hue strip continues in
 * red, the colour at both of its ends.
 */
const pickerClasses = cn(
  "!h-48 !w-full gap-1 [&>*]:!rounded-sm [&>*]:outline [&>*]:outline-input",
  "[&_[class*=interactive]]:!inset-x-2.5 [&>:first-child>[class*=interactive]]:!top-2.5 [&_[class*=interactive]]:before:absolute [&_[class*=interactive]]:before:-inset-x-2.5 [&_[class*=interactive]]:before:inset-y-0 [&>:first-child>[class*=interactive]]:before:-top-2.5",
  "[&_[class*=interactive]>*]:!size-5 [&_[class*=interactive]>*]:!transform-[translate(-50%,-50%)] [&_[class*=interactive]>*]:!border-black [&_[class*=interactive]>*]:!shadow-none [&_[class*=interactive]>*>*]:inset-ring-2 [&_[class*=interactive]>*>*]:inset-ring-white [&_[class*=interactive]:focus-visible>*]:outline-(length:--focus-line) [&_[class*=interactive]:focus-visible>*]:outline-focus [&_[class*=interactive]:focus-visible>*]:outline-offset-2 [&_[class*=interactive]:focus-visible>*]:!shadow-[0_0_0_2px_var(--background)]",
  "[&>:nth-child(2)]:!bg-[red] [&>:nth-child(2)]:!bg-[linear-gradient(90deg,red,#ff0_17%,#0f0_33%,#0ff_50%,#00f_67%,#f0f_83%,red)] [&>:nth-child(2)]:!bg-no-repeat [&>:nth-child(2)]:!bg-origin-content [&>:nth-child(2)]:!px-2.5",
);

function ColorPicker(props: ColorPickerProps): ReactElement {
  const track = useAnalytics("ColorPicker", props.analytics);
  const dirty = useRef(false);
  const enabled = useAnalyticsEnabled(props.analytics);
  useLayoutEffect(() => {
    dirty.current = false;
  }, [enabled]);
  const commit = (): void => {
    if (dirty.current) {
      dirty.current = false;
      track({ name: "ui.commit" });
    }
  };
  const { label, defaultValue = "#000000", onValueChange, alpha = false, disabled, name, density } = props;
  const [local, setLocal] = useState(defaultValue);
  const color = props.value ?? local;
  const change = (next: string): void => {
    if (!Object.hasOwn(props, "value")) setLocal(next);
    onValueChange?.(next);
    dirty.current = enabled;
  };
  const Picker = alpha ? HexAlphaColorPicker : HexColorPicker;
  return (
    <fieldset
      onPointerUp={commit}
      onKeyUp={commit}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) commit();
      }}
      data-density={density}
      disabled={disabled}
      className={cn("grid w-56 gap-3", disabled && "pointer-events-none text-muted-foreground")}
    >
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div inert={disabled} className={cn(disabled && "opacity-50")}>
        <Picker color={color} onChange={change} aria-label={label} className={pickerClasses} />
      </div>
      <HexColorInput
        color={color}
        onChange={change}
        alpha={alpha}
        prefixed
        aria-label={`${label} hex`}
        name={name}
        disabled={disabled}
        className={inputClasses}
      />
    </fieldset>
  );
}
export { ColorPicker };
export type { ColorPickerProps };
