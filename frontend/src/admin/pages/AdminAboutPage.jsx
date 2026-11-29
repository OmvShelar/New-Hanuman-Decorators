import { useEffect, useState } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import { adminApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import MediaUploadField from '../components/MediaUploadField';

export default function AdminAboutPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi
      .getAbout()
      .then((res) => setForm(res.about))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await adminApi.updateAbout(form);
      setForm(res.about);
      showToast('About Us page updated successfully!');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) return <div className="h-64 bg-[#E8D7B5]/40 animate-pulse" />;

  const inputClass =
    'w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A1026]';
  const labelClass = 'block text-[11px] uppercase tracking-[0.16em] font-semibold text-[#4A1026] mb-1';

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8D7B5] pb-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
            CMS Editor
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">About Us Manager</h1>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[#4A1026] text-[#E8D7B5] px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35]"
        >
          <Save className="w-4 h-4 text-[#C5A15B]" />
          <span>{saving ? 'Saving...' : 'Save About Page'}</span>
        </button>
      </div>

      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <h2 className="font-display text-2xl text-[#4A1026]">Hero &amp; Story</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Hero Title</label>
            <input
              className={inputClass}
              value={form.heroTitle || ''}
              onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Story Heading</label>
            <input
              className={inputClass}
              value={form.storyHeading || ''}
              onChange={(e) => setForm({ ...form, storyHeading: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>Hero Subtitle</label>
          <textarea
            rows={2}
            className={inputClass}
            value={form.heroSubtitle || ''}
            onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
          />
        </div>
        <div>
          <label className={labelClass}>Brand Story Content</label>
          <textarea
            rows={5}
            className={inputClass}
            value={form.storyContent || ''}
            onChange={(e) => setForm({ ...form, storyContent: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <MediaUploadField
            label="About Banner Background Image"
            folder="about"
            value={form.heroImageUrl}
            onChange={(m) => setForm({ ...form, heroImageUrl: m.url, heroImagePublicId: m.publicId })}
          />
          <MediaUploadField
            label="Brand Story Feature Photo"
            folder="about"
            value={form.storyImageUrl}
            onChange={(m) => setForm({ ...form, storyImageUrl: m.url, storyImagePublicId: m.publicId })}
          />
        </div>
      </section>

      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <h2 className="font-display text-2xl text-[#4A1026]">Mission &amp; Vision</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Mission Text</label>
            <textarea
              rows={3}
              className={inputClass}
              value={form.missionText || ''}
              onChange={(e) => setForm({ ...form, missionText: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Vision Text</label>
            <textarea
              rows={3}
              className={inputClass}
              value={form.visionText || ''}
              onChange={(e) => setForm({ ...form, visionText: e.target.value })}
            />
          </div>
        </div>
      </section>

      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#4A1026]">Team Showcase</h2>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                teamMembers: [
                  ...(form.teamMembers || []),
                  { name: 'Team Member', role: 'Role', bio: '', imageUrl: '' },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs bg-[#4A1026] text-[#E8D7B5] px-3 py-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Member</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(form.teamMembers || []).map((member, idx) => (
            <div key={idx} className="bg-[#F8F5EF] border border-[#E8D7B5] p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-xs font-semibold text-[#4A1026]">Member #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      teamMembers: form.teamMembers.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-[#681C35]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <MediaUploadField
                folder="team"
                value={member.imageUrl}
                onChange={(m) => {
                  const next = [...form.teamMembers];
                  next[idx] = { ...next[idx], imageUrl: m.url, imagePublicId: m.publicId };
                  setForm({ ...form, teamMembers: next });
                }}
              />
              <input
                className={inputClass}
                placeholder="Name"
                value={member.name}
                onChange={(e) => {
                  const next = [...form.teamMembers];
                  next[idx] = { ...next[idx], name: e.target.value };
                  setForm({ ...form, teamMembers: next });
                }}
              />
              <input
                className={inputClass}
                placeholder="Role"
                value={member.role}
                onChange={(e) => {
                  const next = [...form.teamMembers];
                  next[idx] = { ...next[idx], role: e.target.value };
                  setForm({ ...form, teamMembers: next });
                }}
              />
              <textarea
                rows={2}
                className={inputClass}
                placeholder="Short Bio"
                value={member.bio}
                onChange={(e) => {
                  const next = [...form.teamMembers];
                  next[idx] = { ...next[idx], bio: e.target.value };
                  setForm({ ...form, teamMembers: next });
                }}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
