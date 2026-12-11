
export interface AddressDetails {
  displayName: string;
  road?: string;
  neighbourhood?: string;
  suburb?: string;
  city?: string;
  district?: string;
  state?: string;
  postcode?: string;
  country?: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface ReverseGeocodingProvider {
  getAddress(
    coordinates: Coordinates,
  ): Promise<AddressDetails>;
}

export class ReverseGeocodingService {
  constructor(
    private readonly provider: ReverseGeocodingProvider,
  ) {}

  async getAddress(
    latitude: number,
    longitude: number,
  ): Promise<AddressDetails> {
    this.validateCoordinates(latitude, longitude);

    return this.provider.getAddress({
      latitude,
      longitude,
    });
  }

  private validateCoordinates(
    latitude: number,
    longitude: number,
  ): void {
    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      throw new Error('Invalid latitude or longitude.');
    }
  }
}


// export interface AddressDetails {
//   displayName: string;
//   road?: string;
//   neighbourhood?: string;
//   suburb?: string;
//   city?: string;
//   district?: string;
//   state?: string;
//   postcode?: string;
//   country?: string;
// }

// interface NominatimAddress {
//   road?: string;
//   residential?: string;
//   pedestrian?: string;
//   footway?: string;
//   path?: string;
//   unclassified?: string;
//   living_street?: string;
//   secondary?: string;
//   tertiary?: string;
//   primary?: string;
//   neighbourhood?: string;
//   suburb?: string;
//   city?: string;
//   town?: string;
//   village?: string;
//   municipality?: string;
//   state_district?: string;
//   county?: string;
//   state?: string;
//   postcode?: string;
//   country?: string;
// }

// interface NominatimResponse {
//   display_name?: string;
//   address?: NominatimAddress;
//   error?: string;
// }

// export async function getAddressFromCoordinates(
//   latitude: number,
//   longitude: number,
// ): Promise<AddressDetails> {
//   if (
//     !Number.isFinite(latitude) ||
//     !Number.isFinite(longitude) ||
//     latitude < -90 ||
//     latitude > 90 ||
//     longitude < -180 ||
//     longitude > 180
//   ) {
//     throw new Error('Invalid latitude or longitude.');
//   }

//   const url =
//     'https://nominatim.openstreetmap.org/reverse' +
//     `?format=jsonv2` +
//     `&lat=${encodeURIComponent(latitude)}` +
//     `&lon=${encodeURIComponent(longitude)}` +
//     '&zoom=18' +
//     '&addressdetails=1' +
//     '&accept-language=en';

//   const response = await fetch(url, {
//     headers: {
//       'User-Agent': 'SmartHRMS/1.0',
//     },
//   });

//   if (!response.ok) {
//     throw new Error(
//       `Address lookup failed: HTTP ${response.status}`,
//     );
//   }

//   const data: NominatimResponse = await response.json();

//   console.log('Nominatim complete response:', data);

//   if (!data.address || !data.display_name) {
//     throw new Error(
//       data.error || 'No address found for these coordinates.',
//     );
//   }

//   const address = data.address;

//   // Check multiple possible OpenStreetMap street fields.
//   const street =
//     address.road ||
//     address.residential ||
//     address.pedestrian ||
//     address.unclassified ||
//     address.living_street ||
//     address.secondary ||
//     address.tertiary ||
//     address.primary ||
//     address.footway ||
//     address.path;

//   const result: AddressDetails = {
//     displayName: data.display_name,
//     road: street,
//     neighbourhood: address.neighbourhood,
//     suburb: address.suburb,
//     city:
//       address.city ||
//       address.town ||
//       address.village ||
//       address.municipality,
//     district: address.state_district || address.county,
//     state: address.state,
//     postcode: address.postcode,
//     country: address.country,
//   };

//   console.log('Extracted street:', result.road);
//   console.log('Extracted address:', result);

//   return result;
// }
