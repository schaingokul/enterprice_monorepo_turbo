
import {
  ReverseGeocodingService,
} from './ReverseGeocodingService';

import {
  GoogleGeocodingProvider,
} from './providers/GoogleGeocodingProvider';

import {
  BackendGeocodingProvider,
} from './providers/BackendGeocodingProvider';

import { NominatimGeocodingProvider } from './providers/NominatimGeocodingProvider';

type GeocodingProviderType =
  | 'nominatim'
  | 'google'
  | 'backend';


// const ACTIVE_PROVIDER: GeocodingProviderType = 'nominatim';
const ACTIVE_PROVIDER: GeocodingProviderType = 'google';
// const ACTIVE_PROVIDER: GeocodingProviderType = 'backend';

const GOOGLE_GEOCODING_API_KEY = 'AIzaSyBgTqx9_zhIIFzRC1RX5e8l6l0slTeJD3A';

const providers = {

  nominatim: new NominatimGeocodingProvider(),

  google: new GoogleGeocodingProvider(
    GOOGLE_GEOCODING_API_KEY,
  ),

  backend: new BackendGeocodingProvider(
    'https://YOUR_BACKEND_URL',
  ),
};

const geocodingProvider = providers[ACTIVE_PROVIDER];

export const reverseGeocodingService =
  new ReverseGeocodingService(geocodingProvider);
