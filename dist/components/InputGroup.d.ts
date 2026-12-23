import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
import { Button } from "./Button.js";
import { Input } from "./Input.js";
import { Textarea } from "./Textarea.js";
type InputGroupProps = ComponentProps<"div"> & IDensityProps;
declare function InputGroup({ density, className, ...props }: InputGroupProps): ReactElement;
declare const inputGroupAddonVariants: (props?: ({
    align?: "inline-end" | "inline-start" | "block-start" | "block-end" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type InputGroupAddonProps = ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants> & IDensityProps;
declare function InputGroupAddon({ density, className, align, children, ...props }: InputGroupAddonProps): ReactElement;
declare const inputGroupButtonVariants: (props?: ({
    size?: "xs" | "sm" | "icon-xs" | "icon-sm" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type InputGroupButtonProps = Omit<ComponentProps<typeof Button>, "size" | "type"> & VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset";
} & IDensityProps;
declare function InputGroupButton({ density, className, type, variant, size, ...props }: InputGroupButtonProps): ReactElement;
type InputGroupTextProps = ComponentProps<"span"> & IDensityProps;
declare function InputGroupText({ density, className, children, ...props }: InputGroupTextProps): ReactElement;
type InputGroupInputProps = ComponentProps<typeof Input>;
declare function InputGroupInput({ density, className, ...props }: InputGroupInputProps): ReactElement;
type InputGroupTextareaProps = ComponentProps<typeof Textarea>;
declare function InputGroupTextarea({ density, className, ...props }: InputGroupTextareaProps): ReactElement;
export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea };
