
import type { RoutingStrategy } from './RoutingStrategy';
import type { StorageRequest } from '../foundation/types/StorageRequest';

export class ContextRoutingStrategy implements RoutingStrategy {
  constructor(
    private readonly defaultProvider?: string,
  ) {}

  resolve(request: StorageRequest): string {
    const providerId = request.providerId ?? this.defaultProvider;

    if (!providerId) {
      throw new Error(
        'Unable to route storage request: no provider ID was supplied.',
      );
    }

    return providerId;
  }
}
