export interface IDocumentGuardProps {
    /** Defaults to the current document, including its portals. Supply an iframe's document to observe it instead. */
    ownerDocument?: Document;
}
type ObserveDocument = (document: Document) => () => void;
/** Share each development guard's observation across sibling and nested providers. */
export declare function useDocumentGuard(observe: ObserveDocument, ownerDocument?: Document): void;
export {};
