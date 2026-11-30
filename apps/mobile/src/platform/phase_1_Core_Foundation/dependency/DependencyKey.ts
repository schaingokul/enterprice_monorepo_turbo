export type DependencyKey<T> =
  symbol & {
    readonly __dependencyType?: T;
  };