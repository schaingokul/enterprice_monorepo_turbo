
/**
 * Represents a function that removes an event subscription.
 */
export type Unsubscribe = () => void;

/**
 * Represents an operation that may execute synchronously
 * or asynchronously.
 */
export type MaybePromise<T = void> = T | Promise<T>;

/**
 * Represents a callback that receives no arguments.
 */
export type ModalCallback = () => void;

/**
 * Represents a callback that receives a typed value.
 */
export type ModalValueCallback<T> = (value: T) => void;



// Usage examples
// Event subscription cleanup:
// import type { Unsubscribe } from '../types';

// subscribe(listener): Unsubscribe {
//   // Register listener
//   return () => {
//     // Remove listener
//   };
// }


// Synchronous or asynchronous lifecycle callback:
// import type { MaybePromise } from '../types';

// type ModalLifecycleCallback = (
//   modalId: string,
// ) => MaybePromise;


// Typed callback:
// import type { ModalValueCallback } from '../types';

// const onConfirm: ModalValueCallback<string> = (value) => {
//   console.log(value);
// };