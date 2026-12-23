export interface IMermaidThemeVariables {
    darkMode: boolean;
    fontFamily: string;
    background: string;
    primaryColor: string;
    primaryTextColor: string;
    primaryBorderColor: string;
    secondaryColor: string;
    secondaryTextColor: string;
    secondaryBorderColor: string;
    tertiaryColor: string;
    tertiaryTextColor: string;
    tertiaryBorderColor: string;
    mainBkg: string;
    nodeBorder: string;
    nodeTextColor: string;
    textColor: string;
    titleColor: string;
    lineColor: string;
    defaultLinkColor: string;
    edgeLabelBackground: string;
    clusterBkg: string;
    clusterBorder: string;
    actorBkg: string;
    actorBorder: string;
    actorTextColor: string;
    actorLineColor: string;
    signalColor: string;
    signalTextColor: string;
    labelBoxBkgColor: string;
    labelBoxBorderColor: string;
    labelTextColor: string;
    loopTextColor: string;
    noteBkgColor: string;
    noteBorderColor: string;
    noteTextColor: string;
    activationBkgColor: string;
    activationBorderColor: string;
    sequenceNumberColor: string;
    errorBkgColor: string;
    errorTextColor: string;
}
export interface IMermaidThemeConfig {
    theme: "base";
    darkMode: boolean;
    fontFamily: string;
    themeVariables: IMermaidThemeVariables;
}
/**
 * Resolves any CSS color string (including `oklch(...)` or custom properties) to `#rrggbb` so Mermaid's internal
 * color functions never fail on modern color spaces.
 */
export declare function resolveCssColorToHex(raw: string, fallback: string): string;
/**
 * Maps the active theme tokens onto Mermaid's `base` theme variables so diagrams render on the card surface in the
 * library's font with accessible label contrast in both dark and light appearances.
 */
export declare function getMermaidThemeConfig(element?: Element): IMermaidThemeConfig;
