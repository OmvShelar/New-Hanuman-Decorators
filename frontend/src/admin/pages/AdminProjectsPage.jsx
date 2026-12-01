import { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, ArrowUp, ArrowDown, X, Star } from 'lucide-react';
import { adminApi } from '../../services/api';
import { EVENT_CATEGORIES } from '../../data/localStore';
import { useToast } from '../../context/ToastContext';
import { resolveMediaUrl } from '../../utils/media';
import MediaUploadField from '../components/MediaUploadField';
import ConfirmDialog from '../components/ConfirmDialog';

const EMPTY_PROJECT = {
  title: '',
  category: 'Weddings',
  location: '',
  eventDate: '',
  shortDescription: '',
  description: '',
  coverImageUrl: '',
  coverImagePublicId: '',
  images: [],
  layoutSize: 'landscape',
  isPublished: true,
  isFeatured: false,
};

export default function AdminProjectsPage() {
  const { showToast } = useToast();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = () => {
    setLoading(true);
    adminApi
      .listProjects()
      .then((res) => setProjects(res.projects || []))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openNew = () => {
    setEditing(null);
    setForm(EMPTY_PROJECT);
    setModalOpen(true);
  };

  const openEdit = (proj) => {
    setEditing(proj);
    setForm(proj);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await adminApi.updateProject(editing._id, form);
        showToast('Project updated.');
      } else {
        await adminApi.createProject({ ...form, displayOrder: projects.length });
        showToast('Project created.');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleReorder = async (index, dir) => {
    const next = [...projects];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setProjects(next);
    await adminApi.reorderProjects(next.map((p) => p._id));
    showToast('Project order updated.');
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await adminApi.deleteProject(deleteTarget._id);
    showToast('Project deleted.');
    setDeleteTarget(null);
    load();
  };

  const handleUploadPhotos = async (files) => {
    try {
      const res = await adminApi.uploadMultiple(files, 'projects');
      setForm((prev) => ({
        ...prev,
        images: [
          ...(prev.images || []),
          ...res.files.map((f) => ({ url: f.url, publicId: f.publicId, caption: '' })),
        ],
      }));
      showToast('Project photographs uploaded.');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const inputClass =
    'w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A1026]';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
            Portfolio CMS
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">Projects Manager</h1>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-[#4A1026] text-[#E8D7B5] px-5 py-3 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#681C35]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {loading ? (
        <div className="h-64 bg-[#E8D7B5]/40 animate-pulse" />
      ) : (
        <div className="bg-[#FDFBF7] border border-[#E8D7B5] rounded-xl overflow-x-auto">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E8D7B5] bg-[#F3EBDD]/70 text-[11px] uppercase tracking-[0.18em] text-[#4A1026]">
                <th className="p-4">Project</th>
                <th className="p-4">Category &amp; Location</th>
                <th className="p-4">Status</th>
                <th className="p-4">Order</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D7B5]">
              {projects.map((proj, idx) => (
                <tr key={proj._id} className="hover:bg-[#F8F5EF]/60">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={resolveMediaUrl(proj.coverImageUrl, 160)}
                        alt={proj.title}
                        className="w-16 h-11 object-cover border border-[#E8D7B5] shrink-0"
                      />
                      <div>
                        <p className="font-medium text-sm text-[#4A1026] flex items-center gap-1.5">
                          {proj.title}
                          {proj.isFeatured && (
                            <Star className="w-3.5 h-3.5 fill-[#C5A15B] text-[#C5A15B]" />
                          )}
                        </p>
                        <p className="text-xs text-[#171514]/60">
                          {(proj.images?.length || 0) + (proj.coverImageUrl ? 1 : 0)} photos •{' '}
                          {proj.layoutSize}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-xs text-[#681C35]">
                    <p className="font-semibold">{proj.category}</p>
                    <p className="text-[#171514]/65">{proj.location}</p>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 text-[11px] ${
                        proj.isPublished
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-stone-200 text-stone-700'
                      }`}
                    >
                      {proj.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => handleReorder(idx, -1)}
                        disabled={idx === 0}
                        className="p-1 border border-[#E8D7B5] disabled:opacity-30"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReorder(idx, 1)}
                        disabled={idx === projects.length - 1}
                        className="p-1 border border-[#E8D7B5] disabled:opacity-30"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="p-4 text-right space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openEdit(proj)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#C5A15B] text-[#4A1026]"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(proj)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#E8D7B5] text-[#681C35]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="bg-[#FDFBF7] border border-[#C5A15B] max-w-2xl w-full p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#E8D7B5] pb-3">
              <h2 className="font-display text-2xl text-[#4A1026]">
                {editing ? 'Edit Project' : 'New Portfolio Project'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                  Project Title *
                </label>
                <input
                  required
                  className={inputClass}
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                  Event Category *
                </label>
                <input
                  required
                  list="project-categories-list"
                  className={inputClass}
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                />
                <datalist id="project-categories-list">
                  {EVENT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} />
                  ))}
                </datalist>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                  Location / Venue *
                </label>
                <input
                  required
                  className={inputClass}
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                  Event Date / Season
                </label>
                <input
                  className={inputClass}
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                Masonry Card Proportion
              </label>
              <select
                className={inputClass}
                value={form.layoutSize}
                onChange={(e) => setForm({ ...form, layoutSize: e.target.value })}
              >
                <option value="landscape">Landscape</option>
                <option value="portrait">Portrait</option>
                <option value="wide">Wide Feature</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                Description *
              </label>
              <textarea
                rows={4}
                required
                className={inputClass}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <MediaUploadField
              label="Cover Photograph"
              folder="projects"
              value={form.coverImageUrl}
              onChange={(m) =>
                setForm({ ...form, coverImageUrl: m.url, coverImagePublicId: m.publicId })
              }
            />

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                Project Gallery Photographs
              </label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => e.target.files?.length && handleUploadPhotos(e.target.files)}
                className="text-xs"
              />
              {form.images?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {form.images.map((img, i) => (
                    <div key={i} className="relative w-20 h-16 border border-[#E8D7B5]">
                      <img
                        src={resolveMediaUrl(img.url, 160)}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            images: form.images.filter((_, idx) => idx !== i),
                          })
                        }
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#4A1026] text-white rounded-full text-xs"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-6 pt-2">
              <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                />
                <span>Published</span>
              </label>
              <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                />
                <span>Feature on Homepage</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#E8D7B5]">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-5 py-2.5 text-xs uppercase tracking-wider border border-[#E8D7B5]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 text-xs uppercase tracking-wider bg-[#4A1026] text-[#E8D7B5] font-semibold"
              >
                {saving ? 'Saving...' : 'Save Project'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project"
        message={`Delete "${deleteTarget?.title}" and its portfolio entry?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
