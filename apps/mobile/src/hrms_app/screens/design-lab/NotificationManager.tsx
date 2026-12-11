
import React from 'react';

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useNotificationManager,
} from './NotificationManager.logic';

// -----------------------------------------------------------------------------
// NOTIFICATION MANAGER SCREEN
// -----------------------------------------------------------------------------

const NotificationManager: React.FC = () => {
  const {
    // Normal message notification

    messageTitle,
    setMessageTitle,
    messageBody,
    setMessageBody,
    isSendingMessage,
    handleSendMessage,

    // Download notification

    downloading,
    downloadedFiles,
    errorMessage,
    downloadFiles,
    formatFileSize,
    handleDownload,
  } = useNotificationManager();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}

        <Text style={styles.heading}>
          Notification Manager
        </Text>

        <Text style={styles.subHeading}>
          Manage normal message notifications and file
          download notifications from one place.
        </Text>

        {/* ----------------------------------------------------------------- */}
        {/* NORMAL MESSAGE NOTIFICATION */}
        {/* ----------------------------------------------------------------- */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Normal Message Notification
          </Text>

          <View style={styles.messageCard}>
            <Text style={styles.inputLabel}>
              Notification Title
            </Text>

            <TextInput
              style={styles.messageInput}
              placeholder="Enter notification title"
              placeholderTextColor="#9AA6B5"
              value={messageTitle}
              onChangeText={setMessageTitle}
              editable={!isSendingMessage}
              maxLength={100}
            />

            <Text style={styles.inputLabel}>
              Notification Message
            </Text>

            <TextInput
              style={[
                styles.messageInput,
                styles.messageBodyInput,
              ]}
              placeholder="Enter your notification message"
              placeholderTextColor="#9AA6B5"
              value={messageBody}
              onChangeText={setMessageBody}
              multiline
              textAlignVertical="top"
              editable={!isSendingMessage}
              maxLength={1000}
            />

            <TouchableOpacity
              style={[
                styles.sendMessageButton,
                isSendingMessage && styles.disabledButton,
              ]}
              activeOpacity={0.8}
              disabled={isSendingMessage}
              onPress={handleSendMessage}
            >
              <Text style={styles.sendMessageButtonText}>
                {isSendingMessage
                  ? 'Sending...'
                  : 'Send Notification'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ----------------------------------------------------------------- */}
        {/* DOWNLOAD OPTIONS */}
        {/* ----------------------------------------------------------------- */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Download Notifications
          </Text>

          {downloadFiles.map(file => {
            const isCurrentDownload =
              downloading?.fileId === file.id;

            const isAnyDownloadRunning =
              downloading !== null;

            return (
              <View
                key={file.id}
                style={styles.downloadCard}
              >
                <View style={styles.fileInfo}>
                  <View style={styles.fileIcon}>
                    <Text style={styles.fileIconText}>
                      {file.id.toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.fileDetails}>
                    <Text style={styles.fileName}>
                      {file.fileName}
                    </Text>

                    <Text style={styles.fileDescription}>
                      {file.description}
                    </Text>
                  </View>
                </View>

                {isCurrentDownload ? (
                  <View style={styles.progressContainer}>
                    <View style={styles.progressHeader}>
                      <Text style={styles.progressText}>
                        Downloading...
                      </Text>

                      <Text style={styles.progressPercentage}>
                        {downloading.progress.percentage}%
                      </Text>
                    </View>

                    <View style={styles.progressTrack}>
                      <View
                        style={[
                          styles.progressFill,
                          {
                            width:
                              `${downloading.progress.percentage}%`,
                          },
                        ]}
                      />
                    </View>

                    <Text style={styles.progressSize}>
                      {formatFileSize(
                        downloading.progress.received,
                      )}

                      {downloading.progress.total > 0
                        ? ` / ${formatFileSize(
                            downloading.progress.total,
                          )}`
                        : ''}
                    </Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={[
                      styles.downloadButton,
                      isAnyDownloadRunning &&
                        styles.disabledButton,
                    ]}
                    disabled={isAnyDownloadRunning}
                    activeOpacity={0.8}
                    onPress={() =>
                      handleDownload(
                        file.id,
                        file.fileName,
                        file.url,
                        file.mimeType,
                      )
                    }
                  >
                    <Text style={styles.downloadButtonText}>
                      Download
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>

        {/* ----------------------------------------------------------------- */}
        {/* ERROR MESSAGE */}
        {/* ----------------------------------------------------------------- */}

        {errorMessage && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorTitle}>
              Download Error
            </Text>

            <Text style={styles.errorText}>
              {errorMessage}
            </Text>
          </View>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* DOWNLOAD HISTORY */}
        {/* ----------------------------------------------------------------- */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Download History
          </Text>

          {downloadedFiles.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No files downloaded yet.
              </Text>
            </View>
          ) : (
            downloadedFiles.map((file, index) => (
              <View
                key={`${file.fileName}-${index}`}
                style={styles.historyCard}
              >
                <View style={styles.historyIcon}>
                  <Text style={styles.historyIconText}>
                    ✓
                  </Text>
                </View>

                <View style={styles.historyDetails}>
                  <Text style={styles.historyFileName}>
                    {file.fileName}
                  </Text>

                  <Text style={styles.historyFileSize}>
                    {formatFileSize(file.size)}
                  </Text>

                  <Text
                    style={styles.historyPath}
                    numberOfLines={2}
                  >
                    {file.filePath}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* ----------------------------------------------------------------- */}
        {/* NOTIFICATION INFORMATION */}
        {/* ----------------------------------------------------------------- */}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Notification Flow
          </Text>

          <Text style={styles.infoText}>
            NORMAL MESSAGE
          </Text>

          <Text style={styles.infoText}>
            1. Enter notification title and message.
          </Text>

          <Text style={styles.infoText}>
            2. Press Send Notification.
          </Text>

          <Text style={styles.infoText}>
            3. Notification facade dispatches the local notification.
          </Text>

          <View style={styles.infoDivider} />

          <Text style={styles.infoText}>
            DOWNLOAD NOTIFICATION
          </Text>

          <Text style={styles.infoText}>
            1. User starts a file download.
          </Text>

          <Text style={styles.infoText}>
            2. Android displays a persistent progress notification.
          </Text>

          <Text style={styles.infoText}>
            3. Download progress is updated.
          </Text>

          <Text style={styles.infoText}>
            4. Application verifies the downloaded file.
          </Text>

          <Text style={styles.infoText}>
            5. Application generates or selects a thumbnail.
          </Text>

          <Text style={styles.infoText}>
            6. Progress notification is cancelled.
          </Text>

          <Text style={styles.infoText}>
            7. Notification facade dispatches the completion notification.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// -----------------------------------------------------------------------------
// STYLES
// -----------------------------------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  // HEADER

  heading: {
    fontSize: 25,
    fontWeight: '800',
    color: '#102A56',
  },

  subHeading: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    color: '#66758A',
  },

  // COMMON SECTION

  section: {
    marginTop: 28,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#172B4D',
    marginBottom: 14,
  },

  // NORMAL MESSAGE

  messageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5EBF4',
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#172B4D',
    marginBottom: 8,
  },

  messageInput: {
    height: 46,
    borderWidth: 1,
    borderColor: '#DCE4F0',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#172B4D',
    marginBottom: 16,
  },

  messageBodyInput: {
    height: 100,
    paddingTop: 12,
  },

  sendMessageButton: {
    height: 46,
    borderRadius: 10,
    backgroundColor: '#218A48',
    alignItems: 'center',
    justifyContent: 'center',
  },

  sendMessageButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // DOWNLOAD CARD

  downloadCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5EBF4',
  },

  fileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  fileIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#DCEEFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  fileIconText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1769D2',
  },

  fileDetails: {
    flex: 1,
    marginLeft: 12,
  },

  fileName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#172B4D',
  },

  fileDescription: {
    marginTop: 4,
    fontSize: 12,
    color: '#8290A4',
  },

  downloadButton: {
    marginTop: 16,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#1769D2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.45,
  },

  downloadButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // DOWNLOAD PROGRESS

  progressContainer: {
    marginTop: 18,
  },

  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
  },

  progressText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#43536A',
  },

  progressPercentage: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1769D2',
  },

  progressTrack: {
    height: 8,
    borderRadius: 10,
    backgroundColor: '#E5EDF8',
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
    backgroundColor: '#1769D2',
  },

  progressSize: {
    marginTop: 8,
    fontSize: 11,
    color: '#8290A4',
  },

  // ERROR

  errorContainer: {
    marginTop: 18,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#FFF0F0',
    borderWidth: 1,
    borderColor: '#FFD5D5',
  },

  errorTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#C62828',
  },

  errorText: {
    marginTop: 5,
    fontSize: 12,
    color: '#A33A3A',
  },

  // EMPTY HISTORY

  emptyContainer: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 14,
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 13,
    color: '#8290A4',
  },

  // DOWNLOAD HISTORY

  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5EBF4',
  },

  historyIcon: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: '#E4F7EA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  historyIconText: {
    fontSize: 19,
    fontWeight: '800',
    color: '#218A48',
  },

  historyDetails: {
    flex: 1,
    marginLeft: 12,
  },

  historyFileName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#172B4D',
  },

  historyFileSize: {
    marginTop: 3,
    fontSize: 11,
    color: '#218A48',
  },

  historyPath: {
    marginTop: 5,
    fontSize: 10,
    color: '#8290A4',
  },

  // INFORMATION

  infoCard: {
    marginTop: 28,
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#EAF2FF',
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#102A56',
    marginBottom: 12,
  },

  infoText: {
    fontSize: 12,
    lineHeight: 21,
    color: '#435D7C',
  },

  infoDivider: {
    height: 1,
    backgroundColor: '#CFDDF2',
    marginVertical: 12,
  },
});

export default NotificationManager;
