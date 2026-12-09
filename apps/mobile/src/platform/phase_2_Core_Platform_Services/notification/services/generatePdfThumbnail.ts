
import PdfThumbnail from 'react-native-pdf-thumbnail';

export interface PdfThumbnailResult {
  uri: string;
  width: number;
  height: number;
}

export async function generatePdfThumbnail(
  pdfPath: string,
): Promise<PdfThumbnailResult> {
  if (!pdfPath || !pdfPath.trim()) {
    throw new Error('PDF path is required.');
  }

  const thumbnail = await PdfThumbnail.generate(
    pdfPath,
    0,
    {
      quality: 80,
      maxWidth: 600,
      maxHeight: 800,
    },
  );

  if (!thumbnail.uri) {
    throw new Error('PDF thumbnail generation failed.');
  }

  return thumbnail;
}
