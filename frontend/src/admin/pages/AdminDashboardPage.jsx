import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Inbox,
  BellRing,
  FolderKanban,
  Sparkles,
  Images,
  MessageSquareQuote,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { adminApi } from '../../services/api';
import { resolveMediaUrl } from '../../utils/media';

const STATUS_BADGE = {
  New: 'bg-[#4A1026] text-[#E8D7B5]',
  Contacted: 'bg-[#C5A15B]/25 text-[#4A1026]',
  'Follow-up': 'bg-[#E8D7B5] text-[#681C35]',
  Converted: 'bg-emerald-100 text-emerald-900',
  Closed: 'bg-stone-200 text-stone-700',
};

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .getDashboard()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-64 bg-[#E8D7B5]/50 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 bg-[#E8D7B5]/40 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const counts = data?.counts || {};
  const trends = data?.monthlyTrends || [];
  const maxTrend = Math.max(...trends.map((t) => t.count), 1);

  const cards = [
    { label: 'Total Enquiries', value: counts.totalEnquiries ?? 0, icon: Inbox, to: '/admin/enquiries' },
    { label: 'New Enquiries', value: counts.newEnquiries ?? 0, icon: BellRing, to: '/admin/enquiries' },
    { label: 'Total Projects', value: counts.totalProjects ?? 0, icon: FolderKanban, to: '/admin/projects' },
    { label: 'Total Services', value: counts.totalServices ?? 0, icon: Sparkles, to: '/admin/services' },
    { label: 'Gallery Images', value: counts.totalGalleryImages ?? 0, icon: Images, to: '/admin/gallery' },
    {
      label: 'Published Testimonials',
      value: counts.publishedTestimonials ?? 0,
      icon: MessageSquareQuote,
      to: '/admin/testimonials',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#A98748] font-semibold">
            Studio Overview
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-[#4A1026]">
            Owner CMS Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/admin/projects"
            className="inline-flex items-center gap-1.5 bg-[#4A1026] text-[#E8D7B5] px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold hover:bg-[#681C35] transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </Link>
          <Link
            to="/admin/gallery"
            className="glass-pill-light inline-flex items-center gap-1.5 text-[#4A1026] px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold hover:bg-[#F3EBDD] transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Gallery</span>
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className="glass-ivory rounded-2xl p-6 transition-all flex items-center justify-between hover:-translate-y-0.5"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#681C35] font-medium">
                  {card.label}
                </p>
                <p className="font-display text-4xl text-[#4A1026] mt-1">{card.value}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#F3EBDD] border border-[#C5A15B]/50 flex items-center justify-center text-[#4A1026]">
                <Icon className="w-5 h-5 text-[#A98748]" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Enquiry Trend & Status Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-ivory rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-2xl text-[#4A1026]">Enquiry Trends (6 Months)</h2>
              <p className="text-xs text-[#171514]/65">
                {data?.storageMode === 'local-studio'
                  ? 'Persisted locally in browser Studio CMS'
                  : 'Live enquiries recorded in database'}
              </p>
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#A98748]">
              Mode:{' '}
              {data?.storageMode === 'cloudinary'
                ? 'Cloudinary'
                : data?.storageMode === 'local-studio'
                ? 'Frontend Studio'
                : 'Local Dev'}
            </span>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 pt-4 border-b border-[#E8D7B5]">
            {trends.map((item) => {
              const heightPct = item.count === 0 ? 4 : Math.max(12, Math.round((item.count / maxTrend) * 100));
              return (
                <div key={item.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-xs font-semibold text-[#4A1026]">{item.count}</span>
                  <div
                    className={`w-full max-w-[44px] transition-all ${
                      item.count > 0 ? 'bg-[#4A1026]' : 'bg-[#E8D7B5]/60'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between gap-3 pt-2">
            {trends.map((item) => (
              <span key={item.label} className="flex-1 text-center text-[11px] text-[#681C35]">
                {item.label}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#FDFBF7] border border-[#E8D7B5] p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-2xl text-[#4A1026]">Enquiry Pipeline</h2>
            <p className="text-xs text-[#171514]/65 mb-5">Status breakdown across all leads</p>
            {data?.statusBreakdown?.length ? (
              <div className="space-y-3">
                {data.statusBreakdown.map((s) => (
                  <div key={s.status} className="flex items-center justify-between text-sm">
                    <span className={`px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE[s.status] || ''}`}>
                      {s.status}
                    </span>
                    <span className="font-semibold text-[#4A1026]">{s.count}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#171514]/60 py-8 text-center border border-dashed border-[#E8D7B5]">
                No enquiries submitted yet. Leads from your website will appear here automatically.
              </p>
            )}
          </div>

          <Link
            to="/admin/enquiries"
            className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#4A1026] hover:text-[#A98748]"
          >
            <span>Manage All Enquiries</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Recent Enquiries & Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#FDFBF7] border border-[#E8D7B5] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl text-[#4A1026]">Recent Enquiries</h2>
            <Link to="/admin/enquiries" className="text-xs text-[#681C35] underline">
              View All
            </Link>
          </div>

          {data?.recentEnquiries?.length ? (
            <div className="divide-y divide-[#E8D7B5]">
              {data.recentEnquiries.map((enq) => (
                <div key={enq._id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#4A1026] truncate">
                      {enq.customerName}
                    </p>
                    <p className="text-xs text-[#171514]/70 truncate">
                      {enq.eventType} • {enq.eventDate}
                    </p>
                  </div>
                  <span className={`px-2.5 py-0.5 text-[11px] shrink-0 ${STATUS_BADGE[enq.status] || ''}`}>
                    {enq.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#171514]/60 py-6 text-center">No recent enquiries.</p>
          )}
        </div>

        <div className="bg-[#FDFBF7] border border-[#E8D7B5] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl text-[#4A1026]">Recent Projects</h2>
            <Link to="/admin/projects" className="text-xs text-[#681C35] underline">
              Manage
            </Link>
          </div>
          <div className="space-y-3">
            {(data?.recentProjects || []).map((proj) => (
              <div key={proj._id} className="flex items-center gap-3">
                <img
                  src={resolveMediaUrl(proj.coverImageUrl, 200)}
                  alt={proj.title}
                  className="w-16 h-12 object-cover border border-[#E8D7B5] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#4A1026] truncate">{proj.title}</p>
                  <p className="text-xs text-[#171514]/65 truncate">
                    {proj.category} • {proj.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
