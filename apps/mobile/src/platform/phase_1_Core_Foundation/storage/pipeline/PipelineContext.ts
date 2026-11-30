
/**
 * Pipeline Context
 *
 * Carries data, results and metadata through the storage pipeline.
 *
 * Multi-tenancy:
 * - Tenant information is carried through StorageRequest.
 * - The context does not maintain a separate current tenant.
 * - Pipeline stages can access the original request.
 */
export class PipelineContext<
  TData = unknown,
  TResult = unknown,
> {
  /**
   * Current pipeline data.
   */
  private currentData: TData;

  /**
   * Pipeline result.
   */
  private result?: TResult;

  /**
   * Indicates whether a result has been assigned.
   */
  private resultAvailable = false;

  /**
   * Pipeline metadata.
   */
  private readonly metadata: Record<string, unknown> = {};

  constructor(data: TData) {
    this.currentData = data;
  }

  /**
   * Get current pipeline data.
   */
  public get data(): TData {
    return this.currentData;
  }

  /**
   * Replace current pipeline data.
   */
  public setData(data: TData): void {
    this.currentData = data;
  }

  /**
   * Set pipeline metadata.
   */
  public setMetadata(
    key: string,
    value: unknown,
  ): void {
    this.metadata[key] = value;
  }

  /**
   * Get pipeline metadata.
   */
  public getMetadata<T = unknown>(
    key: string,
  ): T | undefined {
    return this.metadata[key] as T | undefined;
  }

  /**
   * Check whether metadata exists.
   */
  public hasMetadata(key: string): boolean {
    return Object.prototype.hasOwnProperty.call(
      this.metadata,
      key,
    );
  }

  /**
   * Remove metadata.
   */
  public deleteMetadata(key: string): boolean {
    if (!this.hasMetadata(key)) {
      return false;
    }

    delete this.metadata[key];

    return true;
  }

  /**
   * Get a readonly snapshot of pipeline metadata.
   */
  public getMetadataSnapshot(): Readonly<
    Record<string, unknown>
  > {
    return Object.freeze({
      ...this.metadata,
    });
  }

  /**
   * Set pipeline result.
   */
  public setResult(result: TResult): void {
    this.result = result;
    this.resultAvailable = true;
  }

  /**
   * Get pipeline result.
   */
  public getResult(): TResult {
    if (!this.resultAvailable) {
      throw new Error(
        'PipelineContext: Result is not available.',
      );
    }

    return this.result as TResult;
  }

  /**
   * Check whether a result exists.
   */
  public hasResult(): boolean {
    return this.resultAvailable;
  }

  /**
   * Clear pipeline result.
   */
  public clearResult(): void {
    this.result = undefined;
    this.resultAvailable = false;
  }
}
