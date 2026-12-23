type Blink = {
    duration: number;
    delay: number;
    lo: number;
};
declare const STATES: {
    idle: {
        color: string;
        base: number;
    };
    loading: {
        blink: (i: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    thinking: {
        blink: (_i: number, row: number, col: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    streaming: {
        blink: (_i: number, row: number, col: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    searching: {
        blink: (_i: number, _row: number, col: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    syncing: {
        blink: (_i: number, row: number, col: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    connecting: {
        blink: (_i: number, row: number, col: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    waiting: {
        glyph: Set<number>;
        blink: (_i: number, _row: number, col: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    uploading: {
        blink: (_i: number, row: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    downloading: {
        blink: (_i: number, row: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    listening: {
        blink: (_i: number, _row: number, col: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    speaking: {
        blink: (_i: number, _row: number, col: number) => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    recording: {
        color: string;
        glyph: Set<number>;
        dim: number;
        blink: () => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    success: {
        color: string;
        glyph: Set<number>;
    };
    error: {
        color: string;
        glyph: Set<number>;
        blink: () => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    warning: {
        color: string;
        glyph: Set<number>;
        blink: () => {
            duration: number;
            delay: number;
            lo: number;
        };
    };
    info: {
        color: string;
        glyph: Set<number>;
    };
    paused: {
        color: string;
        glyph: Set<number>;
    };
    stopped: {
        color: string;
        glyph: Set<number>;
    };
    offline: {
        color: string;
        glyph: Set<number>;
    };
};
export type DotMatrixState = keyof typeof STATES;
export interface IDotMatrixDot {
    index: number;
    x: number;
    y: number;
    opacity: number;
    blink?: Blink;
}
export interface IDotMatrixPattern {
    color?: string;
    dots: IDotMatrixDot[];
}
export declare function getDotMatrixPattern(state: DotMatrixState): IDotMatrixPattern;
export {};
