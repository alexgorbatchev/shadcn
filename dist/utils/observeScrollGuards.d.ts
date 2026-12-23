type ReportViolation = (error: Error) => void;
export declare function observeScrollGuards(ownerDocument: Document, reportViolation?: ReportViolation): () => void;
export {};
