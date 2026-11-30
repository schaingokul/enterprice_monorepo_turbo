import type {
  NavigationUpdateParticipant,
  NavigationUpdateTransactionContext,
  PreparedNavigationUpdateOperation,
} from '../configuration/NavigationUpdateTransaction';

import type {
  NavigationTreeRegistry,
} from './NavigationTreeRegistry';

/**
 * Keeps route and navigator lookups in sync with a committed
 * runtime tree update. Registry changes are reversible so they
 * participate in the same transaction as renderer updates.
 */
export class NavigationTreeRegistryUpdateParticipant
  implements NavigationUpdateParticipant {
  readonly name = 'NavigationTreeRegistryUpdateParticipant';

  constructor(
    private readonly treeRegistry: NavigationTreeRegistry,
  ) {}

  async prepare(
    context: NavigationUpdateTransactionContext,
  ): Promise<PreparedNavigationUpdateOperation> {
    const { previous, next } = context.update;
    let state: 'prepared' | 'committed' | 'rolled-back' = 'prepared';

    return {
      commit: () => {
        if (state === 'committed') return;
        if (state !== 'prepared') {
          throw new Error(
            `Cannot commit tree registry update in state "${state}".`,
          );
        }

        this.treeRegistry.replaceTree(next.tree, previous.tree);
        state = 'committed';
      },
      rollback: () => {
        if (state === 'rolled-back') return;

        // Also restore after a commit that threw partway through
        // mutating the registries.
        this.treeRegistry.replaceTree(previous.tree, next.tree);

        state = 'rolled-back';
      },
    };
  }
}
