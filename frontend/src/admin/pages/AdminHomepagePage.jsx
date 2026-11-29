import { useEffect, useState } from 'react';
import { Save, Plus, Trash2, ArrowUp, ArrowDown, Eye, EyeOff } from 'lucide-react';
import { adminApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import MediaUploadField from '../components/MediaUploadField';

export default function AdminHomepagePage() {
  const { showToast } = useToast();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi
      .getHomepage()
      .then((res) => setForm(res.content))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await adminApi.updateHomepage(form);
      setForm(res.content);
      showToast('Homepage CMS updated successfully!');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) {
    return <div className="h-64 bg-[#E8D7B5]/40 animate-pulse" />;
  }

  const inputClass =
    'w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A1026]';
  const labelClass = 'block text-[11px] uppercase tracking-[0.16em] font-semibold text-[#4A1026] mb-1';

  const moveItem = (arr, index, dir) => {
    const next = [...arr];
    const target = index + dir;
    if (target < 0 || target >= next.length) return next;
    [next[index], next[target]] = [next[target], next[index]];
    return next.map((item, i) => ({ ...item, order: i }));
  };

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4 sticky top-0 z-20 bg-[#F8F5EF]/95 backdrop-blur py-3 border-b border-[#E8D7B5]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
            CMS Editor
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">Homepage Manager</h1>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[#4A1026] text-[#E8D7B5] px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35] disabled:opacity-60"
        >
          <Save className="w-4 h-4 text-[#C5A15B]" />
          <span>{saving ? 'Saving Changes...' : 'Save Homepage'}</span>
        </button>
      </div>

      {/* Section Visibility & Ordering */}
      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <h2 className="font-display text-2xl text-[#4A1026]">Section Visibility &amp; Order</h2>
        <div className="space-y-2">
          {[...(form.sections || [])]
            .sort((a, b) => a.order - b.order)
            .map((sec, idx, arr) => (
              <div
                key={sec.key}
                className="flex items-center justify-between bg-[#F8F5EF] border border-[#E8D7B5] px-4 py-2.5"
              >
                <span className="text-sm font-medium text-[#4A1026]">{sec.label}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const updated = moveItem(arr, idx, -1);
                      setForm({ ...form, sections: updated });
                    }}
                    disabled={idx === 0}
                    className="p-1.5 border border-[#E8D7B5] disabled:opacity-30"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = moveItem(arr, idx, 1);
                      setForm({ ...form, sections: updated });
                    }}
                    disabled={idx === arr.length - 1}
                    className="p-1.5 border border-[#E8D7B5] disabled:opacity-30"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = arr.map((s) =>
                        s.key === sec.key ? { ...s, visible: !s.visible } : s
                      );
                      setForm({ ...form, sections: updated });
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs border ${
                      sec.visible !== false
                        ? 'bg-[#4A1026] text-[#E8D7B5] border-[#4A1026]'
                        : 'bg-white text-[#681C35] border-[#E8D7B5]'
                    }`}
                  >
                    {sec.visible !== false ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Visible</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hidden</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-5">
        <h2 className="font-display text-2xl text-[#4A1026]">Hero Banner &amp; Slides</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Hero Eyebrow</label>
            <input
              className={inputClass}
              value={form.heroEyebrow || ''}
              onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Hero Headline</label>
            <input
              className={inputClass}
              value={form.heroHeadline || ''}
              onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Hero Subheadline</label>
          <textarea
            rows={2}
            className={inputClass}
            value={form.heroSubheadline || ''}
            onChange={(e) => setForm({ ...form, heroSubheadline: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className={labelClass}>Primary CTA Text</label>
            <input
              className={inputClass}
              value={form.heroPrimaryCtaText || ''}
              onChange={(e) => setForm({ ...form, heroPrimaryCtaText: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Primary CTA Link</label>
            <input
              className={inputClass}
              value={form.heroPrimaryCtaLink || ''}
              onChange={(e) => setForm({ ...form, heroPrimaryCtaLink: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Secondary CTA Text</label>
            <input
              className={inputClass}
              value={form.heroSecondaryCtaText || ''}
              onChange={(e) => setForm({ ...form, heroSecondaryCtaText: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Secondary CTA Link</label>
            <input
              className={inputClass}
              value={form.heroSecondaryCtaLink || ''}
              onChange={(e) => setForm({ ...form, heroSecondaryCtaLink: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-4 pt-3 border-t border-[#E8D7B5]">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#4A1026]">
              Hero Images &amp; Videos
            </p>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  heroSlides: [
                    ...(form.heroSlides || []),
                    { url: '', publicId: '', mediaType: 'image', caption: '', order: (form.heroSlides || []).length },
                  ],
                })
              }
              className="inline-flex items-center gap-1 text-xs bg-[#4A1026] text-[#E8D7B5] px-3 py-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Slide</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(form.heroSlides || []).map((slide, idx) => (
              <div key={idx} className="bg-[#F8F5EF] border border-[#E8D7B5] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#4A1026]">Slide #{idx + 1}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setForm({ ...form, heroSlides: moveItem(form.heroSlides, idx, -1) })
                      }
                      disabled={idx === 0}
                      className="p-1 border border-[#E8D7B5] disabled:opacity-30"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setForm({ ...form, heroSlides: moveItem(form.heroSlides, idx, 1) })
                      }
                      disabled={idx === form.heroSlides.length - 1}
                      className="p-1 border border-[#E8D7B5] disabled:opacity-30"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          heroSlides: form.heroSlides.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-1 text-[#681C35]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <MediaUploadField
                  accept="image/*,video/*"
                  folder="hero"
                  value={slide.url}
                  mediaType={slide.mediaType}
                  onChange={(media) => {
                    const next = [...form.heroSlides];
                    next[idx] = {
                      ...next[idx],
                      url: media.url,
                      publicId: media.publicId,
                      mediaType: media.mediaType,
                    };
                    setForm({ ...form, heroSlides: next });
                  }}
                />
                <input
                  className={inputClass}
                  placeholder="Slide caption / alt description"
                  value={slide.caption || ''}
                  onChange={(e) => {
                    const next = [...form.heroSlides];
                    next[idx] = { ...next[idx], caption: e.target.value };
                    setForm({ ...form, heroSlides: next });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Introduction */}
      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <h2 className="font-display text-2xl text-[#4A1026]">Brand Introduction</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Eyebrow</label>
            <input
              className={inputClass}
              value={form.introEyebrow || ''}
              onChange={(e) => setForm({ ...form, introEyebrow: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Heading</label>
            <input
              className={inputClass}
              value={form.introHeading || ''}
              onChange={(e) => setForm({ ...form, introHeading: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>Paragraph 1</label>
          <textarea
            rows={3}
            className={inputClass}
            value={form.introParagraph1 || ''}
            onChange={(e) => setForm({ ...form, introParagraph1: e.target.value })}
          />
        </div>
        <div>
          <label className={labelClass}>Paragraph 2</label>
          <textarea
            rows={3}
            className={inputClass}
            value={form.introParagraph2 || ''}
            onChange={(e) => setForm({ ...form, introParagraph2: e.target.value })}
          />
        </div>
        <MediaUploadField
          label="Introduction Feature Photograph"
          folder="homepage"
          value={form.introImageUrl}
          onChange={(media) =>
            setForm({
              ...form,
              introImageUrl: media.url,
              introImagePublicId: media.publicId,
            })
          }
        />
      </section>

      {/* Statistics */}
      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl text-[#4A1026]">Numbers &amp; Achievements</h2>
            <p className="text-xs text-[#171514]/65">
              Set verified numbers and uncheck Placeholder when ready to display counters publicly.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                stats: [
                  ...(form.stats || []),
                  { label: 'New Metric', value: 0, suffix: '+', isPlaceholder: true },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs bg-[#4A1026] text-[#E8D7B5] px-3 py-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Stat</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(form.stats || []).map((st, idx) => (
            <div key={idx} className="bg-[#F8F5EF] border border-[#E8D7B5] p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-[#4A1026]">Metric #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    setForm({ ...form, stats: form.stats.filter((_, i) => i !== idx) })
                  }
                  className="text-[#681C35]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <input
                className={inputClass}
                placeholder="Label"
                value={st.label}
                onChange={(e) => {
                  const next = [...form.stats];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setForm({ ...form, stats: next });
                }}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  className={inputClass}
                  placeholder="Value"
                  value={st.value}
                  onChange={(e) => {
                    const val = Number(e.target.value || 0);
                    const next = [...form.stats];
                    next[idx] = { ...next[idx], value: val, isPlaceholder: val <= 0 };
                    setForm({ ...form, stats: next });
                  }}
                />
                <input
                  className={inputClass}
                  placeholder="Suffix (+, %)"
                  value={st.suffix}
                  onChange={(e) => {
                    const next = [...form.stats];
                    next[idx] = { ...next[idx], suffix: e.target.value };
                    setForm({ ...form, stats: next });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us & Process Steps */}
      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#4A1026]">Why Choose Us Pillars</h2>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                whyChooseItems: [
                  ...(form.whyChooseItems || []),
                  { title: 'New Pillar', description: '', icon: 'Sparkles' },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs bg-[#4A1026] text-[#E8D7B5] px-3 py-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Pillar</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(form.whyChooseItems || []).map((item, idx) => (
            <div key={idx} className="bg-[#F8F5EF] border border-[#E8D7B5] p-4 space-y-2.5">
              <div className="flex justify-between">
                <input
                  className={`${inputClass} mr-2`}
                  placeholder="Title"
                  value={item.title}
                  onChange={(e) => {
                    const next = [...form.whyChooseItems];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setForm({ ...form, whyChooseItems: next });
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      whyChooseItems: form.whyChooseItems.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-[#681C35] px-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={2}
                className={inputClass}
                placeholder="Description"
                value={item.description}
                onChange={(e) => {
                  const next = [...form.whyChooseItems];
                  next[idx] = { ...next[idx], description: e.target.value };
                  setForm({ ...form, whyChooseItems: next });
                }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#4A1026]">Signature Process Steps</h2>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                processSteps: [
                  ...(form.processSteps || []),
                  {
                    stepNumber: `0${(form.processSteps || []).length + 1}`,
                    title: 'New Step',
                    description: '',
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs bg-[#4A1026] text-[#E8D7B5] px-3 py-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Step</span>
          </button>
        </div>
        <div className="space-y-3">
          {(form.processSteps || []).map((step, idx) => (
            <div key={idx} className="bg-[#F8F5EF] border border-[#E8D7B5] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
              <input
                className={`${inputClass} md:col-span-2`}
                value={step.stepNumber}
                onChange={(e) => {
                  const next = [...form.processSteps];
                  next[idx] = { ...next[idx], stepNumber: e.target.value };
                  setForm({ ...form, processSteps: next });
                }}
              />
              <input
                className={`${inputClass} md:col-span-4`}
                value={step.title}
                onChange={(e) => {
                  const next = [...form.processSteps];
                  next[idx] = { ...next[idx], title: e.target.value };
                  setForm({ ...form, processSteps: next });
                }}
              />
              <input
                className={`${inputClass} md:col-span-5`}
                value={step.description}
                onChange={(e) => {
                  const next = [...form.processSteps];
                  next[idx] = { ...next[idx], description: e.target.value };
                  setForm({ ...form, processSteps: next });
                }}
              />
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    processSteps: form.processSteps.filter((_, i) => i !== idx),
                  })
                }
                className="text-[#681C35] p-2 justify-self-end"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Showcase */}
      <section className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#4A1026]">Instagram Showcase Gallery</h2>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                instagramImages: [
                  ...(form.instagramImages || []),
                  { url: '', publicId: '', caption: '', link: '' },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs bg-[#4A1026] text-[#E8D7B5] px-3 py-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Tile</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Instagram Heading</label>
            <input
              className={inputClass}
              value={form.instagramHeading || ''}
              onChange={(e) => setForm({ ...form, instagramHeading: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Instagram Handle</label>
            <input
              className={inputClass}
              value={form.instagramHandle || ''}
              onChange={(e) => setForm({ ...form, instagramHandle: e.target.value })}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(form.instagramImages || []).map((img, idx) => (
            <div key={idx} className="bg-[#F8F5EF] border border-[#E8D7B5] p-3 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-[#4A1026]">Tile #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      instagramImages: form.instagramImages.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-[#681C35]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <MediaUploadField
                folder="instagram"
                value={img.url}
                onChange={(media) => {
                  const next = [...form.instagramImages];
                  next[idx] = { ...next[idx], url: media.url, publicId: media.publicId };
                  setForm({ ...form, instagramImages: next });
                }}
              />
              <input
                className={inputClass}
                placeholder="Caption"
                value={img.caption || ''}
                onChange={(e) => {
                  const next = [...form.instagramImages];
                  next[idx] = { ...next[idx], caption: e.target.value };
                  setForm({ ...form, instagramImages: next });
                }}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
