import { RouteParams } from '../types';

export interface ParsedDeepLink {
  routeName: string;
  params?: RouteParams;
  path: string;
}

export interface DeepLinkParser {
  parse(
    url: string,
  ): ParsedDeepLink | undefined;
}

export class DefaultDeepLinkParser
  implements DeepLinkParser
{
  constructor(
    private readonly routes: Record<
      string,
      string
    >,
  ) {}

  parse(
    url: string,
  ): ParsedDeepLink | undefined {
    const path = this.extractPath(url);

    for (const [
      routeName,
      routePath,
    ] of Object.entries(this.routes)) {
      const params = this.matchPath(
        routePath,
        path,
      );

      if (params !== undefined) {
        return {
          routeName,
          params,
          path,
        };
      }
    }

    return undefined;
  }

  private extractPath(
    url: string,
  ): string {
    try {
      const parsed = new URL(url);

      return this.normalizePath(
        parsed.pathname,
      );
    } catch {
      return this.normalizePath(url);
    }
  }

  private matchPath(
    routePath: string,
    actualPath: string,
  ): RouteParams | undefined {
    const routeParts =
      this.normalizePath(routePath)
        .split('/')
        .filter(Boolean);

    const actualParts =
      this.normalizePath(actualPath)
        .split('/')
        .filter(Boolean);

    if (
      routeParts.length !==
      actualParts.length
    ) {
      return undefined;
    }

    const params: RouteParams = {};

    for (let i = 0; i < routeParts.length; i++) {
      const routePart = routeParts[i];
      const actualPart = actualParts[i];

      if (
        routePart.startsWith(':')
      ) {
        const paramName =
          routePart.substring(1);

        params[paramName] =
          decodeURIComponent(actualPart);

        continue;
      }

      if (
        routePart !== actualPart
      ) {
        return undefined;
      }
    }

    return params;
  }

  private normalizePath(
    path: string,
  ): string {
    return path
      .replace(/^\/+/, '')
      .replace(/\/+$/, '');
  }
}