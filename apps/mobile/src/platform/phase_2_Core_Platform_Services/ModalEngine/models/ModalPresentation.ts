
/**
 * Dimension supported by the modal presentation system.
 * Numeric values represent logical layout units.
 * Percentage values represent relative dimensions.
 */
export type ModalDimension =
  | number
  | `${number}%`;

export interface ModalPresentationAnimation {
  readonly type: 'slide' | 'fade' | 'scale' | 'none';
  readonly duration?: number;
}

/**
 * Centered dialog presentation.
 */
export interface CenterModalPresentation {
  readonly type: 'center';

  readonly width?: ModalDimension;
  readonly maxWidth?: ModalDimension;
  readonly maxHeight?: ModalDimension;
  readonly animation?: ModalPresentationAnimation;
}

/**
 * Bottom sheet presentation.
 */
export interface BottomSheetPresentation {
  readonly type: 'bottom-sheet';

  readonly height?: ModalDimension;

  readonly snapPoints?: readonly ModalDimension[];

  /**
   * Index of the initial snap point.
   */
  readonly initialSnapPoint?: number;

  readonly enableDragToClose?: boolean;
  readonly animation?: ModalPresentationAnimation;
}

/**
 * Full-screen modal presentation.
 */
export interface FullScreenModalPresentation {
  readonly type: 'full-screen';
}

/**
 * Side sheet presentation.
 */
export interface SideSheetPresentation {
  readonly type: 'side-sheet';

  readonly side: 'left' | 'right';

  readonly width?: ModalDimension;
  readonly animation?: ModalPresentationAnimation;
}

/**
 * Supported modal presentation configurations.
 */
export type ModalPresentation =
  | CenterModalPresentation
  | BottomSheetPresentation
  | FullScreenModalPresentation
  | SideSheetPresentation;


//   Presentation examples

//   const centerPresentation: ModalPresentation = {
//   type: 'center',
//   width: '90%',
//   maxWidth: 500,
// };

// const bottomSheetPresentation: ModalPresentation = {
//   type: 'bottom-sheet',
//   snapPoints: ['50%', '90%'],
//   initialSnapPoint: 0,
//   enableDragToClose: true,
// };

// const fullScreenPresentation: ModalPresentation = {
//   type: 'full-screen',
// };

// const sideSheetPresentation: ModalPresentation = {
//   type: 'side-sheet',
//   side: 'right',
//   width: '80%',
// };