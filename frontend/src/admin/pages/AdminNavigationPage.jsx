import { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, X } from 'lucide-react';
import { adminApi } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';

const EMPTY = { label: '', path: '', isExternal: false, isCta: false, isVisible: true };

export default function AdminNavigationPage() {
  const { showToast } = useToast();
  const { refreshBootstrap } = useSite();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = () => {
    setLoading(true);
    adminApi
      .listNavigation()
      .then((res) => setItems(res.items || []))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (editing) {
      await adminApi.updateNavigation(editing._id, form);
      showToast('Navigation link updated.');
    } else {
      await adminApi.createNavigation({ ...form, displayOrder: items.length });
      showToast('Navigation link added.');
    }
    setModalOpen(false);
    load();
    refreshBootstrap();
  };

  const handleReorder = async (idx, dir) => {
    const next = [...items];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setItems(next);
    await adminApi.reorderNavigation(next.map((n) => n._id));
    showToast('Navigation order saved.');
    refreshBootstrap();
  };

  const toggleVisibility = async (item) => {
    await adminApi.updateNavigation(item._id, { isVisible: !item.isVisible });
    load();
    refreshBootstrap();
  };

  const inputClass =
    'w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A1026]';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
            Menu Structure
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">Navigation Manager</h1>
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
          <span>Add Menu Link</span>
        </button>
      </div>

      {loading ? (
        <div className="h-48 bg-[#E8D7B5]/40 animate-pulse" />
      ) : (
        <div className="space-y-2.5">
          {items.map((item, idx) => (
            <div
              key={item._id}
              className="bg-[#FDFBF7] border border-[#E8D7B5] px-5 py-3.5 flex items-center justify-between gap-4"
            >
              <div>
                <p className="font-medium text-sm text-[#4A1026]">
                  {item.label}{' '}
                  {item.isCta && (
                    <span className="ml-2 px-2 py-0.5 text-[10px] uppercase bg-[#C5A15B]/30 text-[#4A1026]">
                      CTA Button
                    </span>
                  )}
                </p>
                <p className="text-xs text-[#171514]/65">{item.path}</p>
              </div>
              <div className="flex items-center gap-1.5">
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
                  disabled={idx === items.length - 1}
                  className="p-1.5 border border-[#E8D7B5] disabled:opacity-30"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleVisibility(item)}
                  className="p-1.5 border border-[#E8D7B5] text-[#4A1026]"
                  title="Toggle visibility"
                >
                  {item.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(item);
                    setForm(item);
                    setModalOpen(true);
                  }}
                  className="p-1.5 border border-[#C5A15B] text-[#4A1026]"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await adminApi.deleteNavigation(item._id);
                    showToast('Menu item removed.');
                    load();
                    refreshBootstrap();
                  }}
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
            className="bg-[#FDFBF7] border border-[#C5A15B] max-w-md w-full p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b border-[#E8D7B5] pb-2">
              <h2 className="font-display text-2xl text-[#4A1026]">
                {editing ? 'Edit Link' : 'Add Navigation Link'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Label (e.g. Services)"
              className={inputClass}
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
            />
            <input
              required
              placeholder="Path or URL (e.g. /services)"
              className={inputClass}
              value={form.path}
              onChange={(e) => setForm({ ...form, path: e.target.value })}
            />
            <div className="flex flex-wrap gap-4 text-sm">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isVisible}
                  onChange={(e) => setForm({ ...form, isVisible: e.target.checked })}
                />
                <span>Visible</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isCta}
                  onChange={(e) => setForm({ ...form, isCta: e.target.checked })}
                />
                <span>Highlight as CTA Button</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isExternal}
                  onChange={(e) => setForm({ ...form, isExternal: e.target.checked })}
                />
                <span>External URL</span>
              </label>
            </div>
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
                Save Link
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
