// import { useMemo } from 'react';

// import {
//   NavigationTree,
// } from '../models';

// import {
//   RootBuilder,
// } from '../builders';

// export function useNavigationBuilder(
//   tree: NavigationTree,
// ): React.ReactElement {
//   return useMemo(
//     () => <RootBuilder tree={tree} />,
//     [tree],
//   );
// }

import React, {
  useMemo,
} from 'react';

import {
  NavigationTree,
} from '../models';

import {
  RootBuilder,
} from '../builders';

export function useNavigationBuilder(
  tree: NavigationTree,
): React.ReactElement {

  return useMemo(
    () => (
      <RootBuilder tree={tree} />
    ),
    [tree],
  );
}