import { useState, useRef } from 'react';
import { Upload, X, Film } from 'lucide-react';
import { adminApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { resolveMediaUrl } from '../../utils/media';

export default function MediaUploadField({
  label,
  value = '',
  mediaType = 'image',
  folder = 'general',
  accept = 'image/*',
  onChange,
}) {
  const { showToast } = useToast();
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFile = async (file) => {
    if (!file) return;
    setUploading(true);
    setProgress(0);
    try {
      const res = await adminApi.uploadSingle(file, folder, (evt) => {
        if (evt.total) setProgress(Math.round((evt.loaded * 100) / evt.total));
      });
      onChange({
        url: res.url,
        publicId: res.publicId,
        mediaType: res.mediaType || 'image',
      });
      showToast('Media uploaded successfully.');
    } catch (err) {
      showToast(err.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#4A1026]">
          {label}
        </label>
      )}

      <div className="border border-dashed border-[#C5A15B] bg-[#FDFBF7] p-4 rounded-sm">
        {value ? (
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-32 h-24 bg-[#EFE6D5] border border-[#E8D7B5] overflow-hidden shrink-0 flex items-center justify-center">
              {mediaType === 'video' ? (
                <video src={resolveMediaUrl(value)} className="w-full h-full object-cover" muted />
              ) : (
                <img
                  src={resolveMediaUrl(value)}
                  alt={label || 'Preview'}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="flex-1 min-w-0 space-y-2">
              <p className="text-xs text-[#171514]/70 truncate">{value}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="px-3 py-1.5 text-xs bg-[#4A1026] text-[#E8D7B5] hover:bg-[#681C35]"
                >
                  Replace File
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ url: '', publicId: '', mediaType: 'image' })}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#E8D7B5] text-[#681C35] hover:bg-[#F3EBDD]"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div
            onClick={() => !uploading && inputRef.current?.click()}
            className="cursor-pointer py-5 text-center space-y-1.5 hover:bg-[#F8F5EF] transition-colors"
          >
            {accept.includes('video') ? (
              <Film className="w-6 h-6 text-[#C5A15B] mx-auto" />
            ) : (
              <Upload className="w-6 h-6 text-[#C5A15B] mx-auto" />
            )}
            <p className="text-xs font-medium text-[#4A1026]">
              {uploading ? `Uploading... ${progress}%` : 'Click to upload media to Cloud Storage'}
            </p>
            <p className="text-[11px] text-[#171514]/55">Supports JPG, PNG, WebP, AVIF</p>
          </div>
        )}

        {uploading && (
          <div className="mt-3 h-1.5 bg-[#E8D7B5] overflow-hidden">
            <div
              className="h-full bg-[#4A1026] transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = '';
          }}
        />
      </div>
    </div>
  );
}
