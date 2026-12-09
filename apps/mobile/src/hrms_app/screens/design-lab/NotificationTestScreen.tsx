
import React, {
  useCallback,
  useEffect,
  useState,
} from 'react';

import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useNotification } from '../../../platform/phase_2_Core_Platform_Services/notification/react/useNotification';
import { NotificationChannel, NotificationRecord } from '../../../platform/phase_2_Core_Platform_Services/notification';

const TEST_SCOPE = {
  userId: 'test-user-001',
  tenantId: 'test-tenant-001',
};

export default function NotificationTestScreen() {
  const {
    dispatch,
    getNotifications,
    getUnreadCount,
    markAsRead,
    markAllAsRead,
    isInitialized,
  } = useNotification();

  const [notifications, setNotifications] = useState<
    NotificationRecord[]
  >([]);

  const [unreadCount, setUnreadCount] = useState(0);

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [sending, setSending] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  /**
   * Load inbox notifications and unread count.
   */
  const loadNotifications = useCallback(async () => {
    try {
      setError(null);

      const [records, unread] = await Promise.all([
        getNotifications(TEST_SCOPE),
        getUnreadCount(TEST_SCOPE),
      ]);

      setNotifications(records);
      setUnreadCount(unread);
    } catch (err) {
      console.error('[NotificationScreen] Inbox error:', err);
      setError('Unable to load notifications.');
    }
  }, [
    getNotifications,
    getUnreadCount,
  ]);

  /**
   * Initial inbox loading.
   */
  useEffect(() => {
    if (!isInitialized()) {
      setError('Notification engine is not initialized.');
      return;
    }

    setLoading(true);

    void loadNotifications().finally(() => {
      setLoading(false);
    });
  }, [
    isInitialized,
    loadNotifications,
  ]);

  /**
   * Send a notification.
   */
  const handleSendNotification = async () => {
    if (!isInitialized()) {
      setError('Notification engine is not initialized.');
      return;
    }

    try {
      setSending(true);
      setError(null);
      setSuccess(null);

      const notificationId =
        `notification-${Date.now()}`;

      const result = await dispatch({
        id: notificationId,
        title: 'New Notification',
        body: 'Your Notification module is working successfully!',
        category: 'GENERAL',
        channels: [
          NotificationChannel.IN_APP,
        ],
        userId: TEST_SCOPE.userId,
        tenantId: TEST_SCOPE.tenantId,
        source: 'LOCAL',
      });

      console.log(
        '[NotificationScreen] Dispatch result:',
        result,
      );

      await loadNotifications();

      setSuccess('Notification sent successfully!');
    } catch (err) {
      console.error(
        '[NotificationScreen] Dispatch failed:',
        err,
      );

      setError('Failed to send notification.');
    } finally {
      setSending(false);
    }
  };

  /**
   * Refresh inbox.
   */
  const handleRefresh = async () => {
    setRefreshing(true);

    await loadNotifications();

    setRefreshing(false);
  };

  /**
   * Mark individual notification as read.
   */
  const handleMarkAsRead = async (
    notificationId: string,
  ) => {
    try {
      setError(null);

      const updated = await markAsRead(
        TEST_SCOPE,
        notificationId,
      );

      if (updated) {
        await loadNotifications();
      }
    } catch (err) {
      console.error(
        '[NotificationScreen] Mark read failed:',
        err,
      );

      setError('Unable to update notification.');
    }
  };

  /**
   * Mark all notifications as read.
   */
  const handleMarkAllAsRead = async () => {
    try {
      setError(null);

      await markAllAsRead(TEST_SCOPE);

      await loadNotifications();
    } catch (err) {
      console.error(
        '[NotificationScreen] Mark all read failed:',
        err,
      );

      setError('Unable to mark all notifications as read.');
    }
  };

  /**
   * Notification item.
   */
  const renderNotification = ({
    item,
  }: {
    item: NotificationRecord;
  }) => {
    const isUnread = item.readAt === null;

    return (
      <View style={styles.notificationCard}>
        <View style={styles.notificationTop}>
          <View style={styles.notificationIcon}>
            <Text style={styles.notificationIconText}>
              N
            </Text>
          </View>

          <View style={styles.notificationContent}>
            <View style={styles.titleRow}>
              <Text style={styles.notificationTitle}>
                {item.title}
              </Text>

              {isUnread && (
                <View style={styles.unreadDot} />
              )}
            </View>

            <Text style={styles.notificationBody}>
              {item.body}
            </Text>

            <Text style={styles.category}>
              {item.category}
            </Text>
          </View>
        </View>

        {isUnread && (
          <TouchableOpacity
            style={styles.readButton}
            onPress={() => handleMarkAsRead(item.id)}
          >
            <Text style={styles.readButtonText}>
              Mark as read
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor="#F4F7FC"
        barStyle="dark-content"
      />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.heading}>
              Notifications
            </Text>

            <Text style={styles.subtitle}>
              Manage your notification inbox
            </Text>
          </View>

          <View style={styles.bellContainer}>
            <Text style={styles.bellIcon}>N</Text>

            {unreadCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {unreadCount > 99 ? '99+' : unreadCount}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryTitle}>
              Unread Notifications
            </Text>

            <Text style={styles.summaryDescription}>
              Notifications waiting for your attention
            </Text>
          </View>

          <Text style={styles.unreadCount}>
            {unreadCount}
          </Text>
        </View>

        {/* Send notification */}
        <TouchableOpacity
          style={[
            styles.sendButton,
            sending && styles.disabledButton,
          ]}
          onPress={handleSendNotification}
          disabled={sending}
          activeOpacity={0.8}
        >
          {sending ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.sendButtonText}>
              + Send Test Notification
            </Text>
          )}
        </TouchableOpacity>

        {/* Feedback */}
        {success && (
          <Text style={styles.successText}>
            {success}
          </Text>
        )}

        {error && (
          <Text style={styles.errorText}>
            {error}
          </Text>
        )}

        {/* Inbox heading */}
        <View style={styles.inboxHeader}>
          <Text style={styles.inboxTitle}>
            Inbox
          </Text>

          <TouchableOpacity
            onPress={handleMarkAllAsRead}
            disabled={unreadCount === 0}
          >
            <Text
              style={[
                styles.markAllText,
                unreadCount === 0 && styles.disabledText,
              ]}
            >
              Mark all as read
            </Text>
          </TouchableOpacity>
        </View>

        {/* Notification list */}
        {loading ? (
          <View style={styles.centerContent}>
            <ActivityIndicator
              size="large"
              color="#1769D2"
            />

            <Text style={styles.loadingText}>
              Loading notifications...
            </Text>
          </View>
        ) : (
          <FlatList
            data={notifications}
            keyExtractor={item => item.id}
            renderItem={renderNotification}
            refreshing={refreshing}
            onRefresh={handleRefresh}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              notifications.length === 0
                ? styles.emptyList
                : styles.listContent
            }
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyTitle}>
                  No notifications yet
                </Text>

                <Text style={styles.emptyDescription}>
                  Tap the button above to send your first test notification.
                </Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },

  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#102A56',
  },

  subtitle: {
    fontSize: 13,
    color: '#718096',
    marginTop: 5,
  },

  bellContainer: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#E1EDFC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  bellIcon: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1769D2',
  },

  badge: {
    position: 'absolute',
    right: -5,
    top: -5,
    minWidth: 19,
    height: 19,
    paddingHorizontal: 4,
    borderRadius: 10,
    backgroundColor: '#E5484D',
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    elevation: 2,
  },

  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#102A56',
  },

  summaryDescription: {
    fontSize: 12,
    color: '#8492A6',
    marginTop: 6,
  },

  unreadCount: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1769D2',
  },

  sendButton: {
    backgroundColor: '#1769D2',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    elevation: 2,
  },

  disabledButton: {
    opacity: 0.6,
  },

  sendButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  successText: {
    color: '#16834A',
    fontSize: 13,
    marginBottom: 10,
  },

  errorText: {
    color: '#D14343',
    fontSize: 13,
    marginBottom: 10,
  },

  inboxHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 14,
  },

  inboxTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#102A56',
  },

  markAllText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1769D2',
  },

  disabledText: {
    color: '#A0AEC0',
  },

  listContent: {
    paddingBottom: 30,
  },

  notificationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
  },

  notificationTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  notificationIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#E1EDFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  notificationIconText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1769D2',
  },

  notificationContent: {
    flex: 1,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  notificationTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#102A56',
    flex: 1,
  },

  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#1769D2',
    marginLeft: 8,
  },

  notificationBody: {
    fontSize: 13,
    lineHeight: 20,
    color: '#64748B',
    marginTop: 7,
  },

  category: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1769D2',
    marginTop: 9,
  },

  readButton: {
    alignSelf: 'flex-end',
    marginTop: 12,
    paddingVertical: 7,
    paddingHorizontal: 12,
    backgroundColor: '#EAF2FD',
    borderRadius: 8,
  },

  readButtonText: {
    color: '#1769D2',
    fontSize: 12,
    fontWeight: '700',
  },

  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    marginTop: 12,
    color: '#718096',
    fontSize: 13,
  },

  emptyList: {
    flexGrow: 1,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#102A56',
  },

  emptyDescription: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    color: '#8492A6',
    marginTop: 8,
  },
});
