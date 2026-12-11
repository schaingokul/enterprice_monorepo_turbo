import { AddressDetails, Coordinates, ReverseGeocodingProvider } from "../ReverseGeocodingService";

interface NominatimResponse {
  display_name?: string;
  address?: {
    road?: string;
    residential?: string;
    pedestrian?: string;
    neighbourhood?: string;
    suburb?: string;
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    state_district?: string;
    county?: string;
    state?: string;
    postcode?: string;
    country?: string;
  };
  error?: string;
}

export class NominatimGeocodingProvider
  implements ReverseGeocodingProvider
{
  async getAddress(
    coordinates: Coordinates,
  ): Promise<AddressDetails> {
    const { latitude, longitude } = coordinates;

    const url =
      'https://nominatim.openstreetmap.org/reverse' +
      `?format=jsonv2` +
      `&lat=${latitude}` +
      `&lon=${longitude}` +
      '&zoom=18' +
      '&addressdetails=1';

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `Nominatim failed: HTTP ${response.status}`,
      );
    }

    const data: NominatimResponse =
      await response.json();

    if (!data.address || !data.display_name) {
      throw new Error(
        data.error || 'No address found.',
      );
    }

    const address = data.address;

    return {
      displayName: data.display_name,

      road:
        address.road ||
        address.residential ||
        address.pedestrian,

      neighbourhood: address.neighbourhood,
      suburb: address.suburb,

      city:
        address.city ||
        address.town ||
        address.village ||
        address.municipality,

      district:
        address.state_district ||
        address.county,

      state: address.state,
      postcode: address.postcode,
      country: address.country,
    };
  }
}
