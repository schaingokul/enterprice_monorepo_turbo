
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  EventDispatcher,
  EVENT_NAMES,
  type EventName,
} from './foundation';

import { createStorageServices } from './storageBootstrap/storageServices';


type StorageServices = ReturnType<typeof createStorageServices>;

interface EventTestScreenProps {
  events: EventDispatcher;
  services: StorageServices;
}

interface EventLog {
  id: string;
  name: string;
  payload: unknown;
  timestamp: string;
}

const EVENT_LIST: EventName[] = [
  EVENT_NAMES.SET,
  EVENT_NAMES.GET,
  EVENT_NAMES.UPDATE,
  EVENT_NAMES.REMOVE,
  EVENT_NAMES.CLEAR,
  EVENT_NAMES.ERROR,
  EVENT_NAMES.INITIALIZED,
  EVENT_NAMES.DESTROYED,
  EVENT_NAMES.STARTED,
  EVENT_NAMES.STOPPED,
];

export const EventTestScreen: React.FC<EventTestScreenProps> = ({
  events,
  services,
}) => {
  const [eventLogs, setEventLogs] = useState<EventLog[]>([]);
  const [status, setStatus] = useState('Waiting for events...');
  const [testKey] = useState(
    `__event_test_${Date.now()}`,
  );

  // --------------------------------------------------
  // EVENT SUBSCRIPTION
  // --------------------------------------------------

  useEffect(() => {
    const unsubscribers = EVENT_LIST.map(eventName =>
      events.on(eventName, payload => {
        const log: EventLog = {
          id: `${Date.now()}-${Math.random()}`,
          name: eventName,
          payload,
          timestamp: new Date().toLocaleTimeString(),
        };

        setEventLogs(previous => [log, ...previous]);
      }),
    );

    return () => {
      unsubscribers.forEach(unsubscribe => unsubscribe());
    };
  }, [events]);

  // --------------------------------------------------
  // STORAGE EVENT TESTS
  // --------------------------------------------------

  const runSetTest = async () => {
    try {
      setStatus('Running SET test...');

      await services.auth.set(testKey, {
        name: 'Event Testing',
        message: 'SET event generated successfully',
      });

      setStatus('SET operation completed');
    } catch (error) {
      setStatus(`SET failed: ${String(error)}`);
    }
  };

  const runGetTest = async () => {
    try {
      setStatus('Running GET test...');

      await services.auth.get(testKey);

      setStatus('GET operation completed');
    } catch (error) {
      setStatus(`GET failed: ${String(error)}`);
    }
  };

  const runUpdateTest = async () => {
    try {
      setStatus('Running UPDATE test...');

      await services.auth.update(testKey, {
        message: 'UPDATE event generated successfully',
      });

      setStatus('UPDATE operation completed');
    } catch (error) {
      setStatus(`UPDATE failed: ${String(error)}`);
    }
  };

  const runDeleteTest = async () => {
    try {
      setStatus('Running REMOVE test...');

      await services.auth.delete(testKey);

      setStatus('REMOVE operation completed');
    } catch (error) {
      setStatus(`REMOVE failed: ${String(error)}`);
    }
  };

  const runHasTest = async () => {
    try {
      setStatus('Running HAS test...');

      const exists = await services.auth.has(testKey);

      setStatus(`HAS operation completed. Exists: ${exists}`);
    } catch (error) {
      setStatus(`HAS failed: ${String(error)}`);
    }
  };

  // --------------------------------------------------
  // EVENT LOG
  // --------------------------------------------------

  const clearLogs = () => {
    setEventLogs([]);
    setStatus('Event logs cleared');
  };

  const formatPayload = (payload: unknown): string => {
    try {
      return JSON.stringify(
        payload,
        (_key, value) => {
          if (value instanceof Error) {
            return {
              name: value.name,
              message: value.message,
            };
          }

          return value;
        },
        2,
      ) ?? String(payload);
    } catch {
      return String(payload);
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Event Dispatcher Testing</Text>

      <Text style={styles.subtitle}>
        Monitor storage and lifecycle events
      </Text>

      <View style={styles.statusCard}>
        <Text style={styles.statusLabel}>STATUS</Text>
        <Text style={styles.statusText}>{status}</Text>
        <Text style={styles.countText}>
          Total Events: {eventLogs.length}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Storage Operations</Text>

      <View style={styles.buttonGrid}>
        <TouchableOpacity
          style={styles.button}
          onPress={runSetTest}
        >
          <Text style={styles.buttonText}>SET</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={runGetTest}
        >
          <Text style={styles.buttonText}>GET</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={runUpdateTest}
        >
          <Text style={styles.buttonText}>UPDATE</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={runDeleteTest}
        >
          <Text style={styles.buttonText}>REMOVE</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={runHasTest}
        >
          <Text style={styles.buttonText}>HAS</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.logHeader}>
        <Text style={styles.sectionTitle}>Event Logs</Text>

        <TouchableOpacity onPress={clearLogs}>
          <Text style={styles.clearText}>Clear Logs</Text>
        </TouchableOpacity>
      </View>

      {eventLogs.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>
            No events received yet.
          </Text>
          <Text style={styles.emptySubText}>
            Perform a storage operation to see events.
          </Text>
        </View>
      ) : (
        eventLogs.map(log => (
          <View key={log.id} style={styles.eventCard}>
            <View style={styles.eventHeader}>
              <Text style={styles.eventName}>{log.name}</Text>
              <Text style={styles.timestamp}>{log.timestamp}</Text>
            </View>

            <Text style={styles.payloadTitle}>Payload</Text>

            <Text style={styles.payload}>
              {formatPayload(log.payload)}
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 16,
  },
  title: {
    fontSize: 23,
    fontWeight: '700',
    color: '#172033',
  },
  subtitle: {
    fontSize: 13,
    color: '#737B8C',
    marginTop: 5,
    marginBottom: 20,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 22,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#737B8C',
  },
  statusText: {
    fontSize: 15,
    color: '#172033',
    marginTop: 8,
  },
  countText: {
    fontSize: 13,
    color: '#2563EB',
    marginTop: 10,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#172033',
    marginBottom: 12,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 9,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clearText: {
    color: '#DC2626',
    fontWeight: '600',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyText: {
    color: '#172033',
    fontWeight: '600',
  },
  emptySubText: {
    color: '#737B8C',
    fontSize: 12,
    marginTop: 6,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  eventName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2563EB',
  },
  timestamp: {
    fontSize: 11,
    color: '#737B8C',
  },
  payloadTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#172033',
    marginBottom: 6,
  },
  payload: {
    fontSize: 11,
    color: '#4B5563',
    lineHeight: 18,
  },
});
