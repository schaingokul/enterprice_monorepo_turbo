import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  Alert,
  Platform,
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

export interface DownloadedFile {
  fileName: string;
  filePath: string;
  size: number;
  mimeType: string;
}

export interface DownloadProgress {
  received: number;
  total: number;
  percentage: number;
}

export interface DownloadingFile {
  fileId: string;
  fileName: string;
  progress: DownloadProgress;
}

export type ThumbnailType = 'PDF_PAGE' | 'IMAGE' | 'NONE';

export type DownloadStatus =
  | 'IDLE'
  | 'DOWNLOADING'
  | 'PAUSED';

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
// RESUMABLE DOWNLOAD HELPERS
// -----------------------------------------------------------------------------

const getResponseHeader = (
  headers: Record<string, unknown> | undefined,
  headerName: string,
): string => {
  if (!headers) {
    return '';
  }

  const matchingKey = Object.keys(headers).find(
    key => key.toLowerCase() === headerName.toLowerCase(),
  );

  if (!matchingKey) {
    return '';
  }

  return String(headers[matchingKey] ?? '');
};

const getExistingFileSize = async (
  filePath: string,
): Promise<number> => {
  try {
    const exists =
      await ReactNativeBlobUtil.fs.exists(filePath);

    if (!exists) {
      return 0;
    }

    const stats =
      await ReactNativeBlobUtil.fs.stat(filePath);

    const size = Number(stats.size);

    return Number.isFinite(size) && size > 0
      ? size
      : 0;
  } catch (error) {
    console.warn(
      '[Download] Existing partial file inspection failed:',
      error,
    );

    return 0;
  }
};

const deletePartialFile = async (
  filePath: string,
): Promise<void> => {
  try {
    const exists =
      await ReactNativeBlobUtil.fs.exists(filePath);

    if (exists) {
      await ReactNativeBlobUtil.fs.unlink(filePath);

      console.log(
        '[Download] Partial file deleted:',
        filePath,
      );
    }
  } catch (error) {
    console.warn(
      '[Download] Partial file cleanup failed:',
      error,
    );
  }
};

// -----------------------------------------------------------------------------
// NOTIFICATION MANAGER LOGIC
// -----------------------------------------------------------------------------

export const useNotificationManager = () => {
  const { send, isInitialized } = useAppNotification();

  // ---------------------------------------------------------------------------
  // NORMAL MESSAGE STATE
  // ---------------------------------------------------------------------------

  const [messageTitle, setMessageTitle] = useState('');
  const [messageBody, setMessageBody] = useState('');

  const [isSendingMessage, setIsSendingMessage] =
    useState(false);

  // ---------------------------------------------------------------------------
  // DOWNLOAD STATE
  // ---------------------------------------------------------------------------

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

  // ---------------------------------------------------------------------------
  // SYNCHRONIZE STATE AND REFERENCES
  // ---------------------------------------------------------------------------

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
  // CHECK NOTIFICATION ENGINE
  // ---------------------------------------------------------------------------

  const checkNotificationInitialization = () => {
    if (!isInitialized()) {
      throw new Error(
        'Notification engine is not initialized.',
      );
    }
  };

  // ---------------------------------------------------------------------------
  // 1. SEND NORMAL MESSAGE NOTIFICATION
  // ---------------------------------------------------------------------------

  const handleSendMessage = async (): Promise<void> => {
    if (!messageTitle.trim()) {
      Alert.alert(
        'Validation',
        'Please enter notification title.',
      );
      return;
    }

    if (!messageBody.trim()) {
      Alert.alert(
        'Validation',
        'Please enter notification message.',
      );
      return;
    }

    if (isSendingMessage) {
      return;
    }

    setIsSendingMessage(true);

    try {
      checkNotificationInitialization();

      const result = await send({
        title: messageTitle.trim(),
        body: messageBody.trim(),
        category: 'MOBILE_APP',

        channels: [
          AppNotificationChannel.LOCAL,
        ],

        userId: TEST_SCOPE.userId,
        tenantId: TEST_SCOPE.tenantId,
        source: 'LOCAL',

        data: {
          event: 'NORMAL_MESSAGE',
          messageTitle: messageTitle.trim(),
          messageBody: messageBody.trim(),
        },
      });

      console.log(
        '[NotificationManager] Message result:',
        result,
      );

      if (result.failedChannels.length > 0) {
        throw new Error(
          'Message notification could not be dispatched.',
        );
      }

      setMessageTitle('');
      setMessageBody('');

      Alert.alert(
        'Notification Sent',
        'Your message notification was sent successfully.',
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to send message notification.';

      console.error(
        '[NotificationManager] Message failed:',
        error,
      );

      Alert.alert(
        'Notification Failed',
        message,
      );
    } finally {
      setIsSendingMessage(false);
    }
  };

  // ---------------------------------------------------------------------------
  // 2. ANDROID DOWNLOAD PROGRESS NOTIFICATION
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
  // 3. DOWNLOAD FAILURE NOTIFICATION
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
  // 4. GENERATE / SELECT THUMBNAIL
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
  // 5. SEND DOWNLOAD COMPLETION NOTIFICATION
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
  // 6. PAUSE DOWNLOAD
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
  // 7. RESUME DOWNLOAD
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
  // 8. CANCEL DOWNLOAD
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
      // Download catch block handles cleanup.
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
  // 9. ANDROID NOTIFICATION ACTION LISTENER
  // ---------------------------------------------------------------------------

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
  // 10. DOWNLOAD FILE WITH HTTP RANGE RESUME
  // ---------------------------------------------------------------------------

  const handleDownload = async (
    fileId: string,
    fileName: string,
    downloadUrl: string,
    mimeType: string,
  ): Promise<void> => {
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

    const notificationId = `download-${fileId}-${Date.now()}`;
    notificationIdRef.current = notificationId;

    const filePath =
      `${ReactNativeBlobUtil.fs.dirs.DocumentDir}/${fileName}`;
    const temporaryFilePath = `${filePath}.resume`;

    let resumeOffset = 0;
    let remoteFileSize = 0;
    let requestReceived = 0;
    let isAlreadyComplete = false;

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
      checkNotificationInitialization();

      if (Platform.OS === 'android') {
        await showProgressNotification(
          notificationId,
          fileName,
          0,
          'DOWNLOADING',
          true,
        );
      }

      // Remove an abandoned chunk from a previous attempt. The original
      // partial file is retained and is the source of the next Range offset.
      await deletePartialFile(temporaryFilePath);

      // ---------------------------------------------------------------------
      // FIND THE RESUME OFFSET
      // ---------------------------------------------------------------------

      resumeOffset = await getExistingFileSize(filePath);

      if (resumeOffset > 0) {
        console.log(
          '[Download] Existing partial file found. Resuming from:',
          formatFileSize(resumeOffset),
        );
      }

      const downloadHeaders: Record<string, string> = {
        Accept: '*/*',
      };

      if (resumeOffset > 0) {
        // A Range GET is the definitive test. Do not rely on HEAD because
        // some download hosts reject HEAD while accepting ranged GET requests.
        downloadHeaders.Range = `bytes=${resumeOffset}-`;
      }

      // ---------------------------------------------------------------------
      // START DOWNLOAD
      // ---------------------------------------------------------------------

      const downloadTask = ReactNativeBlobUtil
        .config({
          path: resumeOffset > 0 ? temporaryFilePath : filePath,
          overwrite: true,
          timeout: 120000,
        })
        .fetch('GET', downloadUrl, downloadHeaders);

      const controlledTask =
        downloadTask as typeof downloadTask & DownloadTaskController;

      downloadTaskRef.current = controlledTask;

      // ---------------------------------------------------------------------
      // TRACK DOWNLOAD PROGRESS
      // ---------------------------------------------------------------------

      controlledTask.progress(
        { interval: 500 },
        (received, total) => {
          if (cancelRequestedRef.current) {
            return;
          }

          requestReceived = Number(received) || 0;
          const responseTotal = Number(total) || 0;

          // For a valid 206 response, the server sends only the remaining
          // bytes, so the existing file size is included in progress.
          const receivedBytes = resumeOffset + requestReceived;
          const totalBytes = remoteFileSize > 0
            ? remoteFileSize
            : resumeOffset + responseTotal;

          const percentage = totalBytes > 0
            ? Math.min(
                100,
                Math.round((receivedBytes / totalBytes) * 100),
              )
            : 0;

          updateDownloading({
            fileId,
            fileName,
            progress: {
              received: receivedBytes,
              total: totalBytes,
              percentage,
            },
          });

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

      // ---------------------------------------------------------------------
      // WAIT FOR DOWNLOAD COMPLETION
      // ---------------------------------------------------------------------

      const response = await controlledTask;

      if (cancelRequestedRef.current) {
        return;
      }

      const responseInfo = response.info();
      const statusCode = responseInfo.status;
      const responseHeaders = responseInfo.headers as
        | Record<string, unknown>
        | undefined;

      console.log('[Download] HTTP response:', {
        fileName,
        statusCode,
        resumeOffset,
        headers: responseHeaders,
      });

      // ---------------------------------------------------------------------
      // HANDLE A RANGE REQUEST THAT IS ALREADY COMPLETE (HTTP 416)
      // ---------------------------------------------------------------------

      if (resumeOffset > 0 && statusCode === 416) {
        const contentRange = getResponseHeader(
          responseHeaders,
          'Content-Range',
        );
        const unsatisfiedRange = contentRange.match(/^bytes\s+\*\/(\d+)$/i);

        if (
          unsatisfiedRange &&
          Number(unsatisfiedRange[1]) === resumeOffset
        ) {
          // The local file already has exactly the server's full size.
          remoteFileSize = resumeOffset;
          isAlreadyComplete = true;
          await deletePartialFile(temporaryFilePath);
        } else {
          await deletePartialFile(temporaryFilePath);
          throw new Error(
            `The server rejected the resume request (HTTP 416). ${
              contentRange
                ? `Content-Range: ${contentRange}`
                : 'The server did not provide a valid Content-Range.'
            }`,
          );
        }
      } else if (statusCode < 200 || statusCode >= 300) {
        // For a first request, remove an HTTP error body saved at filePath.
        // For a resumed request, retain the known-good partial file and only
        // remove the temporary response body.
        await deletePartialFile(temporaryFilePath);
        if (resumeOffset === 0) {
          await deletePartialFile(filePath);
        }
        throw new Error(`Download failed. HTTP status: ${statusCode}`);
      }

      // ---------------------------------------------------------------------
      // VALIDATE AND COMBINE A RESUMED RESPONSE
      // ---------------------------------------------------------------------

      if (!isAlreadyComplete && resumeOffset > 0) {
        const temporaryExists =
          await ReactNativeBlobUtil.fs.exists(temporaryFilePath);

        if (!temporaryExists) {
          throw new Error(
            'The resumed download completed without creating its temporary chunk file.',
          );
        }

        const temporaryStats =
          await ReactNativeBlobUtil.fs.stat(temporaryFilePath);
        const chunkSize = Number(temporaryStats.size);

        if (!Number.isFinite(chunkSize) || chunkSize <= 0) {
          await deletePartialFile(temporaryFilePath);
          throw new Error('The resumed download returned an empty chunk.');
        }

        if (statusCode === 206) {
          const contentRange = getResponseHeader(
            responseHeaders,
            'Content-Range',
          );
          const contentRangeMatch = contentRange.match(
            /^bytes\s+(\d+)-(\d+)\/(\d+)$/i,
          );

          if (!contentRangeMatch) {
            await deletePartialFile(temporaryFilePath);
            throw new Error(
              `The server returned an invalid Content-Range: ${contentRange || 'missing'}.`,
            );
          }

          const rangeStart = Number(contentRangeMatch[1]);
          const rangeEnd = Number(contentRangeMatch[2]);
          const rangeTotal = Number(contentRangeMatch[3]);
          const expectedChunkSize = rangeEnd - rangeStart + 1;

          if (
            rangeStart !== resumeOffset ||
            rangeEnd < rangeStart ||
            rangeTotal <= rangeEnd ||
            expectedChunkSize !== chunkSize
          ) {
            await deletePartialFile(temporaryFilePath);
            throw new Error(
              'The server returned a mismatched byte range. The existing partial file was kept unchanged.',
            );
          }

          remoteFileSize = rangeTotal;

          // Append the temporary file natively. The `uri` encoding copies the
          // source file into the destination in native code; it does not load
          // an 80–100 MB file into a JavaScript Base64 string.
          const appendFileFromPath =
            ReactNativeBlobUtil.fs.appendFile as unknown as (
              destinationPath: string,
              sourcePath: string,
              encoding: 'uri',
            ) => Promise<number>;

          await appendFileFromPath(
            filePath,
            temporaryFilePath,
            'uri',
          );

          await deletePartialFile(temporaryFilePath);

          console.log(
            '[Download] Resumed chunk appended successfully:',
            contentRange,
          );
        } else if (statusCode === 200) {
          // The host ignored Range and returned the complete file. Never append
          // this response to the old partial file: replace it with the full
          // response saved in the temporary path.
          const contentLength = Number(
            getResponseHeader(responseHeaders, 'Content-Length'),
          );
          remoteFileSize =
            Number.isFinite(contentLength) && contentLength > 0
              ? contentLength
              : chunkSize;

          await ReactNativeBlobUtil.fs.mv(
            temporaryFilePath,
            filePath,
          );

          // The server restarted the transfer from byte zero, so correct the
          // displayed progress after the response headers are available.
          resumeOffset = 0;
          updateDownloading({
            fileId,
            fileName,
            progress: {
              received: chunkSize,
              total: remoteFileSize,
              percentage: remoteFileSize > 0
                ? Math.min(100, Math.round((chunkSize / remoteFileSize) * 100))
                : 0,
            },
          });

          console.log(
            '[Download] Server ignored Range; replaced the partial file with a full download.',
          );
        } else {
          await deletePartialFile(temporaryFilePath);
          throw new Error(
            `Unexpected HTTP status ${statusCode} for a resumed download.`,
          );
        }
      } else if (!isAlreadyComplete) {
        // Initial (non-resumed) download. The response is already saved to
        // filePath by ReactNativeBlobUtil.
        const contentLength = Number(
          getResponseHeader(responseHeaders, 'Content-Length'),
        );
        remoteFileSize =
          Number.isFinite(contentLength) && contentLength > 0
            ? contentLength
            : Number(requestReceived) || 0;
      }

      // ---------------------------------------------------------------------
      // VERIFY FINAL FILE
      // ---------------------------------------------------------------------

      const savedPath = filePath;
      const exists = await ReactNativeBlobUtil.fs.exists(savedPath);

      if (!exists) {
        throw new Error('Downloaded file could not be found.');
      }

      const fileStats = await ReactNativeBlobUtil.fs.stat(savedPath);
      const fileSize = Number(fileStats.size);

      if (!Number.isFinite(fileSize) || fileSize <= 0) {
        throw new Error('Downloaded file is empty or invalid.');
      }

      if (remoteFileSize > 0 && fileSize !== remoteFileSize) {
        throw new Error(
          `Download is incomplete. Expected ${formatFileSize(
            remoteFileSize,
          )}, received ${formatFileSize(fileSize)}.`,
        );
      }

      // Final progress update reflects the verified complete file.
      updateDownloading({
        fileId,
        fileName,
        progress: {
          received: fileSize,
          total: fileSize,
          percentage: 100,
        },
      });

      await deletePartialFile(temporaryFilePath);

      // ---------------------------------------------------------------------
      // GENERATE THUMBNAIL
      // ---------------------------------------------------------------------

      const {
        thumbnailUri,
        thumbnailType,
      } = await createThumbnail(savedPath, mimeType);

      // ---------------------------------------------------------------------
      // SAVE DOWNLOAD HISTORY
      // ---------------------------------------------------------------------

      const downloadedFile: DownloadedFile = {
        fileName,
        filePath: savedPath,
        size: fileSize,
        mimeType,
      };

      setDownloadedFiles(previous => [
        downloadedFile,
        ...previous.filter(item => item.fileName !== fileName),
      ]);

      // ---------------------------------------------------------------------
      // REMOVE PROGRESS NOTIFICATION
      // ---------------------------------------------------------------------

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

      // ---------------------------------------------------------------------
      // SEND COMPLETION NOTIFICATION
      // ---------------------------------------------------------------------

      try {
        const result = await sendDownloadNotification(
          fileName,
          savedPath,
          fileSize,
          mimeType,
          thumbnailUri,
          thumbnailType,
        );

        console.log('[Download] Notification result:', result);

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
        cancelRequestedRef.current || errorCode === 'ECANCELED';

      if (wasCancelled) {
        console.log('[Download] Cancelled.');
        await deletePartialFile(filePath);
        await deletePartialFile(temporaryFilePath);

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

      // A network interruption keeps the original partial file so the next
      // attempt can request Range: bytes=<existing-size>-. A temporary resumed
      // chunk is never appended unless its complete Content-Range is verified.
      await deletePartialFile(temporaryFilePath);

      const message = error instanceof Error
        ? error.message
        : 'An unexpected download error occurred.';

      // console.error('[Download] Failed:', error);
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

      Alert.alert('Download Failed', message);
    } finally {
      downloadTaskRef.current = null;
      notificationIdRef.current = null;
      cancelRequestedRef.current = false;
      updateDownloading(null);
      setStatus('IDLE');
    }
  };
  // ---------------------------------------------------------------------------
  // RETURN LOGIC TO UI
  // ---------------------------------------------------------------------------

  return {
    // Normal message

    messageTitle,
    setMessageTitle,

    messageBody,
    setMessageBody,

    isSendingMessage,
    handleSendMessage,

    // Download state

    downloading,
    downloadStatus,
    downloadedFiles,
    errorMessage,

    // Download configuration

    downloadFiles: DOWNLOAD_FILES,

    // Download helpers

    formatFileSize,

    // Download actions

    handleDownload,
    handlePauseDownload,
    handleResumeDownload,
    handleCancelDownload,
  };
};

export default useNotificationManager;