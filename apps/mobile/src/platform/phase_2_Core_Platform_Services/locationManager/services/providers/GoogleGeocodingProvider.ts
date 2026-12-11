

import type {
  AddressDetails,
  Coordinates,
  ReverseGeocodingProvider,
} from '../ReverseGeocodingService';

interface GoogleAddressComponent {
  long_name: string;
  short_name: string;
  types: string[];
}

interface GoogleGeocodingResult {
  formatted_address: string;
  address_components: GoogleAddressComponent[];
}

interface GoogleGeocodingResponse {
  status: string;
  results: GoogleGeocodingResult[];
  error_message?: string;
}

export class GoogleGeocodingProvider
  implements ReverseGeocodingProvider
{
  constructor(
    private readonly apiKey: string,
  ) {}

  async getAddress(
    coordinates: Coordinates,
  ): Promise<AddressDetails> {
    const { latitude, longitude } = coordinates;

    const url =
      'https://maps.googleapis.com/maps/api/geocode/json' +
      `?latlng=${latitude},${longitude}` +
      `&key=${this.apiKey}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `Google API HTTP error: ${response.status}`,
      );
    }

    const data: GoogleGeocodingResponse =
      await response.json();

    if (data.status !== 'OK' || !data.results.length) {
      throw new Error(
        data.error_message || `Geocoding failed: ${data.status}`,
      );
    }

    const result = data.results[0];
    const components = result.address_components;

    const getComponent = (...types: string[]) =>
      components.find(component =>
        types.some(type => component.types.includes(type)),
      )?.long_name;

    return {
      displayName: result.formatted_address,
      road: getComponent('route'),
      neighbourhood: getComponent('neighborhood'),
      suburb: getComponent(
        'sublocality_level_2',
        'sublocality',
      ),
      city: getComponent('locality', 'postal_town'),
      district: getComponent('administrative_area_level_2'),
      state: getComponent('administrative_area_level_1'),
      postcode: getComponent('postal_code'),
      country: getComponent('country'),
    };
  }
}
