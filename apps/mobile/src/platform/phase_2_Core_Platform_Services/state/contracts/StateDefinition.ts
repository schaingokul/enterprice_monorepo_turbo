
/**
 * State Definition Contract
 *
 * Describes a state domain managed by the State Engine.
 *
 * Example:
 *
 * {
 *   name: 'user',
 *   initialState: {
 *     id: null,
 *     name: '',
 *     isLoggedIn: false,
 *   }
 * }
 *
 * The definition is framework-independent.
 */

export interface StateDefinition<TState = unknown> {
  /**
   * Unique state name.
   *
   * This is used by the State Engine to identify the store.
   *
   * Example:
   * 'user'
   * 'cart'
   * 'settings'
   */
  readonly name: string;

  /**
   * Initial state used when the store is created.
   */
  readonly initialState: TState;

  /**
   * Optional state actions.
   *
   * The actual implementation of these actions is handled
   * by the selected StateAdapter.
   */
  readonly actions?: Record<
    string,
    StateAction<TState, any>
  >;

  /**
   * Optional metadata describing this state.
   */
  readonly metadata?: StateDefinitionMetadata;
}

/**
 * Generic state action.
 *
 * The State Engine does not know how the action is implemented.
 * Redux adapters may translate this into reducers/actions,
 * while another adapter may implement it differently.
 */
export type StateAction<TState = unknown, TPayload = unknown> = (
  state: TState,
  payload: TPayload,
) => TState;

/**
 * Additional metadata associated with a state definition.
 */
export interface StateDefinitionMetadata {
  /**
   * Human-readable description.
   */
  readonly description?: string;

  /**
   * Optional feature/module that owns this state.
   */
  readonly feature?: string;

  /**
   * Optional version of the state definition.
   */
  readonly version?: string;

  /**
   * Optional tags for categorization.
   */
  readonly tags?: string[];
}

