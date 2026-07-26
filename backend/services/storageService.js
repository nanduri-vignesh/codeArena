/**
 * Production File Storage Abstraction Layer
 * Supports: Avatar Upload, Badge Images, Achievement Icons
 * Provider interface for future: Cloudinary, AWS S3, Firebase Storage
 */
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import logger from '../config/logger.js';
import env from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadRoot = path.join(__dirname, '../uploads');

// Ensure upload root exists
if (!fs.existsSync(uploadRoot)) {
  fs.mkdirSync(uploadRoot, { recursive: true });
}

// ──────────────────────────── Provider Registry ────────────────────────────
const providers = {
  /**
   * Local filesystem storage provider
   */
  local: {
    upload: async ({ buffer, filename, folder }) => {
      const targetDir = path.join(uploadRoot, folder);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      const targetPath = path.join(targetDir, filename);
      fs.writeFileSync(targetPath, buffer);
      const url = `/uploads/${folder}/${filename}`;
      logger.info(`[Storage:local] File uploaded: ${url}`);
      return { url, provider: 'local', path: targetPath };
    },

    delete: async ({ folder, filename }) => {
      const targetPath = path.join(uploadRoot, folder, filename);
      if (fs.existsSync(targetPath)) {
        fs.unlinkSync(targetPath);
        logger.info(`[Storage:local] File deleted: ${targetPath}`);
        return true;
      }
      return false;
    },

    exists: async ({ folder, filename }) => {
      const targetPath = path.join(uploadRoot, folder, filename);
      return fs.existsSync(targetPath);
    },
  },

  /**
   * Cloudinary provider placeholder — implement when FEATURE_STORAGE extends
   */
  cloudinary: {
    upload: async (params) => {
      throw new Error('Cloudinary provider not yet configured. Set CLOUDINARY_URL in environment.');
    },
    delete: async (params) => {
      throw new Error('Cloudinary provider not yet configured.');
    },
    exists: async () => false,
  },

  /**
   * AWS S3 provider placeholder
   */
  s3: {
    upload: async (params) => {
      throw new Error('S3 provider not yet configured. Set AWS_S3_BUCKET in environment.');
    },
    delete: async (params) => {
      throw new Error('S3 provider not yet configured.');
    },
    exists: async () => false,
  },

  /**
   * Firebase Storage provider placeholder
   */
  firebase: {
    upload: async (params) => {
      throw new Error('Firebase Storage not yet configured. Set FIREBASE_STORAGE_BUCKET in environment.');
    },
    delete: async (params) => {
      throw new Error('Firebase Storage not yet configured.');
    },
    exists: async () => false,
  },
};

// ──────────────────────────── Public API ────────────────────────────

/**
 * Get storage provider instance
 */
const getProvider = (providerName) => {
  const provider = providers[providerName];
  if (!provider) {
    throw new Error(`Unsupported storage provider: ${providerName}. Supported: ${Object.keys(providers).join(', ')}`);
  }
  return provider;
};

/**
 * Upload a file using configured provider
 */
export const uploadFile = async ({ buffer, filename, folder = 'misc', provider = null }) => {
  const providerName = provider || env.STORAGE_PROVIDER || 'local';
  const storageProvider = getProvider(providerName);
  return storageProvider.upload({ buffer, filename, folder });
};

/**
 * Delete a file using configured provider
 */
export const deleteFile = async ({ folder, filename, provider = null }) => {
  const providerName = provider || env.STORAGE_PROVIDER || 'local';
  const storageProvider = getProvider(providerName);
  return storageProvider.delete({ folder, filename });
};

/**
 * Check if file exists
 */
export const fileExists = async ({ folder, filename, provider = null }) => {
  const providerName = provider || env.STORAGE_PROVIDER || 'local';
  const storageProvider = getProvider(providerName);
  return storageProvider.exists({ folder, filename });
};

/**
 * Get list of supported providers
 */
export const getSupportedProviders = () => Object.keys(providers);

// Predefined folder constants
export const STORAGE_FOLDERS = {
  AVATARS: 'avatars',
  BADGES: 'badges',
  ACHIEVEMENTS: 'achievement-icons',
  MISC: 'misc',
};

export default {
  uploadFile,
  deleteFile,
  fileExists,
  getSupportedProviders,
  STORAGE_FOLDERS,
};
