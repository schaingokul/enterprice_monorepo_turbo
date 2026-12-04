import type { ModalId } from '../models/ModalId';
import type {
  ModalStack,
  ModalStackEntry,
} from '../models/ModalStack';
import type { ModalState } from '../models/ModalState';

export interface IModalStackManager {
  push(entry: ModalStackEntry): void;

  remove(modalId: ModalId): ModalStackEntry | undefined;

  get(modalId: ModalId): ModalStackEntry | undefined;

  getActive(): ModalStackEntry | undefined;

  getStack(): ModalStack;

  has(modalId: ModalId): boolean;

  size(): number;

  update(modalId: ModalId, state: ModalState): void;

  clear(): void;
}


// Example usage
// const manager = new ModalManager();

// manager.push({
//   request: employeeModalRequest,
//   state: {
//     lifecycle: 'opening',
//     isVisible: true,
//     isAnimating: true,
//   },
//   openedAt: Date.now(),
// });

// console.log(manager.size()); // 1

// console.log(manager.getActive());

// manager.update(employeeModalRequest.id, {
//   lifecycle: 'open',
//   isVisible: true,
//   isAnimating: false,
// });

// manager.remove(employeeModalRequest.id);

// console.log(manager.size()); // 0