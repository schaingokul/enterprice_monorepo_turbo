import { useEffect } from 'react';

import {
  Linking,
} from 'react-native';

import {
  DeepLinkParser,
} from '../linking/parser';

import {
  DeepLinkHandler,
} from '../linking/handlers';

export interface UseDeepLinkOptions {
  parser: DeepLinkParser;
  handler: DeepLinkHandler;
}

export function useDeepLink({
  parser,
  handler,
}: UseDeepLinkOptions): void {
  useEffect(() => {
    const handleUrl = async (
      url: string,
    ): Promise<void> => {
      const parsed = parser.parse(url);

      if (!parsed) {
        return;
      }

      await handler.handle(parsed);
    };

    const subscription =
      Linking.addEventListener(
        'url',
        event => {
          void handleUrl(event.url);
        },
      );

    Linking.getInitialURL()
      .then(url => {
        if (url) {
          void handleUrl(url);
        }
      })
      .catch(() => {
        // Ignore initial URL errors.
      });

    return () => {
      subscription.remove();
    };
  }, [parser, handler]);
}