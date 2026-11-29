import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { adminApi } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import MediaUploadField from '../components/MediaUploadField';

export default function AdminSettingsPage() {
  const { showToast } = useToast();
  const { refreshBootstrap } = useSite();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi
      .getSettings()
      .then((res) => setForm(res.settings))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await adminApi.updateSettings(form);
      setForm(res.settings);
      refreshBootstrap();
      showToast('Website settings updated across public site!');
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
    <form onSubmit={handleSave} className="space-y-8 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8D7B5] pb-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
            Global Configuration
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">Website Settings</h1>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[#4A1026] text-[#E8D7B5] px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold"
        >
          <Save className="w-4 h-4 text-[#C5A15B]" />
          <span>{saving ? 'Saving...' : 'Save Settings'}</span>
        </button>
      </div>

      {/* Brand Identity */}
      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <h2 className="font-display text-2xl text-[#4A1026]">Brand Identity &amp; Logos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Business Name</label>
            <input
              className={inputClass}
              value={form.businessName || ''}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Marathi Name</label>
            <input
              className={inputClass}
              value={form.marathiName || ''}
              onChange={(e) => setForm({ ...form, marathiName: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Tagline</label>
            <input
              className={inputClass}
              value={form.tagline || ''}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>Footer Short Description</label>
          <textarea
            rows={2}
            className={inputClass}
            value={form.shortDescription || ''}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <MediaUploadField
            label="Custom Dark Logo (for Ivory Header)"
            folder="brand"
            value={form.logoDarkUrl}
            onChange={(m) => setForm({ ...form, logoDarkUrl: m.url, logoDarkPublicId: m.publicId })}
          />
          <MediaUploadField
            label="Custom Light Logo (for Burgundy Footer)"
            folder="brand"
            value={form.logoLightUrl}
            onChange={(m) => setForm({ ...form, logoLightUrl: m.url, logoLightPublicId: m.publicId })}
          />
          <MediaUploadField
            label="Browser Favicon"
            folder="brand"
            value={form.faviconUrl}
            onChange={(m) => setForm({ ...form, faviconUrl: m.url, faviconPublicId: m.publicId })}
          />
        </div>
      </section>

      {/* Contact & Social */}
      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <h2 className="font-display text-2xl text-[#4A1026]">Contact, Maps &amp; Social Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Primary Phone</label>
            <input
              className={inputClass}
              value={form.phone || ''}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>WhatsApp Number (digits with country code)</label>
            <input
              className={inputClass}
              value={form.whatsappNumber || ''}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Studio Email</label>
            <input
              className={inputClass}
              value={form.email || ''}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Business Hours</label>
            <input
              className={inputClass}
              value={form.businessHours || ''}
              onChange={(e) => setForm({ ...form, businessHours: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>City / Region</label>
            <input
              className={inputClass}
              value={form.city || ''}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Studio Address</label>
            <input
              className={inputClass}
              value={form.address || ''}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Google Maps Link</label>
            <input
              className={inputClass}
              value={form.googleMapsLink || ''}
              onChange={(e) => setForm({ ...form, googleMapsLink: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Google Maps Embed URL (optional iframe src)</label>
            <input
              className={inputClass}
              value={form.googleMapsEmbedUrl || ''}
              onChange={(e) => setForm({ ...form, googleMapsEmbedUrl: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Instagram URL</label>
            <input
              className={inputClass}
              value={form.instagramUrl || ''}
              onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Facebook URL</label>
            <input
              className={inputClass}
              value={form.facebookUrl || ''}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>Copyright Text</label>
          <input
            className={inputClass}
            value={form.copyrightText || ''}
            onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
          />
        </div>
      </section>

      {/* Legal Pages */}
      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <h2 className="font-display text-2xl text-[#4A1026]">Privacy Policy &amp; Terms Content</h2>
        <div>
          <label className={labelClass}>Privacy Policy</label>
          <textarea
            rows={5}
            className={inputClass}
            value={form.privacyPolicyContent || ''}
            onChange={(e) => setForm({ ...form, privacyPolicyContent: e.target.value })}
          />
        </div>
        <div>
          <label className={labelClass}>Terms &amp; Conditions</label>
          <textarea
            rows={5}
            className={inputClass}
            value={form.termsContent || ''}
            onChange={(e) => setForm({ ...form, termsContent: e.target.value })}
          />
        </div>
      </section>
    </form>
  );
}
