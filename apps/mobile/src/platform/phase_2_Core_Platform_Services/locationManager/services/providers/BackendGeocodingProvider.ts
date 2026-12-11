
import type {
  AddressDetails,
  Coordinates,
  ReverseGeocodingProvider,
} from '../ReverseGeocodingService';

export class BackendGeocodingProvider
  implements ReverseGeocodingProvider
{
  constructor(
    private readonly baseUrl: string,
  ) {}

  async getAddress(
    coordinates: Coordinates,
  ): Promise<AddressDetails> {
    const query = new URLSearchParams({
      latitude: String(coordinates.latitude),
      longitude: String(coordinates.longitude),
    });

    const response = await fetch(
      `${this.baseUrl}/api/geocoding/reverse?${query.toString()}`,
    );

    if (!response.ok) {
      throw new Error(
        `Reverse geocoding failed: HTTP ${response.status}`,
      );
    }

    return (await response.json()) as AddressDetails;
  }
}
