// src/lib/cloudinary/cloudinary-service.ts

import { v2 as cloudinary } from 'cloudinary';
import { Readable } from 'stream';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
  secure: true,
});

// Types
interface UploadOptions {
  folder?: string;
  public_id?: string;
  resource_type?: 'image' | 'video' | 'raw' | 'auto';
  transformation?: any;
  tags?: string[];
  metadata?: Record<string, string>;
}

interface UploadResult {
  url: string;
  publicId: string;
  format: string;
  width?: number;
  height?: number;
  size: number;
  resourceType: string;
  createdAt: string;
}

interface DeleteResult {
  success: boolean;
  message: string;
}

// Allowed file types and sizes
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const ALLOWED_DOCUMENT_TYPES = ['application/pdf'];
const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm'];
const ALLOWED_ALL_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_DOCUMENT_TYPES, ...ALLOWED_VIDEO_TYPES];

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_DOCUMENT_SIZE = 50 * 1024 * 1024; // 50MB
const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100MB

// Folder structure
const FOLDERS = {
  PROFILES: 'telehealth/profiles',
  DOCTOR_CERTIFICATES: 'telehealth/doctor-certificates',
  PRESCRIPTIONS: 'telehealth/prescriptions',
  MEDICAL_REPORTS: 'telehealth/medical-reports',
  CONSULTATION_FILES: 'telehealth/consultation-files',
  CHAT_ATTACHMENTS: 'telehealth/chat-attachments',
  LAB_REPORTS: 'telehealth/medical-reports/lab-reports',
  SCANS: 'telehealth/medical-reports/scans',
  INSURANCE: 'telehealth/insurance',
};

export class CloudinaryService {
  /**
   * Upload file to Cloudinary
   */
  async uploadFile(
    file: Buffer | Uint8Array,
    fileName: string,
    mimeType: string,
    options?: UploadOptions
  ): Promise<UploadResult> {
    try {
      // Validate file
      this.validateFile(file, mimeType);

      // Determine resource type
      const resourceType = mimeType.startsWith('image/')
        ? 'image'
        : mimeType.startsWith('video/')
        ? 'video'
        : 'raw';

      // Generate unique public ID
      const publicId = options?.public_id || this.generatePublicId(fileName);

      // Upload to Cloudinary
      const result = await new Promise<any>((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: options?.folder || FOLDERS.PROFILES,
            public_id: publicId,
            resource_type: resourceType,
            type: 'upload',
            overwrite: true,
            invalidate: true,
            use_filename: true,
            unique_filename: true,
            tags: options?.tags || ['telehealth'],
            metadata: options?.metadata,
            transformation: options?.transformation,
            // Security options
            sign_url: true,
            secure: true,
            // Optimization
            quality: 'auto',
            fetch_format: 'auto',
            // Backup
            backup: true,
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        const buffer = Buffer.from(file);
        const stream = new Readable();
        stream.push(buffer);
        stream.push(null);
        stream.pipe(uploadStream);
      });

      return {
        url: result.secure_url,
        publicId: result.public_id,
        format: result.format,
        width: result.width,
        height: result.height,
        size: result.bytes,
        resourceType: result.resource_type,
        createdAt: result.created_at,
      };
    } catch (error: any) {
      throw new Error(`Cloudinary upload failed: ${error.message}`);
    }
  }

  /**
   * Upload profile picture
   */
  async uploadProfilePicture(
    file: Buffer,
    fileName: string,
    userId: string
  ): Promise<UploadResult> {
    return this.uploadFile(file, fileName, 'image/jpeg', {
      folder: FOLDERS.PROFILES,
      public_id: `profile_${userId}`,
      tags: ['profile', userId],
      transformation: [
        { width: 400, height: 400, crop: 'fill', gravity: 'face' },
        { quality: 'auto', fetch_format: 'auto' },
      ],
    });
  }

  /**
   * Upload doctor certificate
   */
  async uploadDoctorCertificate(
    file: Buffer,
    fileName: string,
    doctorId: string
  ): Promise<UploadResult> {
    return this.uploadFile(file, fileName, 'application/pdf', {
      folder: FOLDERS.DOCTOR_CERTIFICATES,
      public_id: `certificate_${doctorId}_${Date.now()}`,
      tags: ['certificate', doctorId],
      metadata: {
        doctorId,
        type: 'certificate',
      },
    });
  }

  /**
   * Upload prescription PDF
   */
  async uploadPrescription(
    file: Buffer,
    prescriptionId: string
  ): Promise<UploadResult> {
    return this.uploadFile(file, `${prescriptionId}.pdf`, 'application/pdf', {
      folder: FOLDERS.PRESCRIPTIONS,
      public_id: prescriptionId,
      tags: ['prescription', prescriptionId],
      metadata: {
        prescriptionId,
        type: 'prescription',
      },
    });
  }

  /**
   * Upload medical report
   */
  async uploadMedicalReport(
    file: Buffer,
    fileName: string,
    mimeType: string,
    patientId: string,
    reportType: 'lab_report' | 'scan' | 'other'
  ): Promise<UploadResult> {
    const folder =
      reportType === 'lab_report'
        ? FOLDERS.LAB_REPORTS
        : reportType === 'scan'
        ? FOLDERS.SCANS
        : FOLDERS.MEDICAL_REPORTS;

    return this.uploadFile(file, fileName, mimeType, {
      folder,
      public_id: `report_${patientId}_${Date.now()}`,
      tags: ['medical-report', patientId, reportType],
      metadata: {
        patientId,
        reportType,
        uploadedAt: new Date().toISOString(),
      },
    });
  }

  /**
   * Upload chat attachment
   */
  async uploadChatAttachment(
    file: Buffer,
    fileName: string,
    mimeType: string,
    appointmentId: string
  ): Promise<UploadResult> {
    return this.uploadFile(file, fileName, mimeType, {
      folder: FOLDERS.CHAT_ATTACHMENTS,
      public_id: `chat_${appointmentId}_${Date.now()}`,
      tags: ['chat', appointmentId],
      metadata: {
        appointmentId,
        type: 'chat-attachment',
      },
    });
  }

  /**
   * Upload consultation file
   */
  async uploadConsultationFile(
    file: Buffer,
    fileName: string,
    mimeType: string,
    appointmentId: string
  ): Promise<UploadResult> {
    return this.uploadFile(file, fileName, mimeType, {
      folder: FOLDERS.CONSULTATION_FILES,
      public_id: `consultation_${appointmentId}_${Date.now()}`,
      tags: ['consultation', appointmentId],
      metadata: {
        appointmentId,
        type: 'consultation-file',
      },
    });
  }

  /**
   * Delete file from Cloudinary
   */
  async deleteFile(publicId: string, resourceType: string = 'image'): Promise<DeleteResult> {
    try {
      const result = await cloudinary.uploader.destroy(publicId, {
        resource_type: resourceType,
        invalidate: true,
      });

      if (result.result === 'ok') {
        return {
          success: true,
          message: 'File deleted successfully',
        };
      } else {
        return {
          success: false,
          message: result.result,
        };
      }
    } catch (error: any) {
      throw new Error(`Failed to delete file: ${error.message}`);
    }
  }

  /**
   * Delete multiple files
   */
  async deleteMultipleFiles(publicIds: string[]): Promise<DeleteResult> {
    try {
      const result = await cloudinary.api.delete_resources(publicIds, {
        invalidate: true,
      });

      const deleted = Object.values(result.deleted).filter((status) => status === 'deleted').length;

      return {
        success: deleted === publicIds.length,
        message: `Deleted ${deleted} out of ${publicIds.length} files`,
      };
    } catch (error: any) {
      throw new Error(`Failed to delete files: ${error.message}`);
    }
  }

  /**
   * Generate signed upload URL for client-side uploads
   */
  async generateSignedUploadUrl(
    folder: string,
    publicId?: string,
    tags?: string[]
  ): Promise<{ url: string; signature: string; timestamp: number; apiKey: string }> {
    try {
      const timestamp = Math.round(new Date().getTime() / 1000);
      const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET || 'telehealth_preset';

      const params: any = {
        timestamp,
        folder,
        upload_preset: uploadPreset,
      };

      if (publicId) params.public_id = publicId;
      if (tags) params.tags = tags.join(',');

      const signature = await cloudinary.utils.api_sign_request(
        params,
        process.env.CLOUDINARY_API_SECRET!
      );

      return {
        url: `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/auto/upload`,
        signature,
        timestamp,
        apiKey: process.env.CLOUDINARY_API_KEY!,
      };
    } catch (error: any) {
      throw new Error(`Failed to generate signed URL: ${error.message}`);
    }
  }

  /**
   * Generate secure URL for accessing private files
   */
  generateSecureUrl(publicId: string, options?: {
    width?: number;
    height?: number;
    crop?: string;
    quality?: string;
    format?: string;
  }): string {
    let transformations: any[] = [];

    if (options) {
      if (options.width || options.height) {
        transformations.push({
          width: options.width,
          height: options.height,
          crop: options.crop || 'fill',
        });
      }
    }

    transformations.push({
      quality: options?.quality || 'auto',
      fetch_format: options?.format || 'auto',
    });

    return cloudinary.url(publicId, {
      secure: true,
      sign_url: true,
      transformation: transformations,
    });
  }

  /**
   * Generate thumbnail URL
   */
  generateThumbnailUrl(publicId: string): string {
    return cloudinary.url(publicId, {
      secure: true,
      transformation: [
        { width: 150, height: 150, crop: 'fill', gravity: 'auto' },
        { quality: 'auto', fetch_format: 'auto' },
      ],
    });
  }

  /**
   * Get file information
   */
  async getFileInfo(publicId: string): Promise<any> {
    try {
      const result = await cloudinary.api.resource(publicId);
      return {
        publicId: result.public_id,
        url: result.secure_url,
        format: result.format,
        size: result.bytes,
        width: result.width,
        height: result.height,
        resourceType: result.resource_type,
        createdAt: result.created_at,
        tags: result.tags,
        metadata: result.metadata,
      };
    } catch (error: any) {
      throw new Error(`Failed to get file info: ${error.message}`);
    }
  }

  /**
   * List files in a folder
   */
  async listFiles(folder: string, maxResults: number = 100): Promise<any[]> {
    try {
      const result = await cloudinary.api.resources({
        type: 'upload',
        prefix: folder,
        max_results: maxResults,
      });

      return result.resources.map((resource: any) => ({
        publicId: resource.public_id,
        url: resource.secure_url,
        format: resource.format,
        size: resource.bytes,
        createdAt: resource.created_at,
      }));
    } catch (error: any) {
      throw new Error(`Failed to list files: ${error.message}`);
    }
  }

  /**
   * Rename/move file
   */
  async moveFile(fromPublicId: string, toPublicId: string): Promise<boolean> {
    try {
      const result = await cloudinary.uploader.rename(fromPublicId, toPublicId, {
        invalidate: true,
      });
      return true;
    } catch (error: any) {
      throw new Error(`Failed to move file: ${error.message}`);
    }
  }

  /**
   * Add metadata to file
   */
//   async addMetadata(publicId: string, metadata: Record<string, string>): Promise<boolean> {
//     try {
//       await cloudinary.uploader.add_tag(metadata, [publicId]);
//       return true;
//     } catch (error: any) {
//       throw new Error(`Failed to add metadata: ${error.message}`);
//     }
//   }

  /**
   * Add tags to file
   */
  async addTags(publicId: string, tags: string[]): Promise<boolean> {
    try {
      await cloudinary.uploader.add_tag(tags.join(','), [publicId]);
      return true;
    } catch (error: any) {
      throw new Error(`Failed to add tags: ${error.message}`);
    }
  }

  /**
   * Validate file before upload
   */
  private validateFile(file: Buffer | Uint8Array, mimeType: string): void {
    const fileSize = file.length;

    // Validate MIME type
    if (!ALLOWED_ALL_TYPES.includes(mimeType)) {
      throw new Error(
        `Invalid file type: ${mimeType}. Allowed types: ${ALLOWED_ALL_TYPES.join(', ')}`
      );
    }

    // Validate file size
    if (ALLOWED_IMAGE_TYPES.includes(mimeType) && fileSize > MAX_IMAGE_SIZE) {
      throw new Error(
        `Image file size (${(fileSize / (1024 * 1024)).toFixed(2)}MB) exceeds ${MAX_IMAGE_SIZE / (1024 * 1024)}MB limit`
      );
    }

    if (ALLOWED_DOCUMENT_TYPES.includes(mimeType) && fileSize > MAX_DOCUMENT_SIZE) {
      throw new Error(
        `Document file size (${(fileSize / (1024 * 1024)).toFixed(2)}MB) exceeds ${MAX_DOCUMENT_SIZE / (1024 * 1024)}MB limit`
      );
    }

    if (ALLOWED_VIDEO_TYPES.includes(mimeType) && fileSize > MAX_VIDEO_SIZE) {
      throw new Error(
        `Video file size (${(fileSize / (1024 * 1024)).toFixed(2)}MB) exceeds ${MAX_VIDEO_SIZE / (1024 * 1024)}MB limit`
      );
    }
  }

  /**
   * Generate unique public ID
   */
  private generatePublicId(fileName: string): string {
    const cleanName = fileName
      .replace(/\.[^/.]+$/, '') // Remove extension
      .replace(/[^a-zA-Z0-9]/g, '_') // Replace special chars
      .toLowerCase();
    
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    
    return `${cleanName}_${timestamp}_${random}`;
  }

  /**
   * Get optimized URL with transformations
   */
  getOptimizedUrl(publicId: string, options?: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'webp' | 'avif' | 'auto';
    crop?: 'fill' | 'fit' | 'crop' | 'scale';
    gravity?: 'auto' | 'face' | 'center';
    effect?: string;
  }): string {
    const transformations: any[] = [];

    if (options) {
      if (options.width || options.height || options.crop || options.gravity) {
        transformations.push({
          width: options.width,
          height: options.height,
          crop: options.crop || 'fill',
          gravity: options.gravity || 'auto',
        });
      }

      if (options.effect) {
        transformations.push({ effect: options.effect });
      }

      transformations.push({
        quality: options.quality || 'auto:good',
        fetch_format: options.format || 'auto',
      });
    }

    return cloudinary.url(publicId, {
      secure: true,
      transformation: transformations,
    });
  }

  /**
   * Create ZIP archive of multiple files
   */
  async createArchive(publicIds: string[], archiveName?: string): Promise<string> {
    try {
      const result = await cloudinary.utils.download_archive_url({
        public_ids: publicIds,
        resource_type: 'auto',
        target_public_id: archiveName || `archive_${Date.now()}`,
        flatten_folders: true,
        expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      });

      return result;
    } catch (error: any) {
      throw new Error(`Failed to create archive: ${error.message}`);
    }
  }

  /**
   * Check if file exists
   */
  async fileExists(publicId: string): Promise<boolean> {
    try {
      await cloudinary.api.resource(publicId);
      return true;
    } catch (error: any) {
      if (error.http_code === 404) {
        return false;
      }
      throw error;
    }
  }
}

// Export singleton instance
export const cloudinaryService = new CloudinaryService();

// Export folder structure for use in other modules
export { FOLDERS, ALLOWED_IMAGE_TYPES, ALLOWED_DOCUMENT_TYPES, ALLOWED_ALL_TYPES };