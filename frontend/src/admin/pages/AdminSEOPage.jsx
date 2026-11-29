import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { adminApi } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import MediaUploadField from '../components/MediaUploadField';

export default function AdminSEOPage() {
  const { showToast } = useToast();
  const { refreshBootstrap } = useSite();
  const [seoList, setSeoList] = useState([]);
  const [activeKey, setActiveKey] = useState('home');
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi.listSEO().then((res) => {
      const list = res.seoList || [];
      setSeoList(list);
      const home = list.find((s) => s.pageKey === 'home') || list[0];
      if (home) {
        setActiveKey(home.pageKey);
        setForm(home);
      }
    });
  }, []);

  const handleSelect = (key) => {
    setActiveKey(key);
    const found = seoList.find((s) => s.pageKey === key);
    setForm(found || { pageKey: key, pageLabel: key, metaTitle: '', metaDescription: '' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await adminApi.upsertSEO(activeKey, form);
      setSeoList((prev) => prev.map((s) => (s.pageKey === activeKey ? res.seo : s)));
      refreshBootstrap();
      showToast(`SEO updated for ${form.pageLabel || activeKey}.`);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A1026]';
  const labelClass = 'block text-[11px] uppercase tracking-[0.16em] font-semibold text-[#4A1026] mb-1';

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
          Search &amp; Social Metadata
        </p>
        <h1 className="font-display text-3xl text-[#4A1026]">SEO Manager</h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {seoList.map((s) => (
          <button
            key={s.pageKey}
            type="button"
            onClick={() => handleSelect(s.pageKey)}
            className={`px-4 py-2 text-xs uppercase tracking-wider border ${
              activeKey === s.pageKey
                ? 'bg-[#4A1026] text-[#E8D7B5] border-[#4A1026]'
                : 'bg-[#FDFBF7] text-[#4A1026] border-[#E8D7B5]'
            }`}
          >
            {s.pageLabel || s.pageKey}
          </button>
        ))}
      </div>

      {form && (
        <form onSubmit={handleSave} className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Meta Title *</label>
              <input
                required
                className={inputClass}
                value={form.metaTitle || ''}
                onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>Open Graph Title</label>
              <input
                className={inputClass}
                value={form.ogTitle || ''}
                onChange={(e) => setForm({ ...form, ogTitle: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Meta Description</label>
            <textarea
              rows={3}
              className={inputClass}
              value={form.metaDescription || ''}
              onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Meta Keywords</label>
              <input
                className={inputClass}
                value={form.metaKeywords || ''}
                onChange={(e) => setForm({ ...form, metaKeywords: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>Canonical URL Override</label>
              <input
                className={inputClass}
                value={form.canonicalUrl || ''}
                onChange={(e) => setForm({ ...form, canonicalUrl: e.target.value })}
              />
            </div>
          </div>
          <MediaUploadField
            label="Open Graph Sharing Image"
            folder="seo"
            value={form.ogImage}
            onChange={(m) => setForm({ ...form, ogImage: m.url })}
          />
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-[#4A1026] text-[#E8D7B5] px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold"
          >
            <Save className="w-4 h-4 text-[#C5A15B]" />
            <span>{saving ? 'Saving...' : 'Save SEO Settings'}</span>
          </button>
        </form>
      )}
    </div>
  );
}
