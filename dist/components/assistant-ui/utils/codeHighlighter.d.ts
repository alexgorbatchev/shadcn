import { type HighlighterCore, type HighlighterCoreOptions } from "shiki/core";
type EngineInstance = NonNullable<HighlighterCoreOptions["engine"]>;
export type CodeEngine = "javascript" | "oniguruma" | EngineInstance;
/** Colours code from the theme's tokens, so highlighted code follows the palette and preset. */
export declare const semanticCodeTheme: import("@shikijs/types").ThemeRegistration;
/**
 * Keeps one Shiki highlighter per RegExp engine, unlike react-shiki's page-wide singleton, so an explicit `engine` is
 * honored. The JavaScript engine is the default because the Oniguruma engine compiles WebAssembly, which a Content
 * Security Policy without 'wasm-unsafe-eval' blocks.
 */
export declare function getHighlighter(engine: CodeEngine): Promise<HighlighterCore>;
export declare function findBundled<T>(bundle: Record<string, T>, id: string): T | undefined;
export {};
