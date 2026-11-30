
import React, { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Text,
  View,
} from 'react-native';

import type { StorageEngine } from './StorageEngine';

import {StorageTestScreen} from './StorageTestScreen';
import { createStorageServices } from './storageBootstrap/storageServices';


import storageBootstrapConfig from './storageBootstrap/storageBootstrap';

import { DevelopmentEncryptionKeyResolver } from './plugins/encryption/DevelopmentEncryptionKeyResolver';
import { DatabaseInitializer } from './storageBootstrap/DatabaseInitializer';
import { providerRuntimeDependencyResolver } from './providers/providerRuntimeDependencies';
import CacheTestScreen from './CacheTestScreen';

import { pluginConfiguration, storagePluginIds } from './storageBootstrap/storageConfiguration';
import EncryptionTestScreen from './EncryptionTestScreen';
import { createEncryptionKeyResolver } from './plugins/encryption/encryptionConfiguration';
import AnalyticsTestScreen from './AnalyticsTestScreen';
import { EventTestScreen } from './EventTestScreen';



type StorageServices = ReturnType<typeof createStorageServices>;

interface StorageTestRouteProps {
  storageEngine: StorageEngine;
}

const StorageTestRoute: React.FC<StorageTestRouteProps> = ({
  storageEngine,
}) => {

  console.log('[StorageTestRoute] Component rendered');

  console.log('[StorageTestRoute] Received props:', {
    storageEngineExists: !!storageEngine,
    engineName: storageEngine?.name,
    initializeAvailable:
      typeof storageEngine?.initialize === 'function',
  });

  const [services, setServices] =
    useState<StorageServices | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    
const initializeStorage = async (): Promise<void> => {
  try {
    console.log('[StorageTestRoute] STEP 1: Checking StorageEngine');

    if (!storageEngine) {
      throw new Error('StorageEngine instance was not provided.');
    }

    // PHASE 1: Initialize SDK core
    console.log('[StorageTestRoute] STEP 2: Initializing core');

    await storageEngine.initialize();

    console.log('[StorageTestRoute] Core initialized:', {
      initialized: storageEngine.isInitialized(),
    });

    // PHASE 2: Initialize application database
    await DatabaseInitializer.initialize();

    const encryptionKeyResolver = createEncryptionKeyResolver();

    // PHASE 2: Configure application storage
    console.log('[StorageTestRoute] STEP 3: Configuring application storage');

    await storageEngine.configure(
      storageBootstrapConfig,
      encryptionKeyResolver,
      providerRuntimeDependencyResolver,
    );

    console.log('[StorageTestRoute] Configuration completed:', {
      configured: storageEngine.isConfigured(),
    });

    // PHASE 3: Start storage engine
    console.log('[StorageTestRoute] STEP 4: Starting StorageEngine');

    await storageEngine.start();

    // PHASE 4: Retrieve configured router
    console.log('[StorageTestRoute] STEP 5: Retrieving router');

    const router = storageEngine.getStorageRouter();
    const events = storageEngine.getEventDispatcher();

    console.log('[StorageTestRoute] Router retrieved:', !!router);

    // PHASE 5: Create application storage services
    console.log('[StorageTestRoute] STEP 6: Creating services');

    const createdServices = createStorageServices({
      router,
      events,
    });

    console.log('[StorageTestRoute] Services created:', {
      auth: !!createdServices.auth,
      profileAsync: !!createdServices.async,
      secureAuth: !!createdServices.secureAuth,
    });

    if (active) {
      setServices(createdServices);
    }
  } catch (err: unknown) {
    console.error(
      '[StorageTestRoute] Initialization failed:',
      err,
    );

    if (active) {
      setError(
        err instanceof Error ? err.message : String(err),
      );
    }
  } finally {
    if (active) {
      setLoading(false);
    }
  }
};


    void initializeStorage();

    return () => {
      active = false;
    };
  }, [storageEngine]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>
          Initializing Storage SDK...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>
          Storage initialization failed
        </Text>
        <Text style={styles.errorMessage}>
          {error}
        </Text>
      </View>
    );
  }

  if (!services) {
    return null;
  }

  // Cache 
    const cacheManager = storageEngine.getCacheManager(
    storagePluginIds.cache,
  );

  const cachePluginConfig = pluginConfiguration.find(
    plugin => plugin.name === storagePluginIds.cache,
  );

  const cacheStrategy =
    typeof cachePluginConfig?.config?.strategy === 'string'
      ? cachePluginConfig.config.strategy
      : 'memory';


      // Encryption 
      const encryptionManager = storageEngine.getEncryptionManager(
  storagePluginIds.encryption,
);

// Analytics
const analyticsPlugin = storageEngine.getAnalyticsPlugin(
  storagePluginIds.analytics,
);

const router = storageEngine.getStorageRouter();
const events = storageEngine.getEventDispatcher();

const createdServices = createStorageServices({
  router,
  events,
});

return (
  <>
  {/* <StorageTestScreen services={services} /> */}
  {/* <CacheTestScreen cacheManager={cacheManager} strategy={cacheStrategy} /> */}
  {/* <EncryptionTestScreen encryptionManager={encryptionManager} /> */}
  {/* <AnalyticsTestScreen analyticsPlugin={analyticsPlugin} /> */}
  <EventTestScreen events={events} services={createdServices} />
  </>
)


};

const styles = {
  center: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
  },
  errorTitle: {
    color: '#DC2626',
    fontWeight: '700' as const,
    fontSize: 16,
  },
  errorMessage: {
    marginTop: 10,
    textAlign: 'center' as const,
  },
};

export default StorageTestRoute;
