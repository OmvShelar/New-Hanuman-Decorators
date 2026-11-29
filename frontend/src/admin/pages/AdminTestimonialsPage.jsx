import { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, Star, X } from 'lucide-react';
import { adminApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import MediaUploadField from '../components/MediaUploadField';
import ConfirmDialog from '../components/ConfirmDialog';

const EMPTY = {
  customerName: '',
  eventType: '',
  eventDate: '',
  rating: 5,
  review: '',
  customerPhotoUrl: '',
  customerPhotoPublicId: '',
  isPublished: true,
};

export default function AdminTestimonialsPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = () => {
    setLoading(true);
    adminApi
      .listTestimonials()
      .then((res) => setItems(res.testimonials || []))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (editing) {
      await adminApi.updateTestimonial(editing._id, form);
      showToast('Testimonial updated.');
    } else {
      await adminApi.createTestimonial(form);
      showToast('Testimonial added.');
    }
    setModalOpen(false);
    load();
  };

  const handleDelete = async () => {
    await adminApi.deleteTestimonial(deleteTarget._id);
    showToast('Testimonial deleted.');
    setDeleteTarget(null);
    load();
  };

  const inputClass =
    'w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A1026]';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
            Client Stories
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">Testimonials Manager</h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm(EMPTY);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 bg-[#4A1026] text-[#E8D7B5] px-5 py-3 text-xs uppercase tracking-wider font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Verified Review</span>
        </button>
      </div>

      {loading ? (
        <div className="h-48 bg-[#E8D7B5]/40 animate-pulse" />
      ) : items.length === 0 ? (
        <div className="bg-[#FDFBF7] border border-dashed border-[#C5A15B] p-10 text-center space-y-2">
          <p className="font-display text-2xl text-[#4A1026]">No Testimonials Added Yet</p>
          <p className="text-sm text-[#171514]/70">
            Add real reviews from happy wedding families and corporate clients to showcase on your
            homepage.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item) => (
            <div key={item._id} className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex gap-1 mb-1">
                    {Array.from({ length: item.rating || 5 }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#C5A15B] text-[#C5A15B]" />
                    ))}
                  </div>
                  <h3 className="font-display text-2xl text-[#4A1026]">{item.customerName}</h3>
                  <p className="text-xs text-[#A98748] uppercase tracking-wider">
                    {item.eventType} {item.eventDate ? `• ${item.eventDate}` : ''}
                  </p>
                </div>
                <span
                  className={`px-2 py-0.5 text-[11px] ${
                    item.isPublished ? 'bg-emerald-100 text-emerald-900' : 'bg-stone-200'
                  }`}
                >
                  {item.isPublished ? 'Published' : 'Hidden'}
                </span>
              </div>
              <p className="text-sm text-[#171514]/80 italic">“{item.review}”</p>
              <div className="flex justify-end gap-2 pt-2 border-t border-[#E8D7B5]">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(item);
                    setForm(item);
                    setModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1 text-xs border border-[#C5A15B] text-[#4A1026]"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="inline-flex items-center gap-1 px-3 py-1 text-xs border border-[#E8D7B5] text-[#681C35]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-[#FDFBF7] border border-[#C5A15B] max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center border-b border-[#E8D7B5] pb-2">
              <h2 className="font-display text-2xl text-[#4A1026]">
                {editing ? 'Edit Testimonial' : 'Add Testimonial'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Customer Name *"
              className={inputClass}
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Event Type (e.g. Wedding) *"
                className={inputClass}
                value={form.eventType}
                onChange={(e) => setForm({ ...form, eventType: e.target.value })}
              />
              <input
                placeholder="Event Date"
                className={inputClass}
                value={form.eventDate}
                onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                Rating (1–5)
              </label>
              <select
                className={inputClass}
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} Stars
                  </option>
                ))}
              </select>
            </div>
            <textarea
              required
              rows={4}
              placeholder="Client review text *"
              className={inputClass}
              value={form.review}
              onChange={(e) => setForm({ ...form, review: e.target.value })}
            />
            <MediaUploadField
              label="Customer Photo (Optional)"
              folder="testimonials"
              value={form.customerPhotoUrl}
              onChange={(m) =>
                setForm({
                  ...form,
                  customerPhotoUrl: m.url,
                  customerPhotoPublicId: m.publicId,
                })
              }
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              />
              <span>Publish on Website</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 text-xs border border-[#E8D7B5]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs bg-[#4A1026] text-[#E8D7B5] font-semibold"
              >
                Save Review
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Testimonial"
        message={`Delete review from "${deleteTarget?.customerName}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
