import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import ReactNativeBlobUtil from 'react-native-blob-util';

import notifee, {
  EventType,
} from 'react-native-notify-kit';

import {
  useAppNotification,
  AppNotificationChannel,
  generateAppFileThumbnail,
} from '../../../hrms_app/bootstrap/notificationIndex';

// -----------------------------------------------------------------------------
// TEST SCOPE
// -----------------------------------------------------------------------------

const TEST_SCOPE = {
  userId: 'test-user-001',
  tenantId: 'test-tenant-001',
};

// -----------------------------------------------------------------------------
// DOWNLOAD CONFIGURATION
// -----------------------------------------------------------------------------

const DOWNLOAD_FILES = [
  {
    id: 'pdf',
    title: 'Download Large PDF',
    fileName: 'sample-100mb.pdf',
    url: 'https://cdn.truefilesize.com/pdf/sample-100mb.pdf',
    mimeType: 'application/pdf',
    description: 'Download a 100 MB PDF to test notification controls.',
  },
  {
    id: 'excel',
    title: 'Download Excel',
    fileName: 'sample-spreadsheet.xlsx',
    url: 'https://file-examples.com/storage/fe86c6c6e6a4f5d5f4f6e5f/2017/02/file_example_XLSX_10.xlsx',
    mimeType:
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    description: 'Download a sample Excel spreadsheet.',
  },
  {
    id: 'doc',
    title: 'Download Word',
    fileName: 'sample-document.docx',
    url: 'https://file-examples.com/storage/fe86c6c6e6a4f5d5f4f6e5f/2017/02/file-sample_100kB.docx',
    mimeType:
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    description: 'Download a sample Word document.',
  },
  {
    id: 'image',
    title: 'Download Image',
    fileName: 'sample-image.jpg',
    url: 'https://placehold.co/600x400.jpg',
    mimeType: 'image/jpeg',
    description: 'Download a sample image.',
  },
];

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

interface DownloadedFile {
  fileName: string;
  filePath: string;
  size: number;
  mimeType: string;
}

interface DownloadProgress {
  received: number;
  total: number;
  percentage: number;
}

interface DownloadingFile {
  fileId: string;
  fileName: string;
  progress: DownloadProgress;
}

type ThumbnailType = 'PDF_PAGE' | 'IMAGE' | 'NONE';

type DownloadStatus = 'IDLE' | 'DOWNLOADING' | 'PAUSED';

interface DownloadTaskController {
  pause: () => Promise<void>;
  resume: () => Promise<void>;
  cancel: () => Promise<void>;
}

// -----------------------------------------------------------------------------
// HELPERS
// -----------------------------------------------------------------------------

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(2)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const normalizeFilePath = (uri: string): string => {
  return uri.replace(/^file:\/\//, '');
};

// -----------------------------------------------------------------------------
// SCREEN
// -----------------------------------------------------------------------------

const DownloadNotificationTestScreen: React.FC = () => {
  const { send, isInitialized } = useAppNotification();

  const [downloading, setDownloading] =
    useState<DownloadingFile | null>(null);

  const [downloadStatus, setDownloadStatus] =
    useState<DownloadStatus>('IDLE');

  const [downloadedFiles, setDownloadedFiles] =
    useState<DownloadedFile[]>([]);

  const [errorMessage, setErrorMessage] =
    useState<string | null>(null);

  // ---------------------------------------------------------------------------
  // DOWNLOAD REFERENCES
  // ---------------------------------------------------------------------------

  const downloadTaskRef =
    useRef<DownloadTaskController | null>(null);

  const notificationIdRef =
    useRef<string | null>(null);

  const downloadStatusRef =
    useRef<DownloadStatus>('IDLE');

  const cancelRequestedRef =
    useRef(false);

  const downloadingRef =
    useRef<DownloadingFile | null>(null);

  const setStatus = (status: DownloadStatus) => {
    downloadStatusRef.current = status;
    setDownloadStatus(status);
  };

  const updateDownloading = (
    value: DownloadingFile | null,
  ) => {
    downloadingRef.current = value;
    setDownloading(value);
  };

  // ---------------------------------------------------------------------------
  // ANDROID PROGRESS NOTIFICATION
  // ---------------------------------------------------------------------------

  const showProgressNotification = async (
    notificationId: string,
    fileName: string,
    percentage: number,
    status: DownloadStatus,
    isIndeterminate = false,
  ): Promise<void> => {
    if (Platform.OS !== 'android') {
      return;
    }

    const isPaused = status === 'PAUSED';

    await notifee.displayNotification({
      id: notificationId,

      title: isPaused
        ? `Download Paused: ${fileName}`
        : `Downloading ${fileName}`,

      body: isPaused
        ? `Paused at ${percentage}%`
        : isIndeterminate
          ? 'Preparing download...'
          : `${percentage}% completed`,

      android: {
        channelId: 'hrms_local_notifications',
        smallIcon: 'ic_launcher',

        ongoing: true,
        autoCancel: false,
        onlyAlertOnce: true,

        progress: {
          max: 100,
          current: percentage,
          indeterminate: isIndeterminate,
        },

        // Buttons shown directly inside the Android notification.
        actions: isPaused
          ? [
              {
                title: 'Resume',
                pressAction: {
                  id: 'DOWNLOAD_RESUME',
                  launchActivity: 'default',
                },
              },
              {
                title: 'Cancel',
                pressAction: {
                  id: 'DOWNLOAD_CANCEL',
                  launchActivity: 'default',
                },
              },
            ]
          : [
              {
                title: 'Pause',
                pressAction: {
                  id: 'DOWNLOAD_PAUSE',
                  launchActivity: 'default',
                },
              },
              {
                title: 'Cancel',
                pressAction: {
                  id: 'DOWNLOAD_CANCEL',
                  launchActivity: 'default',
                },
              },
            ],
      },
    });
  };

  // ---------------------------------------------------------------------------
  // ANDROID FAILURE NOTIFICATION
  // ---------------------------------------------------------------------------

  const showDownloadFailureNotification = async (
    notificationId: string,
    fileName: string,
  ): Promise<void> => {
    if (Platform.OS !== 'android') {
      return;
    }

    await notifee.displayNotification({
      id: notificationId,
      title: 'Download Failed',
      body: `${fileName} could not be downloaded.`,
      android: {
        channelId: 'hrms_local_notifications',
        smallIcon: 'ic_launcher',
        ongoing: false,
        autoCancel: true,
      },
    });
  };

  // ---------------------------------------------------------------------------
  // GENERATE / SELECT THUMBNAIL
  // ---------------------------------------------------------------------------

  const createThumbnail = async (
    savedPath: string,
    mimeType: string,
  ): Promise<{
    thumbnailUri: string;
    thumbnailType: ThumbnailType;
  }> => {
    let thumbnailUri = '';
    let thumbnailType: ThumbnailType = 'NONE';

    if (mimeType === 'application/pdf') {
      try {
        const thumbnail =
          await generateAppFileThumbnail(savedPath);

        thumbnailUri = thumbnail.uri;
        thumbnailType = 'PDF_PAGE';

        console.log(
          '[Thumbnail] PDF thumbnail generated:',
          thumbnailUri,
        );
      } catch (error) {
        console.warn(
          '[Thumbnail] PDF generation failed:',
          error,
        );
      }
    } else if (mimeType.startsWith('image/')) {
      thumbnailUri = savedPath;
      thumbnailType = 'IMAGE';
    }

    if (thumbnailUri) {
      try {
        const thumbnailPath =
          normalizeFilePath(thumbnailUri);

        const thumbnailExists =
          await ReactNativeBlobUtil.fs.exists(
            thumbnailPath,
          );

        if (!thumbnailExists) {
          thumbnailUri = '';
          thumbnailType = 'NONE';
        }
      } catch (error) {
        console.warn(
          '[Thumbnail] Verification failed:',
          error,
        );

        thumbnailUri = '';
        thumbnailType = 'NONE';
      }
    }

    return {
      thumbnailUri,
      thumbnailType,
    };
  };

  // ---------------------------------------------------------------------------
  // SEND COMPLETION NOTIFICATION THROUGH APPLICATION FACADE
  // ---------------------------------------------------------------------------

  const sendDownloadNotification = async (
    fileName: string,
    savedPath: string,
    fileSize: number,
    mimeType: string,
    thumbnailUri: string,
    thumbnailType: ThumbnailType,
  ) => {
    return send({
      title: 'Download Completed',
      body: `${fileName} has been downloaded successfully.`,
      category: 'MOBILE_APP',

      channels: [
        AppNotificationChannel.LOCAL,
      ],

      userId: TEST_SCOPE.userId,
      tenantId: TEST_SCOPE.tenantId,
      source: 'LOCAL',

      data: {
        fileName,
        filePath: savedPath,
        fileSize,
        mimeType,
        event: 'DOWNLOAD_COMPLETED',
        thumbnailUri,
        thumbnailType,
      },
    });
  };

  // ---------------------------------------------------------------------------
  // PAUSE DOWNLOAD
  // ---------------------------------------------------------------------------

  const handlePauseDownload = useCallback(async () => {
    const task = downloadTaskRef.current;

    if (
      !task ||
      downloadStatusRef.current !== 'DOWNLOADING'
    ) {
      return;
    }

    try {
      await task.pause();

      setStatus('PAUSED');

      const currentDownload = downloadingRef.current;
      const notificationId = notificationIdRef.current;

      if (currentDownload && notificationId) {
        await showProgressNotification(
          notificationId,
          currentDownload.fileName,
          currentDownload.progress.percentage,
          'PAUSED',
        );
      }

      console.log('[Download] Paused.');

    } catch (error) {
      console.warn('[Download] Pause failed:', error);

      Alert.alert(
        'Pause Failed',
        'Unable to pause this download.',
      );
    }
  }, []);

  // ---------------------------------------------------------------------------
  // RESUME DOWNLOAD
  // ---------------------------------------------------------------------------

  const handleResumeDownload = useCallback(async () => {
    const task = downloadTaskRef.current;

    if (
      !task ||
      downloadStatusRef.current !== 'PAUSED'
    ) {
      return;
    }

    try {
      await task.resume();

      setStatus('DOWNLOADING');

      const currentDownload = downloadingRef.current;
      const notificationId = notificationIdRef.current;

      if (currentDownload && notificationId) {
        await showProgressNotification(
          notificationId,
          currentDownload.fileName,
          currentDownload.progress.percentage,
          'DOWNLOADING',
        );
      }

      console.log('[Download] Resumed.');

    } catch (error) {
      console.warn('[Download] Resume failed:', error);

      Alert.alert(
        'Resume Failed',
        'Unable to resume this download. The server may not support resuming.',
      );
    }
  }, []);

  // ---------------------------------------------------------------------------
  // CANCEL DOWNLOAD
  // ---------------------------------------------------------------------------

  const performCancelDownload = useCallback(async () => {
    const task = downloadTaskRef.current;

    if (!task) {
      return;
    }

    try {
      cancelRequestedRef.current = true;

      await task.cancel();

      console.log('[Download] Cancellation requested.');

    } catch (error) {
      // The download promise handles cancellation and cleanup.
      console.log('[Download] Cancel request:', error);
    }
  }, []);

  const handleCancelDownload = useCallback(() => {
    if (!downloadTaskRef.current) {
      return;
    }

    Alert.alert(
      'Cancel Download',
      'Are you sure you want to cancel this download?',
      [
        {
          text: 'Continue',
          style: 'cancel',
        },
        {
          text: 'Cancel Download',
          style: 'destructive',
          onPress: () => {
            void performCancelDownload();
          },
        },
      ],
    );
  }, [performCancelDownload]);

  // ---------------------------------------------------------------------------
  // NOTIFICATION ACTION LISTENER
  // ---------------------------------------------------------------------------

  // Keep the latest handlers without repeatedly registering listeners.
  const actionHandlersRef = useRef({
    pause: handlePauseDownload,
    resume: handleResumeDownload,
    cancel: handleCancelDownload,
  });

  actionHandlersRef.current = {
    pause: handlePauseDownload,
    resume: handleResumeDownload,
    cancel: handleCancelDownload,
  };

  useEffect(() => {
    const unsubscribe = notifee.onForegroundEvent(
      async ({ type, detail }) => {
        if (type !== EventType.ACTION_PRESS) {
          return;
        }

        const actionId = detail.pressAction?.id;

        console.log(
          '[Notification Action]',
          actionId,
        );

        switch (actionId) {
          case 'DOWNLOAD_PAUSE':
            await actionHandlersRef.current.pause();
            break;

          case 'DOWNLOAD_RESUME':
            await actionHandlersRef.current.resume();
            break;

          case 'DOWNLOAD_CANCEL':
            actionHandlersRef.current.cancel();
            break;

          default:
            break;
        }
      },
    );

    return unsubscribe;
  }, []);

  // ---------------------------------------------------------------------------
  // DOWNLOAD FILE
  // ---------------------------------------------------------------------------

  const handleDownload = async (
    fileId: string,
    fileName: string,
    downloadUrl: string,
    mimeType: string,
  ) => {
    if (downloadTaskRef.current) {
      Alert.alert(
        'Download in progress',
        'Please finish or cancel the current download first.',
      );

      return;
    }

    setErrorMessage(null);

    cancelRequestedRef.current = false;
    setStatus('DOWNLOADING');

    const notificationId =
      `download-${fileId}-${Date.now()}`;

    notificationIdRef.current = notificationId;

    const filePath =
      `${ReactNativeBlobUtil.fs.dirs.DocumentDir}/${fileName}`;

    updateDownloading({
      fileId,
      fileName,
      progress: {
        received: 0,
        total: 0,
        percentage: 0,
      },
    });

    try {
      // 1. Check notification engine initialization.
      if (!isInitialized()) {
        throw new Error(
          'Notification engine is not initialized.',
        );
      }

      // 2. Show initial Android notification.
      if (Platform.OS === 'android') {
        await showProgressNotification(
          notificationId,
          fileName,
          0,
          'DOWNLOADING',
          true,
        );
      }

      // 3. Start network download.
      const downloadTask = ReactNativeBlobUtil
        .config({
          path: filePath,
          overwrite: true,
          timeout: 120000,
        })
        .fetch('GET', downloadUrl);

      const controlledTask =
        downloadTask as typeof downloadTask &
          DownloadTaskController;

      downloadTaskRef.current = controlledTask;

      // 4. Track progress.
      controlledTask.progress(
        { interval: 500 },
        (received, total) => {
          if (cancelRequestedRef.current) {
            return;
          }

          const receivedBytes = Number(received);
          const totalBytes = Number(total);

          const percentage =
            totalBytes > 0
              ? Math.min(
                  100,
                  Math.round(
                    (receivedBytes / totalBytes) * 100,
                  ),
                )
              : 0;

          const nextDownload: DownloadingFile = {
            fileId,
            fileName,
            progress: {
              received: receivedBytes,
              total: totalBytes,
              percentage,
            },
          };

          updateDownloading(nextDownload);

          // Update the notification while actively downloading.
          if (
            Platform.OS === 'android' &&
            downloadStatusRef.current === 'DOWNLOADING'
          ) {
            void showProgressNotification(
              notificationId,
              fileName,
              percentage,
              'DOWNLOADING',
              totalBytes <= 0,
            ).catch(notificationError => {
              console.warn(
                '[Download] Notification update failed:',
                notificationError,
              );
            });
          }
        },
      );

      // 5. Wait for download completion.
      const response = await controlledTask;

      if (cancelRequestedRef.current) {
        return;
      }

      // 6. Validate HTTP response.
      const statusCode = response.info().status;

      if (statusCode < 200 || statusCode >= 300) {
        throw new Error(
          `Download failed. HTTP status: ${statusCode}`,
        );
      }

      const savedPath = response.path();

      if (!savedPath) {
        throw new Error(
          'Download completed, but the saved file path is unavailable.',
        );
      }

      // 7. Verify file exists.
      const exists =
        await ReactNativeBlobUtil.fs.exists(savedPath);

      if (!exists) {
        throw new Error(
          'Downloaded file could not be found.',
        );
      }

      // 8. Verify file size.
      const fileStats =
        await ReactNativeBlobUtil.fs.stat(savedPath);

      const fileSize = Number(fileStats.size);

      if (!Number.isFinite(fileSize) || fileSize <= 0) {
        throw new Error(
          'Downloaded file is empty or invalid.',
        );
      }

      // 9. Generate / select thumbnail.
      const {
        thumbnailUri,
        thumbnailType,
      } = await createThumbnail(savedPath, mimeType);

      // 10. Save download history.
      const downloadedFile: DownloadedFile = {
        fileName,
        filePath: savedPath,
        size: fileSize,
        mimeType,
      };

      setDownloadedFiles(previous => [
        downloadedFile,
        ...previous.filter(
          item => item.fileName !== fileName,
        ),
      ]);

      // 11. Cancel progress notification.
      if (Platform.OS === 'android') {
        try {
          await notifee.cancelNotification(notificationId);
        } catch (notificationError) {
          console.warn(
            '[Download] Progress notification cleanup failed:',
            notificationError,
          );
        }
      }

      // 12. Send completion notification through Application facade.
      try {
        const result = await sendDownloadNotification(
          fileName,
          savedPath,
          fileSize,
          mimeType,
          thumbnailUri,
          thumbnailType,
        );

        console.log(
          '[Download] Notification result:',
          result,
        );

        if (result.failedChannels.length > 0) {
          console.warn(
            '[Download] Channel failures:',
            result.failedChannels,
          );
        }

        Alert.alert(
          'Download Completed',
          `${fileName} downloaded successfully.\n\n` +
            `Size: ${formatFileSize(fileSize)}\n\n` +
            'Local notification dispatched.',
        );
      } catch (notificationError) {
        console.warn(
          '[Download] Completion notification failed:',
          notificationError,
        );

        Alert.alert(
          'Download Completed',
          `${fileName} was downloaded successfully, ` +
            'but the notification could not be dispatched.',
        );
      }

    } catch (error) {
      const errorCode =
        typeof error === 'object' &&
        error !== null &&
        'code' in error
          ? String(error.code)
          : '';

      const wasCancelled =
        cancelRequestedRef.current ||
        errorCode === 'ECANCELED';

      // 13. Cancellation is not a download failure.
      if (wasCancelled) {
        console.log('[Download] Cancelled.');

        try {
          const exists =
            await ReactNativeBlobUtil.fs.exists(filePath);

          if (exists) {
            await ReactNativeBlobUtil.fs.unlink(filePath);
          }
        } catch (cleanupError) {
          console.warn(
            '[Download] Partial file cleanup failed:',
            cleanupError,
          );
        }

        if (Platform.OS === 'android') {
          try {
            await notifee.cancelNotification(notificationId);
          } catch (notificationError) {
            console.warn(
              '[Download] Notification cleanup failed:',
              notificationError,
            );
          }
        }

        Alert.alert(
          'Download Cancelled',
          `${fileName} download has been cancelled.`,
        );

        return;
      }

      // 14. Handle genuine failures.
      const message =
        error instanceof Error
          ? error.message
          : 'An unexpected download error occurred.';

      setErrorMessage(message);

      if (Platform.OS === 'android') {
        try {
          await showDownloadFailureNotification(
            notificationId,
            fileName,
          );
        } catch (notificationError) {
          console.warn(
            '[Download] Failure notification failed:',
            notificationError,
          );
        }
      }

      Alert.alert(
        'Download Failed',
        message,
      );

    } finally {
      downloadTaskRef.current = null;
      notificationIdRef.current = null;
      cancelRequestedRef.current = false;

      updateDownloading(null);
      setStatus('IDLE');
    }
  };

  // ---------------------------------------------------------------------------
  // UI
  // ---------------------------------------------------------------------------

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          Download Manager
        </Text>

        <Text style={styles.subHeading}>
          Download files, pause, resume or cancel them,
          and receive notifications after completion.
        </Text>

        {/* AVAILABLE DOWNLOADS */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Available Downloads
          </Text>

          {DOWNLOAD_FILES.map(file => {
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

                {isCurrentDownload && downloading ? (
                  <View style={styles.progressContainer}>
                    <View style={styles.progressHeader}>
                      <Text style={styles.progressText}>
                        {downloadStatus === 'PAUSED'
                          ? 'Download Paused'
                          : 'Downloading...'}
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

                    {/* IN-APP ACTIONS */}

                    <View style={styles.actionRow}>
                      {downloadStatus === 'PAUSED' ? (
                        <TouchableOpacity
                          style={styles.resumeButton}
                          activeOpacity={0.8}
                          onPress={handleResumeDownload}
                        >
                          <Text style={styles.actionButtonText}>
                            Resume
                          </Text>
                        </TouchableOpacity>
                      ) : (
                        <TouchableOpacity
                          style={styles.pauseButton}
                          activeOpacity={0.8}
                          onPress={handlePauseDownload}
                        >
                          <Text style={styles.actionButtonText}>
                            Pause
                          </Text>
                        </TouchableOpacity>
                      )}

                      <TouchableOpacity
                        style={styles.cancelButton}
                        activeOpacity={0.8}
                        onPress={handleCancelDownload}
                      >
                        <Text style={styles.actionButtonText}>
                          Cancel
                        </Text>
                      </TouchableOpacity>
                    </View>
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

        {/* ERROR */}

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

        {/* DOWNLOAD HISTORY */}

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

        {/* NOTIFICATION INFORMATION */}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Download Flow
          </Text>

          <Text style={styles.infoText}>
            1. User starts a file download.
          </Text>

          <Text style={styles.infoText}>
            2. Android displays a persistent progress notification.
          </Text>

          <Text style={styles.infoText}>
            3. Notification displays Pause and Cancel actions.
          </Text>

          <Text style={styles.infoText}>
            4. Pausing changes the notification action to Resume.
          </Text>

          <Text style={styles.infoText}>
            5. Resuming continues the download when supported by the server.
          </Text>

          <Text style={styles.infoText}>
            6. Cancelling removes the partial file.
          </Text>

          <Text style={styles.infoText}>
            7. Application verifies the completed file.
          </Text>

          <Text style={styles.infoText}>
            8. Application generates or selects a thumbnail.
          </Text>

          <Text style={styles.infoText}>
            9. useAppNotification().send() dispatches the completion notification.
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

  section: {
    marginTop: 28,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#172B4D',
    marginBottom: 14,
  },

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

  actionRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 10,
  },

  pauseButton: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#E69A24',
    alignItems: 'center',
    justifyContent: 'center',
  },

  resumeButton: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#218A48',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelButton: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#D94343',
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },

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
});

export default DownloadNotificationTestScreen;