export interface ITerminalFragment {
    text: string;
    foregroundColor: string | null;
    backgroundColor: string | null;
    isBold: boolean;
    isDim: boolean;
    isItalic: boolean;
    isUnderline: boolean;
    isStrikethrough: boolean;
    isHidden: boolean;
    isReverse: boolean;
}
export interface IParsedTerminalLine {
    fragments: ITerminalFragment[];
    text: string;
}
export declare function parseTerminalLine(line: string): IParsedTerminalLine;
