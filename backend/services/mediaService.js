const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

const UPLOADS_ROOT = path.join(__dirname, '..', 'uploads');

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function sanitizeFolder(folder = 'general') {
  return String(folder).replace(/[^a-zA-Z0-9_-]/g, '') || 'general';
}

function getExtensionFromMime(mimetype, originalname = '') {
  const extFromName = path.extname(originalname).toLowerCase();
  if (extFromName && extFromName.length <= 6) return extFromName;
  const map = {
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/avif': '.avif',
    'image/svg+xml': '.svg',
    'video/mp4': '.mp4',
    'video/webm': '.webm',
  };
  return map[mimetype] || '.bin';
}

/**
 * Upload media buffer to Cloudinary (with automatic optimization) or local /uploads in dev.
 */
async function uploadMedia(file, folder = 'general') {
  const safeFolder = sanitizeFolder(folder);
  const isVideo = file.mimetype.startsWith('video/');

  if (isCloudinaryConfigured()) {
    return new Promise((resolve, reject) => {
      const options = {
        folder: `new-hanuman-decorators/${safeFolder}`,
        resource_type: isVideo ? 'video' : 'image',
        ...(isVideo
          ? {}
          : {
              transformation: [{ quality: 'auto', fetch_format: 'auto' }],
            }),
      };

      const stream = cloudinary.uploader.upload_stream(options, (err, result) => {
        if (err) return reject(err);
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          mediaType: isVideo ? 'video' : 'image',
          width: result.width || null,
          height: result.height || null,
          storage: 'cloudinary',
        });
      });
      stream.end(file.buffer);
    });
  }

  // Local fallback for development when Cloudinary keys are not yet supplied
  const targetDir = path.join(UPLOADS_ROOT, safeFolder);
  ensureDir(targetDir);
  const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${getExtensionFromMime(
    file.mimetype,
    file.originalname
  )}`;
  const targetPath = path.join(targetDir, uniqueName);
  await fs.promises.writeFile(targetPath, file.buffer);

  return {
    url: `/uploads/${safeFolder}/${uniqueName}`,
    publicId: `local/${safeFolder}/${uniqueName}`,
    mediaType: isVideo ? 'video' : 'image',
    width: null,
    height: null,
    storage: 'local',
  };
}

async function deleteMedia(publicId) {
  if (!publicId) return;

  if (publicId.startsWith('local/')) {
    const relative = publicId.replace(/^local\//, '');
    const filePath = path.join(UPLOADS_ROOT, relative);
    if (filePath.startsWith(UPLOADS_ROOT) && fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath).catch(() => {});
    }
    return;
  }

  if (isCloudinaryConfigured()) {
    await cloudinary.uploader.destroy(publicId).catch(() => {});
  }
}

module.exports = { uploadMedia, deleteMedia };
