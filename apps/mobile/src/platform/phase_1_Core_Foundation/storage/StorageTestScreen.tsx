import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

// Adjust these two relative paths if StorageTestScreen.tsx lives
// in a different folder in your project.
import { useStorage } from './hooks/useStorage';
import type { StorageService } from './core/StorageService';


// ======================================================
// TYPES
// ======================================================

type TestStatus = 'idle' | 'loading' | 'success' | 'failed'  | 'skipped';

type OperationId =
  | 'set'
  | 'get'
  | 'update'
  | 'has'
  | 'delete'
  | 'clear';

type StorageTarget = 'auth' | 'async' | 'secureAuth' | 'sqlite';

interface StorageTestScreenProps {
  services: {
    auth: StorageService;
    async: StorageService;
    secureAuth: StorageService;
    sqlite: StorageService;
  };
}

interface OperationResult {
  status: TestStatus;
  message: string;
  provider: string;
}

interface TestValue {
  [key: string]: string | number | boolean | null;
  version: number;
  label: string;
}


// ======================================================
// CONSTANTS
// ======================================================

const AUTH_PROVIDER = 'hrms-preferences (MMKV)';
const ASYNC_PROVIDER = 'hrms-async-storage (AsyncStorage)';
const SECURE_AUTH_PROVIDER = 'hrms-secure-storage (Keychain)';
const SQLITE_PROVIDER = 'hrms-sqlite (SQLite)';

const STORAGE_TARGETS: StorageTarget[] = ['auth', 'async', 'secureAuth','sqlite', ];

const OPERATION_IDS: OperationId[] = [
  'set',
  'get',
  'update',
  'has',
  'delete',
  'clear',
];

const OPERATION_LABELS: Record<OperationId, string> = {
  set: 'Set',
  get: 'Get',
  update: 'Update',
  has: 'Has',
  delete: 'Delete',
  clear: 'Clear',
};

const STORAGE_TARGET_CONFIG = {
  auth: {
    operations: ['set', 'get', 'update', 'has', 'delete'] as const,
    skippedOperations: {
      clear: 'CLEAR skipped to protect authentication data.',
    },
  },
  async: {
    operations: OPERATION_IDS,
    skippedOperations: {},
  },
  secureAuth: {
    operations: ['set', 'get', 'update', 'has', 'delete'] as const,
    skippedOperations: {
      clear: 'CLEAR skipped to protect secure authentication credentials.',
    },
  },
  sqlite: {
    operations: OPERATION_IDS,
    skippedOperations: {},
  },
} as const;

const OPERATION_DESCRIPTIONS: Record<OperationId, string> = {
  set: 'Save a temporary value.',
  get: 'Retrieve and verify the saved value.',
  update: 'Modify the existing stored value.',
  has: 'Check whether the key exists.',
  delete: 'Delete the temporary key.',
  clear: 'Clear the dedicated test namespace.',
};

const PROVIDER_NAMES: Record<StorageTarget, string> = {
  auth: AUTH_PROVIDER,
  async: ASYNC_PROVIDER,
  secureAuth: SECURE_AUTH_PROVIDER,
  sqlite: SQLITE_PROVIDER
};

type TestResults = Record<
  StorageTarget,
  Record<OperationId, OperationResult>
>;

const initialResults = (): TestResults => {
  const createProviderResults = (
    provider: string,
  ): Record<OperationId, OperationResult> => ({
    set: {
      status: 'idle',
      message: 'Not tested yet',
      provider,
    },
    get: {
      status: 'idle',
      message: 'Not tested yet',
      provider,
    },
    update: {
      status: 'idle',
      message: 'Not tested yet',
      provider,
    },
    has: {
      status: 'idle',
      message: 'Not tested yet',
      provider,
    },
    delete: {
      status: 'idle',
      message: 'Not tested yet',
      provider,
    },
    clear: {
      status: 'idle',
      message: 'Not tested yet',
      provider,
    },
  });

  return {
    auth: createProviderResults(AUTH_PROVIDER),
    async: createProviderResults(ASYNC_PROVIDER),
    secureAuth: createProviderResults(SECURE_AUTH_PROVIDER),
    sqlite: createProviderResults(SQLITE_PROVIDER),
  };
};

// ======================================================
// COMPONENT
// ======================================================

export const StorageTestScreen: React.FC<StorageTestScreenProps> = ({
  services,
}) => {
  // ====================================================
  // STORAGE SERVICES
  // ====================================================

  const authStorage = useStorage(services.auth);
  const asyncStorage = useStorage(services.async);
  const secureStorage = useStorage(services.secureAuth);
  const sqliteStorage = useStorage(services.sqlite);
  
  // ====================================================
  // SEPARATE TEST KEYS
  // ====================================================

  const authTestKey = useRef(
    `mmkv_crud_test_${Date.now()}`,
  );

  const asyncTestKey = useRef(
    `async_crud_test_${Date.now()}`,
  );

  const authClearKey = useRef(
    `mmkv_clear_test_${Date.now()}`,
  );

  const asyncClearKey = useRef(
    `async_clear_test_${Date.now()}`,
  );

   const secureAuthTestKey = useRef(
    `secureAuth_crud_test_${Date.now()}`,
  );

   const secureAuthClearKey = useRef(
    `secureAuth_clear_test_${Date.now()}`,
  );

    const sqliteTestKey = useRef(
    `sqlite_crud_test_${Date.now()}`,
  );

  const sqliteClearKey = useRef(
    `sqlite_clear_test_${Date.now()}`,
  );

  const expectedLabels = useRef<
    Record<StorageTarget, string>
  >({
    auth: 'Before update',
    async:'Before update',
    secureAuth:'Before update',
    sqlite: 'Before update',
  });

  // ====================================================
  // STATE
  // ====================================================

  const [results, setResults] = useState<TestResults>(
    initialResults,
  );

  const [running, setRunning] = useState(false);

  // ====================================================
  // SERVICE AND KEY RESOLVERS
  // ====================================================

const getStorage = (target: StorageTarget) => {
  switch (target) {
    case 'auth':
      return authStorage;

    case 'async':
      return asyncStorage;

     case 'secureAuth':
      return secureStorage;

    case 'sqlite':
      return sqliteStorage;

    default: {
      const exhaustiveCheck: never = target;
      throw new Error(`Unsupported storage target: ${exhaustiveCheck}`);
    }
  }
};

const getTestKey = (target: StorageTarget): string => {
  switch (target) {
    case 'auth':
      return authTestKey.current;

    case 'async':
      return asyncTestKey.current;

    case 'secureAuth':
      return secureAuthTestKey.current;
    
    case 'sqlite':
      return sqliteTestKey.current;
  }
};

const getClearKey = (target: StorageTarget): string => {
  switch (target) {
    case 'auth':
      return authClearKey.current;

    case 'async':
      return asyncClearKey.current;
    
    case 'secureAuth':
      return secureAuthClearKey.current;

    case 'sqlite':
      return sqliteClearKey.current;
  }
};

  // ====================================================
  // RESULT HANDLERS
  // ====================================================

  const updateResult = (
    target: StorageTarget,
    id: OperationId,
    status: TestStatus,
    message: string,
  ): void => {
    setResults(previous => ({
      ...previous,
      [target]: {
        ...previous[target],
        [id]: {
          ...previous[target][id],
          status,
          message,
        },
      },
    }));
  };

  const failOperation = (
    target: StorageTarget,
    id: OperationId,
    message: string,
  ): false => {
    updateResult(target, id, 'failed', message);

    Alert.alert(
      `${PROVIDER_NAMES[target]} - ${OPERATION_LABELS[id]} Failed`,
      message,
      [{ text: 'OK' }],
    );

    return false;
  };

  // ====================================================
  // OPERATION EXECUTOR
  // ====================================================

  const runOperation = async (
    target: StorageTarget,
    id: OperationId,
  ): Promise<boolean> => {
    const storage = getStorage(target);
    const testKey = getTestKey(target);
    const clearKey = getClearKey(target);

    const initialValue: TestValue = {
      version: 1,
      label: 'Before update',
    };

    updateResult(
      target,
      id,
      'loading',
      'Running test...',
    );

    console.log(
      `[StorageTest][${target}] ${id.toUpperCase()} started`,
    );

    try {
      switch (id) {
        // ==============================================
        // SET
        // ==============================================

        case 'set': {
          expectedLabels.current[target] = 'Before update';

          const result = await storage.set(
            testKey,
            initialValue,
          );

          if (!result.success) {
            return failOperation(
              target,
              id,
              'Could not save the test value.',
            );
          }

          updateResult(
            target,
            id,
            'success',
            'Value saved successfully.',
          );

          break;
        }

        // ==============================================
        // GET
        // ==============================================

        case 'get': {
          const result = await storage.get<TestValue>(
            testKey,
          );

          if (!result.success) {
            return failOperation(
              target,
              id,
              'Could not retrieve the stored value.',
            );
          }

          if (!result.found) {
            return failOperation(
              target,
              id,
              'Test key does not exist. Run SET first.',
            );
          }

          if (
            result.data?.version !== 1 ||
            result.data?.label !== expectedLabels.current[target]
          ) {
            return failOperation(
              target,
              id,
              'GET verification failed. Retrieved value does not match.',
            );
          }

          updateResult(
            target,
            id,
            'success',
            'Stored value retrieved and verified.',
          );

          break;
        }

        // ==============================================
        // UPDATE
        // ==============================================

        case 'update': {
          const exists = await storage.has(testKey);

          if (!exists) {
            return failOperation(
              target,
              id,
              'Test key does not exist. Run SET first.',
            );
          }

          const result = await storage.update<TestValue>(
            testKey,
            {
              label: 'After update',
            },
          );

          if (!result.success) {
            return failOperation(
              target,
              id,
              'UPDATE operation failed.',
            );
          }

          const updatedResult =
            await storage.get<TestValue>(testKey);

          if (
            !updatedResult.success ||
            !updatedResult.found
          ) {
            return failOperation(
              target,
              id,
              'Could not retrieve the value after UPDATE.',
            );
          }

          if (
            updatedResult.data?.version !== 1 ||
            updatedResult.data?.label !== 'After update'
          ) {
            return failOperation(
              target,
              id,
              'UPDATE verification failed.',
            );
          }

          expectedLabels.current[target] = 'After update';

          updateResult(
            target,
            id,
            'success',
            'Value updated and verified successfully.',
          );

          break;
        }

        // ==============================================
        // HAS
        // ==============================================

        case 'has': {
          const exists = await storage.has(testKey);

          if (!exists) {
            return failOperation(
              target,
              id,
              'Key does not exist. Run SET first.',
            );
          }

          updateResult(
            target,
            id,
            'success',
            'Key existence verified successfully.',
          );

          break;
        }

        // ==============================================
        // DELETE
        // ==============================================

        case 'delete': {
          const exists = await storage.has(testKey);

          if (!exists) {
            return failOperation(
              target,
              id,
              'Test key does not exist. Run SET first.',
            );
          }

          const result = await storage.delete(testKey);

          if (!result.success) {
            return failOperation(
              target,
              id,
              'DELETE operation failed.',
            );
          }

          const existsAfterDelete =
            await storage.has(testKey);

          if (existsAfterDelete) {
            return failOperation(
              target,
              id,
              'Key still exists after DELETE.',
            );
          }

          updateResult(
            target,
            id,
            'success',
            'Key deleted and deletion verified.',
          );

          break;
        }

        // ==============================================
        // CLEAR
        // ==============================================

        case 'clear': {
          const writeResult = await storage.set(
            clearKey,
            'temporary-clear-test-value',
          );

          if (!writeResult.success) {
            return failOperation(
              target,
              id,
              'Could not create the temporary clear-test entry.',
            );
          }

          const existsBeforeClear =
            await storage.has(clearKey);

          if (!existsBeforeClear) {
            return failOperation(
              target,
              id,
              'Temporary key was not found before CLEAR.',
            );
          }

          const clearResult = await storage.clear();

          if (!clearResult.success) {
            return failOperation(
              target,
              id,
              'CLEAR operation failed.',
            );
          }

          const existsAfterClear =
            await storage.has(clearKey);

          if (existsAfterClear) {
            return failOperation(
              target,
              id,
              'Test key still exists after CLEAR.',
            );
          }

          updateResult(
            target,
            id,
            'success',
            'Dedicated storage context cleared and verified.',
          );

          break;
        }

        default: {
          return failOperation(
            target,
            id,
            'Unsupported storage operation.',
          );
        }
      }

      console.log(
        `[StorageTest][${target}] ${id.toUpperCase()} SUCCESS`,
      );

      return true;
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : String(error);

            console.error(
            '[StorageTest][sqlite] SET FAILED:',
            error,
          );

          if (error instanceof Error) {
            console.error(
              '[StorageTest][sqlite] Error message:',
              error.message,
            );

            console.error(
              '[StorageTest][sqlite] Error stack:',
              error.stack,
            );
          }

      return failOperation(target, id, message);
    }
  };

  // ====================================================
  // RUN ONE PROVIDER'S COMPLETE TEST SUITE
  // ====================================================

const runProviderTests = async (
  target: StorageTarget,
): Promise<void> => {
  expectedLabels.current[target] = 'Before update';

  const config = STORAGE_TARGET_CONFIG[target];

  // Mark configured operations as skipped.
  for (const [operation, reason] of Object.entries(
    config.skippedOperations,
  )) {
    updateResult(
      target,
      operation as OperationId,
      'skipped',
      reason,
    );
  }

  // Run only the operations enabled for this target.
  for (const id of config.operations) {
    const success = await runOperation(target, id);

    if (!success) {
      console.log(
        `[StorageTest][${target}] Sequence stopped at ${id}`,
      );
      break;
    }
  }
};

  // ====================================================
  // RUN INDIVIDUAL TEST
  // ====================================================

  const runSingleTest = async (
    target: StorageTarget,
    id: OperationId,
  ): Promise<void> => {

    if (running) {
      return;
    }

    const config = STORAGE_TARGET_CONFIG[target];

    if (!config.operations.includes(id as never)) {
      return;
    }

    setRunning(true);

    try {
      await runOperation(target, id);
    } finally {
      setRunning(false);
    }
  };

  // ====================================================
  // RUN ALL TESTS - BOTH PROVIDERS
  // ====================================================

  const runAllTests = async (): Promise<void> => {
    if (running) {
      return;
    }

    setRunning(true);
    setResults(initialResults());

    expectedLabels.current = {
      auth: 'Before update',
      async:'Before update',
      secureAuth:'Before update',
      sqlite: 'Before update'
    };

    console.log(
      '[StorageTest] Starting tests for MMKV and AsyncStorage',
    );

    try {
      for (const target of STORAGE_TARGETS) {
        console.log(
          `[StorageTest] Starting ${PROVIDER_NAMES[target]}`,
        );

        await runProviderTests(target);
      }

      console.log(
        '[StorageTest] Both provider test sequences completed',
      );
    } finally {
      setRunning(false);
    }
  };

  // ====================================================
  // SUMMARY
  // ====================================================

  const allResults = STORAGE_TARGETS.flatMap(target =>
    OPERATION_IDS.map(id => results[target][id]),
  );

  const passed = allResults.filter(
    item => item.status === 'success',
  ).length;

  const failed = allResults.filter(
    item => item.status === 'failed',
  ).length;

  const pending = allResults.filter(
    item => item.status === 'idle',
  ).length;

  // ====================================================
  // STATUS COLOR
  // ====================================================

const getStatusColor = (status: TestStatus): string => {
  switch (status) {
    case 'success':
      return '#16A34A';

    case 'failed':
      return '#DC2626';

    case 'loading':
      return '#D97706';

    case 'skipped':
      return '#64748B';

    default:
      return '#64748B';
  }
};

  // ====================================================
  // OPERATION CARD
  // ====================================================

  const renderOperationCard = (
    target: StorageTarget,
    id: OperationId,
  ) => {
    const result = results[target][id];

    return (
      <View key={`${target}-${id}`} style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>
              {OPERATION_LABELS[id]}
            </Text>

            <Text style={styles.cardDescription}>
              {OPERATION_DESCRIPTIONS[id]}
            </Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: getStatusColor(
                  result.status,
                ),
              },
            ]}
          >
            <Text style={styles.statusText}>
              {result.status.toUpperCase()}
            </Text>
          </View>
        </View>

        <Text style={styles.provider}>
          Provider: {result.provider}
        </Text>

        <Text style={styles.resultMessage}>
          {result.message}
        </Text>

        <Pressable
          style={[
            styles.testButton,
            running && styles.disabledButton,
          ]}
          disabled={running}
          onPress={() => runSingleTest(target, id)}
        >
          {running && result.status === 'loading' ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              Run {OPERATION_LABELS[id]} Test
            </Text>
          )}
        </Pressable>
      </View>
    );
  };

  // ====================================================
  // UI
  // ====================================================

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>
        Storage SDK Testing
      </Text>

      <Text style={styles.subtitle}>
        Independent MMKV , AsyncStorage and Secure Storage testing
      </Text>

      {/* SUMMARY */}

      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>
            {passed}
          </Text>
          <Text style={styles.summaryLabel}>Passed</Text>
        </View>

        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>
            {failed}
          </Text>
          <Text style={styles.summaryLabel}>Failed</Text>
        </View>

        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>
            {pending}
          </Text>
          <Text style={styles.summaryLabel}>Pending</Text>
        </View>
      </View>

      {/* PROVIDER INFORMATION */}

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          Provider 1 - MMKV
        </Text>

        <Text style={styles.infoDescription}>
          Service: authStorage
        </Text>

        <Text style={styles.infoDescription}>
          Provider: {AUTH_PROVIDER}
        </Text>

        <Text style={styles.infoDescription}>
          Operations: Set, Get, Update, Has, Delete, Clear
        </Text>

        <View style={styles.infoDivider} />

        <Text style={styles.infoTitle}>
          Provider 2 - AsyncStorage
        </Text>

        <Text style={styles.infoDescription}>
          Service: testStorage
        </Text>

        <Text style={styles.infoDescription}>
          Provider: {ASYNC_PROVIDER}
        </Text>

        <Text style={styles.infoDescription}>
          Operations: Set, Get, Update, Has, Delete, Clear
        </Text>

         <View style={styles.infoDivider} />

        <Text style={styles.infoTitle}>
          Provider 3 - SecureAuth
        </Text>

        <Text style={styles.infoDescription}>
          Service: Secure Storage Test
        </Text>

        <Text style={styles.infoDescription}>
          Provider: {SECURE_AUTH_PROVIDER}
        </Text>

        <Text style={styles.infoDescription}>
          Operations: Set, Get, Update, Has, Delete, Clear
        </Text>

          <View style={styles.infoDivider} />

        <Text style={styles.infoTitle}>
          Provider 4 - Sqlite Database
        </Text>

        <Text style={styles.infoDescription}>
          Service: SQLite Database Test
        </Text>

        <Text style={styles.infoDescription}>
          Provider: {SQLITE_PROVIDER}
        </Text>

        <Text style={styles.infoDescription}>
          Operations: Set, Get, Update, Has, Delete, Clear
        </Text>

      </View>

      {/* RUN ALL */}

      <Pressable
        style={[
          styles.runAllButton,
          running && styles.disabledButton,
        ]}
        disabled={running}
        onPress={runAllTests}
      >
        {running ? (
          <>
            <ActivityIndicator color="#FFFFFF" />
            <Text style={styles.runAllText}>
              Running Tests...
            </Text>
          </>
        ) : (
          <Text style={styles.runAllText}>
            Run All 18 Storage Tests
          </Text>
        )}
      </Pressable>

      {/* MMKV TESTS */}

      <Text style={styles.sectionTitle}>
        MMKV - Authentication Storage
      </Text>

      {OPERATION_IDS.map(id =>
        renderOperationCard('auth', id),
      )}

      {/* ASYNCSTORAGE TESTS */}

      <Text style={styles.sectionTitle}>
        AsyncStorage - Test Storage
      </Text>

      {OPERATION_IDS.map(id =>
        renderOperationCard('async', id),
      )}

      {/* SECUREAUTHSTORAGE TESTS */}

      <Text style={styles.sectionTitle}>
        SecureAuthStorage - SecureAuth Storage
      </Text>

      {OPERATION_IDS.map(id =>
        renderOperationCard('secureAuth', id),
      )}


        {/* SQLITE DATABSE TORAGE TESTS */}

      <Text style={styles.sectionTitle}>
        Sqlite Database - SQLITE Storage
      </Text>

      {OPERATION_IDS.map(id =>
        renderOperationCard('sqlite', id),
      )}
    </ScrollView>
  );
};

// ======================================================
// STYLES
// ======================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 20,
  },
  summary: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryNumber: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  infoDescription: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 5,
    lineHeight: 19,
  },
  infoDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 14,
  },
  runAllButton: {
    minHeight: 52,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 16,
    marginBottom: 24,
    elevation: 3,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  runAllText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  disabledButton: {
    opacity: 0.55,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 14,
    marginTop: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
  },
  statusBadge: {
    minWidth: 75,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  provider: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 8,
  },
  resultMessage: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 19,
    marginBottom: 14,
  },
  testButton: {
    minHeight: 40,
    backgroundColor: '#0F172A',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
