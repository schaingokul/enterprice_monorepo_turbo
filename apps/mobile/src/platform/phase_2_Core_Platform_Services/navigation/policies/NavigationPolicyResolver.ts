import {
  NavigationNode,
} from '../models';

import {
  NavigationPolicyConfig,
} from './NavigationPolicyConfig';

export class NavigationPolicyResolver {

  resolve(
    node?: NavigationNode,
  ): NavigationPolicyConfig | undefined {

    if (!node) {
      return undefined;
    }

    return node.policy;
  }
}