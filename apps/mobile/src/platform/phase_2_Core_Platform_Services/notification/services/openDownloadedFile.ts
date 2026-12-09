
import { fs, open } from 'react-native-blob-util';

export async function openDownloadedFile(
  filePath: unknown,
  mimeType: unknown = 'application/pdf',
): Promise<void> {
  if (
    typeof filePath !== 'string' ||
    filePath.trim().length === 0
  ) {
    throw new Error('Downloaded file path is missing.');
  }

  const exists = await fs.exists(filePath);

  if (!exists) {
    throw new Error(
      'Downloaded file does not exist at the saved location.',
    );
  }

  const mime =
    typeof mimeType === 'string'
      ? mimeType
      : 'application/pdf';

  await open.file(filePath, { mime });
}
