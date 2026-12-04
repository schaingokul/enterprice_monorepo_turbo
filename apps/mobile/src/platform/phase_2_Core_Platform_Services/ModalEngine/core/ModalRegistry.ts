import type {
  IModalDefinition,
  IModalRegistry,
} from '../contracts/IModalRegistry';

import type { ModalComponentKey } from '../models/ModalRequest';
import { ModalError } from '../errors/ModalError';

type StoredModalDefinition = IModalDefinition<unknown>;

export class ModalRegistry implements IModalRegistry {
  private readonly definitions = new Map<
    ModalComponentKey,
    StoredModalDefinition
  >();

  /**
   * Registers a modal definition.
   */
  register<TProps = unknown>(
    definition: IModalDefinition<TProps>,
  ): void {
    const componentKey = definition.componentKey?.trim();

    if (!componentKey) {
      throw new ModalError(
        'Modal component key cannot be empty.',
        'MODAL_REGISTRATION_FAILED',
        { operation: 'register' },
      );
    }

    if (this.definitions.has(componentKey)) {
      throw new ModalError(
        `Modal "${componentKey}" is already registered.`,
        'MODAL_ALREADY_OPEN',
        {
          componentKey,
          operation: 'register',
        },
      );
    }

    const normalizedDefinition = Object.freeze({
      ...definition,
      componentKey,
    }) as IModalDefinition<TProps>;

    this.definitions.set(
      componentKey,
      normalizedDefinition as StoredModalDefinition,
    );
  }

  /**
   * Retrieves a registered modal definition.
   */
  get(
    componentKey: ModalComponentKey,
  ): IModalDefinition | undefined {
    return this.definitions.get(componentKey);
  }

  /**
   * Checks whether a modal is registered.
   */
  has(componentKey: ModalComponentKey): boolean {
    return this.definitions.has(componentKey);
  }

  /**
   * Removes a registered modal definition.
   */
  unregister(componentKey: ModalComponentKey): boolean {
    return this.definitions.delete(componentKey);
  }

  /**
   * Returns all registered component keys.
   */
  getAllKeys(): readonly ModalComponentKey[] {
    return Object.freeze(
      Array.from(this.definitions.keys()),
    );
  }

  /**
   * Clears all registered modal definitions.
   */
  clear(): void {
    this.definitions.clear();
  }

  /**
   * Returns the number of registered modal definitions.
   */
  size(): number {
    return this.definitions.size;
  }
}


// Example usage
// interface EmployeeModalProps {
//   employeeId: string;
// }

// const registry = new ModalRegistry();

// registry.register<EmployeeModalProps>({
//   componentKey: 'employee-details',
//   displayName: 'Employee Details',

//   validateProps: (
//     props,
//   ): props is EmployeeModalProps => {
//     if (typeof props !== 'object' || props === null) {
//       return false;
//     }

//     return (
//       'employeeId' in props &&
//       typeof props.employeeId === 'string'
//     );
//   },
// });

// console.log(
//   registry.has('employee-details'),
// );

// console.log(
//   registry.getAllKeys(),
// );