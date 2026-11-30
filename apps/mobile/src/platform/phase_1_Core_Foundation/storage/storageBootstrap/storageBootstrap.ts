
import { StorageContextBuilder } from '../core/StorageContextBuilder';
import { storageEnvironmentResolver } from './storageEnvironment';

import {
  storageConfiguration,
  providerConfiguration,
  pluginConfiguration,
} from './storageConfiguration';

// ============================================================
// 1. ENVIRONMENT
// ============================================================

export const environmentResolver = storageEnvironmentResolver;

// ============================================================
// 2. APPLICATION STORAGE CONTEXTS
// ============================================================

export const applicationStorageContexts = {
  auth: new StorageContextBuilder(environmentResolver)
    .setModule('authentication')
    .setFeature('credentials')
    .setVersion('v1')
    .setScope('tenant')
    .build(),


    profileAsync: new StorageContextBuilder(environmentResolver)
    .setModule('async-testing')
    .setFeature('crud')
    .setVersion('v1')
    .setScope('tenant')
    .build(),

  secureAuth: new StorageContextBuilder(environmentResolver)
    .setModule('authentication')
    .setFeature('secure-credentials')
    .setVersion('v1')
    .setScope('tenant')
    .build(),

  profileSQLite: new StorageContextBuilder(environmentResolver)
  .setModule('employee-data')
  .setFeature('records')
  .setVersion('v1')
  .setScope('tenant')
  .build(),

} as const;

export type StorageContexts = typeof applicationStorageContexts;

export type StorageContextName = keyof StorageContexts;

// ============================================================
// 3. PROVIDER SELECTION
// ============================================================

export const storageSelectProvider = {
  defaultProvider: 'hrms-preferences',

  routes: [
    {
      context: applicationStorageContexts.auth,
      provider: 'hrms-preferences',
    },
    
    {
      context: applicationStorageContexts.profileAsync,
      provider: 'hrms-async-storage',
    },

    {
      context: applicationStorageContexts.secureAuth,
      provider: 'hrms-secure-storage',
    },

    // {
    // context: applicationStorageContexts.profileSQLite,
    // provider: 'hrms-sqlite',
    // },
      
  ],
} as const;

// ============================================================
// 4. COMPLETE BOOTSTRAP CONFIGURATION
// ============================================================

export const storageBootstrapConfig = {
  environment: environmentResolver,

  configuration: storageConfiguration,

  contexts: applicationStorageContexts,

  providerSelection: storageSelectProvider,
} as const;

// ============================================================
// 5. EXPORTS
// ============================================================

export {
  storageConfiguration,
  providerConfiguration,
  pluginConfiguration,
};

export default storageBootstrapConfig;

// /**
//  * ============================================================
//  * STORAGE SDK - APPLICATION BOOTSTRAP CONFIGURATION
//  * ============================================================
//  *
//  * Responsibilities:
//  * 1. Environment configuration
//  * 2. Provider configuration
//  * 3. Plugin configuration
//  * 4. Application storage contexts
//  * 5. Provider selection and routing
//  * 6. Complete bootstrap configuration
//  *
//  * Note:
//  * EnvironmentResolver is reused from the existing project.
//  */

// // ============================================================
// // 1. IMPORTS
// // ============================================================

// import { StorageContextBuilder } from '../core/StorageContextBuilder';
// import { storageEnvironmentResolver } from './storageEnvironment';

// // ============================================================
// // 2. ENVIRONMENT CONFIGURATION
// // ============================================================

// export const environmentResolver = storageEnvironmentResolver;

// // ============================================================
// // 3. STORAGE PROVIDER CONFIGURATION
// // ============================================================

// export const providerConfiguration = [
//   {
//     name: 'hrms-preferences',
//     type: 'mmkv',
//     enabled: true,
//     priority: 1,
//     config: {
//       mmkv: {
//         readOnly: false,
//       },
//     },
//   },

//   // {
//   //   name: 'hrms-async',
//   //   type: 'async-storage',
//   //   enabled: true,
//   //   priority: 2,
//   //   config: {
//   //     id: 'hrms-async',
//   //     prefix: 'hrms',
//   //   },
//   // },

//   // {
//   //   name: 'hrms-secure',
//   //   type: 'secure-storage',
//   //   enabled: true,
//   //   priority: 3,
//   //   config: {
//   //     service: 'com.hrms.secure',
//   //     prefix: 'hrms-secure',
//   //   },
//   // },

//   // {
//   //   name: 'hrms-database',
//   //   type: 'sqlite',
//   //   enabled: true,
//   //   priority: 4,
//   //   config: {
//   //     name: 'hrms-storage.db',
//   //     location: 'default',
//   //   },
//   // },
// ];

// // ============================================================
// // 4. STORAGE PLUGIN CONFIGURATION
// // ============================================================

// export const pluginConfiguration = [
//   {
//     name: 'hrms-cache',
//     type: 'cache',
//     enabled: true,
//     order: 1,
//     initializeOnStartup: true,
//     config: {
//       strategy: 'two-level',

//       memory: {
//         enabled: true,
//         maxEntries: 500,
//         defaultTTL: 5 * 60 * 1000,
//         evictionPolicy: 'LRU',
//       },

//       persistent: {
//         enabled: true,
//         provider: 'hrms-preferences',
//         defaultTTL: 60 * 60 * 1000,
//       },

//       cleanupInterval: 60 * 1000,
//     },
//   },

//   {
//     name: 'storage-encryption',
//     type: 'encryption',
//     enabled: true,
//     order: 2,
//     initializeOnStartup: true,
//   },

//   {
//     name: 'storage-ttl',
//     type: 'ttl',
//     enabled: true,
//     order: 3,
//   },

//   {
//     name: 'storage-analytics',
//     type: 'analytics',
//     enabled: false,
//   },

//   {
//     name: 'background-sync',
//     type: 'sync',
//     enabled: false,
//     initializeOnStartup: false,
//   },
// ];

// // ============================================================
// // 5. COMPLETE STORAGE CONFIGURATION
// // ============================================================

// export const storageConfiguration = {
//   platform: 'mobile',
//   debug: true,

//   defaultNamespace: 'hrms',
//   defaultProvider: 'hrms-preferences',

//   providers: providerConfiguration,
//   plugins: pluginConfiguration,
// };

// // ============================================================
// // 6. APPLICATION STORAGE CONTEXTS
// // ============================================================

// export const applicationStorageContexts = {
//   // ----------------------------------------------------------
//   // Authentication
//   // ----------------------------------------------------------

//   auth: new StorageContextBuilder(environmentResolver)
//     .setModule('authentication')
//     .setFeature('credentials')
//     .setVersion('v1')
//     .setScope('tenant')
//     .build(),

//   // // ----------------------------------------------------------
//   // // Employee
//   // // ----------------------------------------------------------

//   // employeeProfile: new StorageContextBuilder(environmentResolver)
//   //   .setModule('employee')
//   //   .setFeature('profile')
//   //   .setVersion('v1')
//   //   .setScope('tenant')
//   //   .build(),

//   // employeeAttendance: new StorageContextBuilder(environmentResolver)
//   //   .setModule('employee')
//   //   .setFeature('attendance')
//   //   .setVersion('v1')
//   //   .setScope('tenant')
//   //   .build(),

//   // employeePayroll: new StorageContextBuilder(environmentResolver)
//   //   .setModule('employee')
//   //   .setFeature('payroll')
//   //   .setVersion('v1')
//   //   .setScope('tenant')
//   //   .build(),

//   // employeeLeave: new StorageContextBuilder(environmentResolver)
//   //   .setModule('employee')
//   //   .setFeature('leave')
//   //   .setVersion('v1')
//   //   .setScope('tenant')
//   //   .build(),

//   // // ----------------------------------------------------------
//   // // Application
//   // // ----------------------------------------------------------

//   // preferences: new StorageContextBuilder(environmentResolver)
//   //   .setModule('application')
//   //   .setFeature('preferences')
//   //   .setVersion('v1')
//   //   .setScope('tenant')
//   //   .build(),

//   // onboarding: new StorageContextBuilder(environmentResolver)
//   //   .setModule('application')
//   //   .setFeature('onboarding')
//   //   .setVersion('v1')
//   //   .setScope('tenant')
//   //   .build(),
// } as const;

// export type StorageContexts =
//   typeof applicationStorageContexts;

// export type StorageContextName =
//   keyof StorageContexts;

// // ============================================================
// // 7. PROVIDER SELECTION / ROUTING CONFIGURATION
// // ============================================================

// export const storageSelectProvider = {
//   defaultProvider: 'hrms-preferences',

//   routes: [
//     // Authentication -> Secure Storage
//     {
//       context: applicationStorageContexts.auth,
//       provider: 'hrms-preferences',
//     },

//     // Employee -> SQLite
//     // {
//     //   context: applicationStorageContexts.employeeProfile,
//     //   provider: 'hrms-database',
//     // },

//     // {
//     //   context: applicationStorageContexts.employeeAttendance,
//     //   provider: 'hrms-database',
//     // },

//     // {
//     //   context: applicationStorageContexts.employeePayroll,
//     //   provider: 'hrms-database',
//     // },

//     // {
//     //   context: applicationStorageContexts.employeeLeave,
//     //   provider: 'hrms-database',
//     // },

//     // // Preferences -> MMKV
//     // {
//     //   context: applicationStorageContexts.preferences,
//     //   provider: 'hrms-preferences',
//     // },

//     // // Onboarding -> AsyncStorage
//     // {
//     //   context: applicationStorageContexts.onboarding,
//     //   provider: 'hrms-async',
//     // },
//   ],
// };

// // ============================================================
// // 8. COMPLETE BOOTSTRAP CONFIGURATION
// // ============================================================

// export const storageBootstrapConfig = {
//   environment: environmentResolver,

//   configuration: storageConfiguration,

//   contexts: applicationStorageContexts,

//   providerSelection: storageSelectProvider,
// };

// // ============================================================
// // 9. EXPORTS
// // ============================================================

// export default storageBootstrapConfig;
