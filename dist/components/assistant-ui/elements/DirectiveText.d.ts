import type { FC, JSX } from "react";
type IconComponent = FC;
export type DirectiveTextSegment = {
    readonly kind: "text";
    readonly text: string;
} | {
    readonly kind: "mention";
    readonly type: string;
    readonly label: string;
    readonly id: string;
};
export interface IDirectiveTextFormatter {
    parse(text: string): readonly DirectiveTextSegment[];
}
export interface ICreateDirectiveTextOptions {
    iconMap?: Record<string, IconComponent>;
    fallbackIcon?: IconComponent;
}
interface IDirectiveTextProps {
    text: string;
    formatter: IDirectiveTextFormatter;
    options?: ICreateDirectiveTextOptions;
}
export declare function DirectiveText({ text, formatter, options }: IDirectiveTextProps): JSX.Element;
export {};
