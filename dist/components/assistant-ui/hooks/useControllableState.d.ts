type UseControllableStateProps<T> = {
    prop: T | undefined;
    defaultProp: T | undefined;
    onChange: ((next: T) => void) | undefined;
};
type ControllableState<T> = readonly [T | undefined, (next: T) => void];
export declare function useControllableState<T>({ prop, defaultProp, onChange, }: UseControllableStateProps<T>): ControllableState<T>;
export {};
