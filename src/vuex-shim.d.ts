declare module 'vuex' {
  export type Store<S = any> = {
    state: S;
    commit: (type: string, payload?: unknown) => void;
    dispatch: (type: string, payload?: unknown) => Promise<unknown> | void;
  };
  export function createStore<S>(options: any): Store<S>;
}
