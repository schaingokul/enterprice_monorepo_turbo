
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import type { AnalyticsPlugin } from './plugins/analytics/AnalyticsPlugin';
import type { StorageMetrics } from './plugins/analytics/MetricsCollector';
import type { PerformanceRecord } from './plugins/analytics/PerformanceTracker';

interface Props {
  analyticsPlugin: AnalyticsPlugin;
}

const initialMetrics: StorageMetrics = {
  reads: 0,
  writes: 0,
  deletes: 0,
  errors: 0,
  cacheHits: 0,
  cacheMisses: 0,
};

export default function AnalyticsTestScreen({
  analyticsPlugin,
}: Props) {
  const [metrics, setMetrics] = useState<StorageMetrics>(
    initialMetrics,
  );

  const [records, setRecords] = useState<PerformanceRecord[]>([]);

  const [isTracking, setIsTracking] = useState(false);

  const [status, setStatus] = useState('READY');
  const [message, setMessage] = useState(
    'Waiting for analytics operation.',
  );

  const operationName = 'analytics-ui-test';

  const refreshData = () => {
    setMetrics(
      analyticsPlugin.getMetricsCollector().getMetrics(),
    );

    setRecords(
      analyticsPlugin.getPerformanceTracker().getRecords(),
    );
  };

  const handleRead = () => {
    analyticsPlugin.getMetricsCollector().recordRead();
    refreshData();

    setStatus('SUCCESS');
    setMessage('Read metric recorded successfully.');
  };

  const handleWrite = () => {
    analyticsPlugin.getMetricsCollector().recordWrite();
    refreshData();

    setStatus('SUCCESS');
    setMessage('Write metric recorded successfully.');
  };

  const handleDelete = () => {
    analyticsPlugin.getMetricsCollector().recordDelete();
    refreshData();

    setStatus('SUCCESS');
    setMessage('Delete metric recorded successfully.');
  };

  const handleError = () => {
    analyticsPlugin.getMetricsCollector().recordError();
    refreshData();

    setStatus('SUCCESS');
    setMessage('Error metric recorded successfully.');
  };

  const handleCacheHit = () => {
    analyticsPlugin.getMetricsCollector().recordCacheHit();
    refreshData();

    setStatus('SUCCESS');
    setMessage('Cache hit recorded successfully.');
  };

  const handleCacheMiss = () => {
    analyticsPlugin.getMetricsCollector().recordCacheMiss();
    refreshData();

    setStatus('SUCCESS');
    setMessage('Cache miss recorded successfully.');
  };

  const handleStartTracking = () => {
    if (isTracking) {
      return;
    }

    analyticsPlugin
      .getPerformanceTracker()
      .start(operationName);

    setIsTracking(true);
    setStatus('TRACKING');
    setMessage('Performance tracking started.');
  };

  const handleStopTracking = () => {
    if (!isTracking) {
      return;
    }

    analyticsPlugin
      .getPerformanceTracker()
      .end(operationName);

    setIsTracking(false);
    refreshData();

    setStatus('SUCCESS');
    setMessage('Performance tracking completed.');
  };

  const handleClear = () => {
    analyticsPlugin.getMetricsCollector().reset();

    analyticsPlugin.getPerformanceTracker().clear();

    setMetrics(initialMetrics);
    setRecords([]);
    setIsTracking(false);

    setStatus('READY');
    setMessage('Analytics test data cleared.');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Analytics Management</Text>

      <Text style={styles.subtitle}>
        Context-Based Storage SDK
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Storage Metrics
        </Text>

        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Reads</Text>
          <Text style={styles.metricValue}>{metrics.reads}</Text>
        </View>

        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Writes</Text>
          <Text style={styles.metricValue}>{metrics.writes}</Text>
        </View>

        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Deletes</Text>
          <Text style={styles.metricValue}>{metrics.deletes}</Text>
        </View>

        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Errors</Text>
          <Text style={styles.metricValue}>{metrics.errors}</Text>
        </View>

        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Cache Hits</Text>
          <Text style={styles.metricValue}>{metrics.cacheHits}</Text>
        </View>

        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Cache Misses</Text>
          <Text style={styles.metricValue}>{metrics.cacheMisses}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Metrics Operations
        </Text>

        <TouchableOpacity
          style={styles.readButton}
          onPress={handleRead}
        >
          <Text style={styles.buttonText}>Record Read</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.writeButton}
          onPress={handleWrite}
        >
          <Text style={styles.buttonText}>Record Write</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDelete}
        >
          <Text style={styles.buttonText}>Record Delete</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.errorButton}
          onPress={handleError}
        >
          <Text style={styles.buttonText}>Record Error</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cacheButton}
          onPress={handleCacheHit}
        >
          <Text style={styles.buttonText}>Record Cache Hit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cacheMissButton}
          onPress={handleCacheMiss}
        >
          <Text style={styles.buttonText}>Record Cache Miss</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Performance Tracking
        </Text>

        <Text style={styles.operation}>
          Operation: {operationName}
        </Text>

        <Text style={styles.trackingStatus}>
          {isTracking ? 'TRACKING IN PROGRESS' : 'NOT TRACKING'}
        </Text>

        <TouchableOpacity
          style={[
            styles.startButton,
            isTracking && styles.disabledButton,
          ]}
          onPress={handleStartTracking}
          disabled={isTracking}
        >
          <Text style={styles.buttonText}>
            Start Performance Tracking
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.stopButton,
            !isTracking && styles.disabledButton,
          ]}
          onPress={handleStopTracking}
          disabled={!isTracking}
        >
          <Text style={styles.buttonText}>
            Stop Performance Tracking
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Performance Records
        </Text>

        {records.length === 0 ? (
          <Text style={styles.output}>
            No performance records yet.
          </Text>
        ) : (
          records.map((record, index) => (
            <View key={`${record.timestamp}-${index}`}>
              <Text style={styles.recordTitle}>
                {record.operation}
              </Text>

              <Text style={styles.output}>
                Duration: {record.duration} ms
              </Text>

              <Text style={styles.output}>
                Timestamp: {new Date(record.timestamp).toLocaleString()}
              </Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Operation Status
        </Text>

        <Text style={styles.status}>{status}</Text>
        <Text style={styles.message}>{message}</Text>

        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>
            Reset Analytics Data
          </Text>
        </TouchableOpacity>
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
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  metricLabel: {
    color: '#4B5563',
    fontSize: 14,
  },
  metricValue: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '700',
  },
  operation: {
    color: '#374151',
    marginBottom: 10,
  },
  trackingStatus: {
    color: '#2563EB',
    fontWeight: '700',
    marginBottom: 12,
  },
  output: {
    color: '#374151',
    fontSize: 12,
    marginBottom: 6,
  },
  recordTitle: {
    fontWeight: '700',
    color: '#111827',
    marginTop: 10,
  },
  readButton: {
    backgroundColor: '#2563EB',
    padding: 13,
    borderRadius: 8,
    marginBottom: 9,
  },
  writeButton: {
    backgroundColor: '#15803D',
    padding: 13,
    borderRadius: 8,
    marginBottom: 9,
  },
  deleteButton: {
    backgroundColor: '#D97706',
    padding: 13,
    borderRadius: 8,
    marginBottom: 9,
  },
  errorButton: {
    backgroundColor: '#DC2626',
    padding: 13,
    borderRadius: 8,
    marginBottom: 9,
  },
  cacheButton: {
    backgroundColor: '#7C3AED',
    padding: 13,
    borderRadius: 8,
    marginBottom: 9,
  },
  cacheMissButton: {
    backgroundColor: '#475569',
    padding: 13,
    borderRadius: 8,
  },
  startButton: {
    backgroundColor: '#15803D',
    padding: 13,
    borderRadius: 8,
    marginBottom: 9,
  },
  stopButton: {
    backgroundColor: '#2563EB',
    padding: 13,
    borderRadius: 8,
  },
  disabledButton: {
    opacity: 0.4,
  },
  clearButton: {
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 8,
    marginTop: 14,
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
