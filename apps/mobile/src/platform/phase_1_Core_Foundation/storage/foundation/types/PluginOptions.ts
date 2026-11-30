/**
 * Plugin configuration.
 */
export interface PluginOptions<
  T extends Record<string, unknown> = Record<string, unknown>,
> {

  /**
   * Whether the plugin is enabled.
   */
    readonly enabled?: boolean;
  /**
   * Plugin-specific configuration.
   */
  readonly options?: T;
}
