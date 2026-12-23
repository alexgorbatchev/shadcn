interface IResolvedPortalContainer {
    container: HTMLElement | ShadowRoot | null | undefined;
    isReady: boolean;
}
export declare function useResolvedPortalContainer(): IResolvedPortalContainer;
export {};
