export interface QueryTurnOptions {
  delay?: number;
  minLength?: number;
  scope?: string;
}
export type QueryTurnResult<T> = {retry: () => void} & (
  | {status: 'idle' | 'waiting' | 'loading'; data: undefined; error: undefined}
  | {status: 'error'; data: undefined; error: unknown}
  | {status: 'success'; data: T; error: undefined}
);
export declare function useQueryTurn<T>(query: string,
  search: (term: string, signal: AbortSignal) => Promise<T>,
  options?: QueryTurnOptions): QueryTurnResult<T>;
