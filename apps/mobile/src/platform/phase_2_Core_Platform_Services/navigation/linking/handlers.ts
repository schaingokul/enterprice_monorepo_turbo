import {
  ParsedDeepLink,
} from './parser';

import {
  NavigationEngine,
} from '../engine/NavigationEngine';

export interface DeepLinkHandler {
  handle(
    link: ParsedDeepLink,
  ): Promise<boolean>;
}

export class DefaultDeepLinkHandler
  implements DeepLinkHandler
{
  constructor(
    private readonly navigationEngine: NavigationEngine,
  ) {}

  async handle(
    link: ParsedDeepLink,
  ): Promise<boolean> {
    const result =
      await this.navigationEngine.navigate(
        link.routeName,
        link.params,
      );

    return result.success;
  }
}