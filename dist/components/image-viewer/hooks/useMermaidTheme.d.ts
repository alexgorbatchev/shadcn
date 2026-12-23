import { type IMermaidThemeConfig } from "../mermaidTheme.js";
export interface IMermaidThemeState {
    /** Stable fingerprint that changes whenever the resolved Mermaid palette or font changes. */
    themeKey: string;
    config: IMermaidThemeConfig;
}
/**
 * Tracks the active library theme and system appearance and returns updated Mermaid theme configuration whenever
 * appearance, theme preset, or root styling changes so open diagrams redraw without a reload.
 */
export declare function useMermaidTheme(element?: Element | null): IMermaidThemeState;
