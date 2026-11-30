import type { StorageNamespace } from './StorageNamespace';
import type { ProviderType } from './ProviderType';
import type { SerializerType } from './SerializerType';
import type { PluginType } from './PluginType';

export interface StorageOptions {
  namespace?: StorageNamespace;
  provider?: ProviderType;
  serializers?: readonly SerializerType[];
  plugins?: readonly PluginType[];
  ttl?: number;
}
