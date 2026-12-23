/**
 * Whether a CSS media query matches, updated as it changes. It is `false` on the server, during hydration, and where the
 * environment has no `matchMedia`, such as a DOM emulation in tests.
 */
export declare function useMediaQuery(query: string): boolean;
