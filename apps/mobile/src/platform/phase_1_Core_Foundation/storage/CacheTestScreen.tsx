
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import type { CacheManager } from './plugins/cache/CacheManager';

interface Props {
  cacheManager: CacheManager;
  strategy: string;
}

interface Employee {
  [key: string]: string;

  id: string;
  name: string;
  department: string;
  designation: string;
}

export default function CacheTestScreen({ cacheManager, strategy }: Props) {
  const [employeeId, setEmployeeId] = useState('EMP-101');
  const [employeeName, setEmployeeName] = useState('Test Employee');
  const [department, setDepartment] = useState('Development');
  const [designation, setDesignation] = useState('React Native Developer');

  const [ttl, setTtl] = useState('300');

  const [result, setResult] = useState<Employee | null>(null);
  const [status, setStatus] = useState('READY');
  const [message, setMessage] = useState('Waiting for operation');

  const [entryCount, setEntryCount] = useState(
    cacheManager.getSize(),
  );

  const [logs, setLogs] = useState<string[]>([]);

  const cacheKey = `employee:${employeeId}`;

  const addLog = (text: string) => {
    const timestamp = new Date().toLocaleTimeString();

    const logMessage = `${timestamp} - ${text}`;

    console.log('[CacheTestScreen]', logMessage);

    setLogs(previous => [logMessage, ...previous].slice(0, 20));
  };

  const refreshStats = () => {
    setEntryCount(cacheManager.getSize());
  };

  
  // STORE EMPLOYEE IN CACHE
  const handleSetCache = async () => {
    try {
      if (!employeeId.trim() || !employeeName.trim()) {
        Alert.alert('Validation', 'Employee ID and name are required.');
        return;
      }

      const employee: Employee = {
        id: employeeId,
        name: employeeName,
        department,
        designation,
      };

      const ttlSeconds = Number(ttl);

      if (!Number.isFinite(ttlSeconds) || ttlSeconds < 0) {
        Alert.alert('Invalid TTL', 'Enter a valid TTL in seconds.');
        return;
      }

      await cacheManager.set(
        cacheKey,
        employee,
        ttlSeconds * 1000,
      );

      setResult(employee);
      setStatus('SET SUCCESS');
      setMessage(`Employee stored: ${cacheKey}`);

      addLog(`SET SUCCESS: ${cacheKey}`);

      refreshStats();
    } catch (error) {
      setStatus('ERROR');
      setMessage(String(error));
      addLog(`SET ERROR: ${String(error)}`);
    }
  };

  // RETRIEVE EMPLOYEE FROM CACHE
  const handleGetCache = async () => {
    try {
      const employee = await cacheManager.get<Employee>(cacheKey);

      if (employee === undefined) {
        setResult(null);
        setStatus('CACHE MISS');
        setMessage(`No cached data found for ${cacheKey}`);

        addLog(`CACHE MISS: ${cacheKey}`);
      } else {
        setResult(employee);
        setStatus('CACHE HIT');
        setMessage(`Employee retrieved: ${cacheKey}`);

        addLog(`CACHE HIT: ${cacheKey}`);
      }

      refreshStats();
    } catch (error) {
      setStatus('ERROR');
      setMessage(String(error));
      addLog(`GET ERROR: ${String(error)}`);
    }
  };

  // CHECK CACHE EXISTENCE
  const handleExists = async () => {
    try {
      const exists = await cacheManager.exists(cacheKey);

      setStatus(exists ? 'EXISTS' : 'NOT FOUND');
      setMessage(`Cache exists: ${exists}`);

      addLog(`EXISTS ${cacheKey}: ${exists}`);
    } catch (error) {
      setStatus('ERROR');
      setMessage(String(error));
      addLog(`EXISTS ERROR: ${String(error)}`);
    }
  };

  // REMOVE ONE EMPLOYEE
  const handleRemove = async () => {
    try {
      await cacheManager.remove(cacheKey);

      setResult(null);
      setStatus('REMOVED');
      setMessage(`Removed: ${cacheKey}`);

      addLog(`REMOVE: ${cacheKey}`);

      refreshStats();
    } catch (error) {
      setStatus('ERROR');
      setMessage(String(error));
      addLog(`REMOVE ERROR: ${String(error)}`);
    }
  };

  // CLEAR ALL CACHE
  const handleClear = async () => {
    try {
      await cacheManager.clear();

      setResult(null);
      setStatus('CLEARED');
      setMessage('All cache entries cleared');

      addLog('CLEAR ALL completed');

      refreshStats();
    } catch (error) {
      setStatus('ERROR');
      setMessage(String(error));
      addLog(`CLEAR ERROR: ${String(error)}`);
    }
  };

  const statusColor =
    status === 'CACHE HIT' || status === 'SET SUCCESS'
      ? '#15803D'
      : status === 'CACHE MISS' || status === 'NOT FOUND'
        ? '#D97706'
        : status === 'ERROR'
          ? '#DC2626'
          : '#2563EB';

  const ActionButton = ({
    title,
    onPress,
    color = '#2563EB',
  }: {
    title: string;
    onPress: () => void;
    color?: string;
  }) => (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  const strategyLabel = strategy
  .split('-')
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(' ');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>Cache Management</Text>
      <Text style={styles.subtitle}>
        Context-Based Storage SDK
      </Text>

      {/* CACHE STATISTICS */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Memory Entries</Text>
          <Text style={styles.statValue}>{entryCount}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Strategy</Text>
          <Text style={styles.statValue}>{strategyLabel}</Text>
        </View>
      </View>

      {/* EMPLOYEE INPUT */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Employee Information
        </Text>

        <Text style={styles.label}>Employee ID</Text>
        <TextInput
          style={styles.input}
          value={employeeId}
          onChangeText={setEmployeeId}
          placeholder="EMP-101"
        />

        <Text style={styles.label}>Employee Name</Text>
        <TextInput
          style={styles.input}
          value={employeeName}
          onChangeText={setEmployeeName}
          placeholder="Employee name"
        />

        <Text style={styles.label}>Department</Text>
        <TextInput
          style={styles.input}
          value={department}
          onChangeText={setDepartment}
          placeholder="Department"
        />

        <Text style={styles.label}>Designation</Text>
        <TextInput
          style={styles.input}
          value={designation}
          onChangeText={setDesignation}
          placeholder="Designation"
        />

        <Text style={styles.label}>TTL (seconds)</Text>
        <TextInput
          style={styles.input}
          value={ttl}
          onChangeText={setTtl}
          keyboardType="numeric"
          placeholder="300"
        />

        <Text style={styles.helper}>
          300 seconds = 5 minutes. Enter 0 for no expiration.
        </Text>
      </View>

      {/* CACHE OPERATIONS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Cache Operations
        </Text>

        <Text style={styles.keyText}>
          Key: {cacheKey}
        </Text>

        <View style={styles.buttonRow}>
          <ActionButton
            title="Set Cache"
            onPress={handleSetCache}
            color="#15803D"
          />

          <ActionButton
            title="Get Cache"
            onPress={handleGetCache}
          />
        </View>

        <View style={styles.buttonRow}>
          <ActionButton
            title="Check Exists"
            onPress={handleExists}
            color="#7C3AED"
          />

          <ActionButton
            title="Remove"
            onPress={handleRemove}
            color="#D97706"
          />
        </View>

        <ActionButton
          title="Clear All Cache"
          onPress={handleClear}
          color="#DC2626"
        />

        <ActionButton
          title="Refresh Statistics"
          onPress={refreshStats}
          color="#374151"
        />
      </View>

      {/* OPERATION RESULT */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Operation Result
        </Text>

        <Text style={[styles.status, { color: statusColor }]}>
          {status}
        </Text>

        <Text style={styles.message}>{message}</Text>

        {result && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>
              Employee ID: {result.id}
            </Text>
            <Text style={styles.resultText}>
              Name: {result.name}
            </Text>
            <Text style={styles.resultText}>
              Department: {result.department}
            </Text>
            <Text style={styles.resultText}>
              Designation: {result.designation}
            </Text>
          </View>
        )}
      </View>

      {/* LOGS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Cache Activity Logs
        </Text>

        {logs.length === 0 ? (
          <Text style={styles.helper}>
            No operations performed yet.
          </Text>
        ) : (
          logs.map((log, index) => (
            <Text key={`${index}-${log}`} style={styles.log}>
              {log}
            </Text>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
  },
  statLabel: {
    color: '#6B7280',
    fontSize: 12,
  },
  statValue: {
    color: '#111827',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    color: '#4B5563',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 5,
    color: '#111827',
  },
  helper: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
  },
  keyText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
  status: {
    fontSize: 20,
    fontWeight: '700',
  },
  message: {
    color: '#4B5563',
    marginTop: 8,
  },
  resultBox: {
    backgroundColor: '#F0FDF4',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },
  resultText: {
    color: '#166534',
    marginVertical: 3,
  },
  log: {
    fontSize: 12,
    color: '#374151',
    paddingVertical: 7,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
});
