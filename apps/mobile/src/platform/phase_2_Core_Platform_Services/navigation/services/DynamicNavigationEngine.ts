
import type { NavigationTree } from '../models/NavigationTree';

import {
  DefaultNavigationEngine,
} from './DefaultNavigationEngine';

import type {
  NavigationConfigurationManager,
} from '../configuration/NavigationConfigurationManager';

import type {
  NavigationUpdateTransaction,
} from '../configuration/NavigationUpdateTransaction';

export class DynamicNavigationEngine extends DefaultNavigationEngine {
  private initializationPromise?: Promise<void>;

  constructor(
    baseDependencies: ConstructorParameters<
      typeof DefaultNavigationEngine
    >,
    private readonly configurationManager: NavigationConfigurationManager,
    private readonly updateTransaction: NavigationUpdateTransaction,
  ) {
    super(...baseDependencies);
  }

  /**
   * Initializes the existing navigation engine first,
   * then initializes dynamic configuration management.
   */
  override async initialize(tree: NavigationTree): Promise<void> {
    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    this.initializationPromise = this.initializeDynamic(tree);

    try {
      await this.initializationPromise;
    } catch (error) {
      this.initializationPromise = undefined;
      throw error;
    }
  }

  private async initializeDynamic(
    tree: NavigationTree,
  ): Promise<void> {
    // Validate before registering the tree or initializing the adapter,
    // so invalid startup configuration cannot leave partial state behind.
    this.configurationManager.assertValid(tree);

    // Preserve existing engine initialization behaviour.
    await super.initialize(tree);

    // Initialize configuration tracking only once.
    if (!this.configurationManager.isInitialized()) {
      this.configurationManager.initialize(tree);
    }
  }

  /**
   * Updates the navigation configuration through
   * the transactional update pipeline.
   */
  async updateTree(tree: NavigationTree) {
    if (!this.configurationManager.isInitialized()) {
      throw new Error(
        'DynamicNavigationEngine must be initialized before updating the navigation tree.',
      );
    }

    return this.updateTransaction.execute(tree);
  }

  /**
   * Returns the currently committed configuration version.
   */
  getConfigurationVersion(): number {
    return this.configurationManager.getVersion();
  }

  /**
   * Returns the currently committed navigation tree.
   */
  getConfigurationTree(): NavigationTree | undefined {
    return this.configurationManager.getCurrentSnapshot()?.tree;
  }

  /**
   * Checks whether dynamic configuration is initialized.
   */
  isDynamicNavigationInitialized(): boolean {
    return (
      this.configurationManager.isInitialized() &&
      this.initializationPromise !== undefined
    );
  }
}
