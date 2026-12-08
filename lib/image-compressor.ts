import { dbClient, getAdminStorageClient } from './supabase';
import { getAdminSessionToken } from './db';

export interface CompressionOptions {
  maxWidth?: number;
  maxHeight?: number;
  maxSizeKb?: number;
  initialQuality?: number;
}

/**
 * Automatically resizes and compresses ANY uploaded image format (JPG, PNG, HEIC, BMP, etc.)
 * into lightweight WebP format (strictly measured in KBs) in the browser before upload.
 */
export async function compressImageToWebP(
  file: File,
  options: CompressionOptions = {}
): Promise<Blob> {
  const {
    maxWidth = 1280,
    maxHeight = 960,
    maxSizeKb = 95,
    initialQuality = 0.78,
  } = options;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;

      img.onload = async () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Image processor context unavailable'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        const encode = (q: number) =>
          new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/webp', q));

        let quality = initialQuality;
        let blob = await encode(quality);

        // Iteratively step down quality until inside target KB budget
        while (blob && blob.size > maxSizeKb * 1024 && quality > 0.35) {
          quality = Math.max(0.35, quality - 0.1);
          blob = await encode(quality);
        }

        if (!blob) {
          reject(new Error('WebP conversion failed'));
          return;
        }
        resolve(blob);
      };

      img.onerror = () => reject(new Error('Could not decode selected image'));
    };

    reader.onerror = () => reject(new Error('Failed to read selected image file'));
  });
}

export async function uploadWebpImageToBucket(
  file: File,
  bucket: 'property-images' | 'payment-proofs' = 'property-images',
  compression: CompressionOptions = {}
): Promise<string> {
  const webpBlob = await compressImageToWebP(file, compression);
  const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 48);
  const fileName = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}_${cleanName}.webp`;

  const client = bucket === 'payment-proofs' ? dbClient : getAdminStorageClient(getAdminSessionToken());
  const { data, error } = await client.storage.from(bucket).upload(fileName, webpBlob, {
    contentType: 'image/webp',
    cacheControl: '31536000',
    upsert: false,
  });

  if (error) {
    throw new Error(`Media upload error: ${error.message}`);
  }

  const { data: urlData } = client.storage.from(bucket).getPublicUrl(data.path);
  return urlData.publicUrl;
}

export async function uploadPdfToStorage(file: File): Promise<string> {
  const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 48);
  const fileName = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}_${cleanName}.pdf`;

  const client = getAdminStorageClient(getAdminSessionToken());
  const { data, error } = await client.storage.from('master-plans').upload(fileName, file, {
    contentType: 'application/pdf',
    cacheControl: '31536000',
    upsert: false,
  });

  if (error) {
    throw new Error(`Document upload error: ${error.message}`);
  }

  const { data: urlData } = client.storage.from('master-plans').getPublicUrl(data.path);
  return urlData.publicUrl;
}
