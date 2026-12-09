
import type { Engine } from '../../engineRegister/Engine';

export type ApiEngineState =
  | 'created'
  | 'initialized'
  | 'disposed';

export class ApiEngine implements Engine {
  readonly name = 'api';

  private state: ApiEngineState = 'created';

  // ---------------------------------------------
  // Initialize
  // ---------------------------------------------

  initialize(): void {
    if (this.state === 'initialized') {
      return;
    }

    if (this.state === 'disposed') {
      throw new Error(
        '[ApiEngine] Cannot initialize a disposed engine.',
      );
    }

    try {
      console.log('[ApiEngine] Initializing...');

      // Add API-specific startup operations here
      // when the API engine owns resources.

      this.state = 'initialized';

      console.log('[ApiEngine] initialized');

    } catch (error) {
      console.error(
        '[ApiEngine] Initialization failed:',
        error,
      );

      throw error;
    }
  }

  // ---------------------------------------------
  // Dispose
  // ---------------------------------------------

  dispose(): void {
    if (this.state === 'disposed') {
      return;
    }

    try {
      console.log('[ApiEngine] Disposing...');

      // Add API-specific cleanup operations here
      // when the API engine owns resources.

      this.state = 'disposed';

      console.log('[ApiEngine] disposed');

    } catch (error) {
      console.error(
        '[ApiEngine] Disposal failed:',
        error,
      );

      throw error;
    }
  }

  // ---------------------------------------------
  // State
  // ---------------------------------------------

  getState(): ApiEngineState {
    return this.state;
  }

  isInitialized(): boolean {
    return this.state === 'initialized';
  }
}
