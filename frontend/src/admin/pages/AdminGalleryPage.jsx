import { useEffect, useState } from 'react';
import { Upload, Trash2, Search, Edit3, X, CheckSquare, Square, ArrowLeft, ArrowRight } from 'lucide-react';
import { adminApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { resolveMediaUrl } from '../../utils/media';
import ConfirmDialog from '../components/ConfirmDialog';

const CATEGORIES = [
  'Royal Mandap',
  'Wedding Stage',
  'Reception Stage',
  'Floral Entrance',
  'Haldi & Mehendi',
  'Engagement',
  'Lighting & Dining',
  'Corporate Event',
  'Festival Decor',
];

export default function AdminGalleryPage() {
  const { showToast } = useToast();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [uploadCategory, setUploadCategory] = useState('Royal Mandap');
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [editing, setEditing] = useState(null);
  const [confirmBulk, setConfirmBulk] = useState(false);

  const load = () => {
    setLoading(true);
    adminApi
      .listGallery({
        category: categoryFilter !== 'All' ? categoryFilter : undefined,
        search: search || undefined,
      })
      .then((res) => setImages(res.images || []))
      .finally(() => setLoading(false));
  };

  useEffect(load, [categoryFilter]);

  const handleUploadFiles = async (files) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      const uploaded = await adminApi.uploadMultiple(files, 'gallery');
      const items = uploaded.files.map((f, idx) => ({
        title: files[idx]?.name?.replace(/\.[^.]+$/, '') || 'Decoration Highlight',
        description: '',
        category: uploadCategory,
        imageUrl: f.url,
        publicId: f.publicId,
        aspectRatio: f.height && f.width && f.height > f.width ? 'portrait' : 'landscape',
        displayOrder: images.length + idx,
        isPublished: true,
      }));
      await adminApi.createGalleryBulk(items);
      showToast(`${items.length} photograph(s) uploaded to Gallery.`);
      load();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploading(false);
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkDelete = async () => {
    await adminApi.bulkDeleteGallery(selectedIds);
    showToast(`${selectedIds.length} image(s) deleted.`);
    setSelectedIds([]);
    setConfirmBulk(false);
    load();
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    await adminApi.updateGallery(editing._id, {
      title: editing.title,
      description: editing.description,
      category: editing.category,
      aspectRatio: editing.aspectRatio,
      isPublished: editing.isPublished,
    });
    showToast('Image metadata updated.');
    setEditing(null);
    load();
  };

  const moveOrder = async (idx, dir) => {
    const next = [...images];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setImages(next);
    await adminApi.reorderGallery(next.map((i) => i._id));
    showToast('Gallery order saved.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
            Media Library
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">Gallery Manager</h1>
        </div>
        {selectedIds.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmBulk(true)}
            className="inline-flex items-center gap-2 bg-[#681C35] text-white px-4 py-2.5 text-xs uppercase tracking-wider"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete Selected ({selectedIds.length})</span>
          </button>
        )}
      </div>

      {/* Drag & Drop Multi-Uploader */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          if (e.dataTransfer.files?.length) handleUploadFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed p-6 sm:p-8 text-center transition-colors ${
          dragActive
            ? 'border-[#4A1026] bg-[#E8D7B5]/40'
            : 'border-[#C5A15B] bg-[#FDFBF7]'
        }`}
      >
        <Upload className="w-7 h-7 text-[#C5A15B] mx-auto mb-2" />
        <p className="font-display text-xl text-[#4A1026]">
          {uploading ? 'Uploading to Cloud Media Library...' : 'Drag & Drop Multiple Decoration Photos'}
        </p>
        <p className="text-xs text-[#171514]/65 mt-1">
          Select target category, then drop or browse up to 15 high-resolution images at once.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <select
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value)}
            className="bg-[#F8F5EF] border border-[#E8D7B5] px-3 py-2 text-xs"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <label className="cursor-pointer bg-[#4A1026] text-[#E8D7B5] px-5 py-2 text-xs uppercase tracking-wider font-semibold hover:bg-[#681C35]">
            <span>Browse Files</span>
            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) handleUploadFiles(e.target.files);
                e.target.value = '';
              }}
            />
          </label>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-[#FDFBF7] border border-[#E8D7B5] p-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#A98748] absolute left-3 top-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            placeholder="Search by title or description..."
            className="w-full bg-[#F8F5EF] border border-[#E8D7B5] pl-9 pr-4 py-2 text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-[#F8F5EF] border border-[#E8D7B5] px-3 py-2 text-xs"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={load}
            className="px-4 py-2 text-xs bg-[#4A1026] text-[#E8D7B5]"
          >
            Filter
          </button>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-52 bg-[#E8D7B5]/40 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {images.map((img, idx) => {
            const isSelected = selectedIds.includes(img._id);
            return (
              <div
                key={img._id}
                className={`bg-[#FDFBF7] border transition-colors ${
                  isSelected ? 'border-[#4A1026] ring-2 ring-[#C5A15B]' : 'border-[#E8D7B5]'
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE6D5]">
                  <img
                    src={resolveMediaUrl(img.imageUrl, 600)}
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => toggleSelect(img._id)}
                    className="absolute top-2 left-2 bg-[#F8F5EF]/90 p-1 text-[#4A1026]"
                    aria-label="Select image"
                  >
                    {isSelected ? (
                      <CheckSquare className="w-4 h-4" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                  <span className="absolute bottom-2 left-2 bg-[#4A1026]/85 text-[#E8D7B5] px-2 py-0.5 text-[10px] uppercase tracking-wider">
                    {img.category}
                  </span>
                </div>

                <div className="p-3.5 space-y-2">
                  <p className="text-sm font-semibold text-[#4A1026] truncate">{img.title}</p>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => moveOrder(idx, -1)}
                        disabled={idx === 0}
                        className="p-1 border border-[#E8D7B5] disabled:opacity-30"
                      >
                        <ArrowLeft className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveOrder(idx, 1)}
                        disabled={idx === images.length - 1}
                        className="p-1 border border-[#E8D7B5] disabled:opacity-30"
                      >
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setEditing({ ...img })}
                        className="text-xs text-[#4A1026] hover:underline inline-flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await adminApi.deleteGallery(img._id);
                          showToast('Image deleted.');
                          load();
                        }}
                        className="text-xs text-[#681C35]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Metadata Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEdit}
            className="bg-[#FDFBF7] border border-[#C5A15B] max-w-md w-full p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b border-[#E8D7B5] pb-2">
              <h3 className="font-display text-2xl text-[#4A1026]">Edit Gallery Image</h3>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3 py-2 text-sm"
              placeholder="Title"
            />
            <textarea
              rows={2}
              value={editing.description || ''}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3 py-2 text-sm"
              placeholder="Description"
            />
            <select
              value={editing.category}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className="w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3 py-2 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={editing.aspectRatio || 'landscape'}
              onChange={(e) => setEditing({ ...editing, aspectRatio: e.target.value })}
              className="w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3 py-2 text-sm"
            >
              <option value="landscape">Landscape</option>
              <option value="portrait">Portrait</option>
              <option value="square">Square</option>
            </select>
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.isPublished}
                onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })}
              />
              <span>Published</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 text-xs border border-[#E8D7B5]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs bg-[#4A1026] text-[#E8D7B5] font-semibold"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={confirmBulk}
        title="Bulk Delete Images"
        message={`Permanently delete ${selectedIds.length} selected gallery images?`}
        onConfirm={handleBulkDelete}
        onCancel={() => setConfirmBulk(false)}
      />
    </div>
  );
}
