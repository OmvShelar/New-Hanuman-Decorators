import { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, ArrowUp, ArrowDown, X } from 'lucide-react';
import { adminApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';

const EMPTY = { question: '', answer: '', category: 'General', isPublished: true };

export default function AdminFAQsPage() {
  const { showToast } = useToast();
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = () => {
    setLoading(true);
    adminApi
      .listFAQs()
      .then((res) => setFaqs(res.faqs || []))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (editing) {
      await adminApi.updateFAQ(editing._id, form);
      showToast('FAQ updated.');
    } else {
      await adminApi.createFAQ({ ...form, displayOrder: faqs.length });
      showToast('FAQ added.');
    }
    setModalOpen(false);
    load();
  };

  const handleReorder = async (idx, dir) => {
    const next = [...faqs];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setFaqs(next);
    await adminApi.reorderFAQs(next.map((f) => f._id));
    showToast('FAQ order updated.');
  };

  const handleDelete = async () => {
    await adminApi.deleteFAQ(deleteTarget._id);
    showToast('FAQ deleted.');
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
            Knowledge Base
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">FAQ Manager</h1>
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
          <span>Add FAQ</span>
        </button>
      </div>

      {loading ? (
        <div className="h-48 bg-[#E8D7B5]/40 animate-pulse" />
      ) : (
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={faq._id}
              className="bg-[#FDFBF7] border border-[#E8D7B5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-[#A98748]">
                  {faq.category} • {faq.isPublished ? 'Published' : 'Hidden'}
                </span>
                <h3 className="font-display text-xl text-[#4A1026]">{faq.question}</h3>
                <p className="text-xs text-[#171514]/75 line-clamp-2">{faq.answer}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleReorder(idx, -1)}
                  disabled={idx === 0}
                  className="p-1.5 border border-[#E8D7B5] disabled:opacity-30"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleReorder(idx, 1)}
                  disabled={idx === faqs.length - 1}
                  className="p-1.5 border border-[#E8D7B5] disabled:opacity-30"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(faq);
                    setForm(faq);
                    setModalOpen(true);
                  }}
                  className="p-1.5 border border-[#C5A15B] text-[#4A1026]"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(faq)}
                  className="p-1.5 border border-[#E8D7B5] text-[#681C35]"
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
            className="bg-[#FDFBF7] border border-[#C5A15B] max-w-lg w-full p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b border-[#E8D7B5] pb-2">
              <h2 className="font-display text-2xl text-[#4A1026]">
                {editing ? 'Edit FAQ' : 'Add FAQ'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Question *"
              className={inputClass}
              value={form.question}
              onChange={(e) => setForm({ ...form, question: e.target.value })}
            />
            <input
              placeholder="Category"
              className={inputClass}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
            <textarea
              required
              rows={4}
              placeholder="Answer *"
              className={inputClass}
              value={form.answer}
              onChange={(e) => setForm({ ...form, answer: e.target.value })}
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              />
              <span>Published</span>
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
                Save FAQ
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete FAQ"
        message={`Delete question "${deleteTarget?.question}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
