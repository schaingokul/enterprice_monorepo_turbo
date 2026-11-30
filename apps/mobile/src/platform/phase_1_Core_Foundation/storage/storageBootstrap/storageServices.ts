

import { StorageService } from '../core/StorageService';
import { StorageManager } from '../core/StorageManager';

import type { StorageRouter } from '../router/StorageRouter';
import { EventDispatcher } from '../foundation';

import { applicationStorageContexts } from './storageBootstrap';


// ============================================================
// 1. STORAGE SERVICE DEPENDENCIES
// ============================================================

export interface StorageServiceDependencies {
  router: StorageRouter;
  events: EventDispatcher;
}

// ============================================================
// 2. CREATE APPLICATION STORAGE SERVICES
// ============================================================

export function createStorageServices(
  dependencies: StorageServiceDependencies,
) {
  const { router, events } = dependencies;

  // ----------------------------------------------------------
  // AUTHENTICATION STORAGE
  // ----------------------------------------------------------

  const auth = new StorageService(
    new StorageManager(
      applicationStorageContexts.auth,
      router,
      events
    ),
  );

  // ----------------------------------------------------------
  // PROFILE STORAGE
  // ----------------------------------------------------------

  const profileAsync = new StorageService(
    new StorageManager(
      applicationStorageContexts.profileAsync,
      router,
      events
    ),
  );

  const secureAuth = new StorageService(
    new StorageManager(
      applicationStorageContexts.secureAuth,
      router,
      events
    ),
  );

  const profileSQLite = new StorageService(
    new StorageManager(
      applicationStorageContexts.profileSQLite,
      router,
      events
    ),
  );

  // ----------------------------------------------------------
  // RETURN SERVICES
  // ----------------------------------------------------------

  return {
    auth,
    async: profileAsync,
    secureAuth,
    sqlite: profileSQLite,
  };
}


// import { StorageService } from '../core/StorageService';
// import { StorageManager } from '../core/StorageManager';

// import type { StorageRouter } from '../router/StorageRouter';
// import type { IStorageProvider } from '../foundation';

// import { applicationStorageContexts } from './storageBootstrap';

// // ============================================================
// // 1. STORAGE SERVICE DEPENDENCIES
// // ============================================================

// export interface StorageServiceDependencies {
//   router: StorageRouter;

//   providers: {
//     preferences: IStorageProvider;
//     asyncStorage: IStorageProvider;
//   };

// }

// // ============================================================
// // 2. CREATE APPLICATION STORAGE SERVICES
// // ============================================================

// export function createStorageServices(
//   dependencies: StorageServiceDependencies,
// ) {
//   const { router, providers } = dependencies;

//   // ----------------------------------------------------------
//   // AUTHENTICATION STORAGE
//   // ----------------------------------------------------------

//   const auth = new StorageService(
//     new StorageManager(
//       providers.preferences,
//       applicationStorageContexts.auth,
//       undefined,
//       router,
//     ),
//   );

//   const profileAsync = new StorageService(
//   new StorageManager(
//     providers.asyncStorage,
//     applicationStorageContexts.profileAsync,
//     undefined,
//     router,
//   ),
// );

//   // ----------------------------------------------------------
//   // RETURN SERVICES
//   // ----------------------------------------------------------

//   return {
//     auth,
//     async: profileAsync
//   };
// }
