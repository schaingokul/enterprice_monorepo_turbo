
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import type { EncryptionManager } from './plugins/encryption/EncryptionManager';

interface Props {
  encryptionManager: EncryptionManager;
}

interface Employee {
  id: string;
  name: string;
  department: string;
}

export default function EncryptionTestScreen({
  encryptionManager,
}: Props) {
  const [employee, setEmployee] = useState<Employee>({
    id: 'EMP-101',
    name: 'Test Employee',
    department: 'Development',
  });

  const [encryptedData, setEncryptedData] = useState('');
  const [decryptedData, setDecryptedData] =
    useState<Employee | null>(null);

  const [status, setStatus] = useState('READY');
  const [message, setMessage] = useState('Waiting for operation');

  const handleEncrypt = () => {
    try {
      const encrypted = encryptionManager.encrypt(employee);

      setEncryptedData(encrypted);
      setDecryptedData(null);
      setStatus('ENCRYPTION SUCCESS');
      setMessage('Employee data encrypted successfully.');
    } catch (error) {
      setStatus('ERROR');
      setMessage(String(error));
    }
  };

  const handleDecrypt = () => {
    try {
      if (!encryptedData) {
        setStatus('ERROR');
        setMessage('Encrypt data before decrypting.');
        return;
      }

      const decrypted =
        encryptionManager.decrypt<Employee>(encryptedData);

      setDecryptedData(decrypted);
      setStatus('DECRYPTION SUCCESS');
      setMessage('Employee data decrypted successfully.');
    } catch (error) {
      setStatus('ERROR');
      setMessage(String(error));
    }
  };

  const handleClear = () => {
    setEncryptedData('');
    setDecryptedData(null);
    setStatus('READY');
    setMessage('Test data cleared.');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Encryption Management</Text>
      <Text style={styles.subtitle}>
        Context-Based Storage SDK
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Original Employee Data</Text>

        <TextInput
          style={styles.input}
          value={employee.id}
          onChangeText={id =>
            setEmployee(previous => ({ ...previous, id }))
          }
          placeholder="Employee ID"
        />

        <TextInput
          style={styles.input}
          value={employee.name}
          onChangeText={name =>
            setEmployee(previous => ({ ...previous, name }))
          }
          placeholder="Employee Name"
        />

        <TextInput
          style={styles.input}
          value={employee.department}
          onChangeText={department =>
            setEmployee(previous => ({ ...previous, department }))
          }
          placeholder="Department"
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Encryption Operations</Text>

        <TouchableOpacity
          style={styles.encryptButton}
          onPress={handleEncrypt}
        >
          <Text style={styles.buttonText}>Encrypt Data</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.decryptButton}
          onPress={handleDecrypt}
        >
          <Text style={styles.buttonText}>Decrypt Data</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Encrypted Output</Text>

        <Text selectable style={styles.output}>
          {encryptedData || 'No encrypted data yet.'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Decrypted Output</Text>

        <Text selectable style={styles.output}>
          {decryptedData
            ? JSON.stringify(decryptedData, null, 2)
            : 'No decrypted data yet.'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Operation Status</Text>

        <Text style={styles.status}>{status}</Text>
        <Text style={styles.message}>{message}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    color: '#6B7280',
    marginVertical: 12,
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
    marginBottom: 12,
    color: '#111827',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    color: '#111827',
  },
  output: {
    color: '#374151',
    fontSize: 12,
  },
  encryptButton: {
    backgroundColor: '#15803D',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
  },
  decryptButton: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
  },
  clearButton: {
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
  status: {
    fontWeight: '700',
    fontSize: 18,
    color: '#15803D',
  },
  message: {
    marginTop: 8,
    color: '#4B5563',
  },
});
