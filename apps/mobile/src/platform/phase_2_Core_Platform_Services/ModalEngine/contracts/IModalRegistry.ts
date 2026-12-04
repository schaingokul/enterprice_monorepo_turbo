
import type { ModalComponentKey } from '../models/ModalRequest';

export interface IModalDefinition<TProps = unknown> {
  readonly componentKey: ModalComponentKey;
  readonly displayName?: string;

  /**
   * Validates modal props and narrows their type.
   */
  readonly validateProps?: (
    props: unknown,
  ) => props is TProps;
}

export interface IModalRegistry {
  /**
   * Registers a modal definition.
   */
  register<TProps = unknown>(
    definition: IModalDefinition<TProps>,
  ): void;

  /**
   * Retrieves a registered modal definition.
   */
  get(
    componentKey: ModalComponentKey,
  ): IModalDefinition | undefined;

  /**
   * Checks whether a modal is registered.
   */
  has(componentKey: ModalComponentKey): boolean;

  /**
   * Removes a registered modal definition.
   */
  unregister(componentKey: ModalComponentKey): boolean;

  /**
   * Returns all registered component keys.
   */
  getAllKeys(): readonly ModalComponentKey[];

  /**
   * Clears all registered modal definitions.
   */
  clear(): void;
}


// Example usage
// interface EmployeeModalProps {
//   employeeId: string;
// }

// const employeeDefinition: IModalDefinition<EmployeeModalProps> = {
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
// };