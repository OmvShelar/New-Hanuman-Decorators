import { useEffect, useState } from 'react';
import {
  Search,
  Download,
  Phone,
  MessageCircle,
  Trash2,
  Eye,
  X,
} from 'lucide-react';
import { adminApi, api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { buildWhatsAppUrl } from '../../utils/media';
import ConfirmDialog from '../components/ConfirmDialog';

const STATUSES = ['New', 'Contacted', 'Follow-up', 'Converted', 'Closed'];

const STATUS_STYLE = {
  New: 'bg-[#4A1026] text-[#E8D7B5]',
  Contacted: 'bg-[#C5A15B]/30 text-[#4A1026]',
  'Follow-up': 'bg-[#E8D7B5] text-[#681C35]',
  Converted: 'bg-emerald-100 text-emerald-900',
  Closed: 'bg-stone-200 text-stone-700',
};

export default function AdminEnquiriesPage() {
  const { showToast } = useToast();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [eventTypeFilter, setEventTypeFilter] = useState('All');
  const [activeEnquiry, setActiveEnquiry] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = () => {
    setLoading(true);
    adminApi
      .listEnquiries({
        status: statusFilter !== 'All' ? statusFilter : undefined,
        eventType: eventTypeFilter !== 'All' ? eventTypeFilter : undefined,
        search: search || undefined,
      })
      .then((res) => setEnquiries(res.enquiries || []))
      .finally(() => setLoading(false));
  };

  useEffect(load, [statusFilter, eventTypeFilter]);

  const handleStatusChange = async (id, status) => {
    const res = await adminApi.updateEnquiry(id, { status });
    setEnquiries((prev) => prev.map((e) => (e._id === id ? res.enquiry : e)));
    if (activeEnquiry?._id === id) setActiveEnquiry(res.enquiry);
    showToast(`Enquiry marked as ${status}.`);
  };

  const handleSaveNotes = async () => {
    const res = await adminApi.updateEnquiry(activeEnquiry._id, {
      status: activeEnquiry.status,
      internalNotes: activeEnquiry.internalNotes,
    });
    setEnquiries((prev) => prev.map((e) => (e._id === activeEnquiry._id ? res.enquiry : e)));
    showToast('Enquiry notes saved.');
    setActiveEnquiry(null);
  };

  const handleDelete = async () => {
    await adminApi.deleteEnquiry(deleteTarget._id);
    showToast('Enquiry deleted.');
    setDeleteTarget(null);
    load();
  };

  const eventTypes = Array.from(new Set(enquiries.map((e) => e.eventType).filter(Boolean)));

  const handleExportCsv = async () => {
    try {
      const params = {
        ...(statusFilter !== 'All' ? { status: statusFilter } : {}),
        ...(eventTypeFilter !== 'All' ? { eventType: eventTypeFilter } : {}),
        ...(search ? { search } : {}),
      };
      const csvData = await adminApi.exportEnquiriesCsv(params);
      const blobUrl = URL.createObjectURL(
        csvData instanceof Blob ? csvData : new Blob([csvData], { type: 'text/csv;charset=utf-8;' })
      );
      const link = document.createElement('a');
      link.href = blobUrl;
      link.setAttribute('download', 'nhd-enquiries.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      showToast(err.message || 'Failed to export CSV', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
            Lead Management
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">Enquiry Manager</h1>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 bg-[#4A1026] text-[#E8D7B5] px-5 py-3 text-xs uppercase tracking-wider font-semibold hover:bg-[#681C35]"
        >
          <Download className="w-4 h-4 text-[#C5A15B]" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-[#FDFBF7] border border-[#E8D7B5] p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#A98748] absolute left-3 top-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            placeholder="Search client name, phone, email or venue..."
            className="w-full bg-[#F8F5EF] border border-[#E8D7B5] pl-9 pr-4 py-2 text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#F8F5EF] border border-[#E8D7B5] px-3 py-2 text-xs"
          >
            <option value="All">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            value={eventTypeFilter}
            onChange={(e) => setEventTypeFilter(e.target.value)}
            className="bg-[#F8F5EF] border border-[#E8D7B5] px-3 py-2 text-xs"
          >
            <option value="All">All Event Types</option>
            {eventTypes.map((ev) => (
              <option key={ev} value={ev}>
                {ev}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={load}
            className="px-4 py-2 text-xs bg-[#4A1026] text-[#E8D7B5]"
          >
            Search
          </button>
        </div>
      </div>

      {loading ? (
        <div className="h-64 bg-[#E8D7B5]/40 animate-pulse" />
      ) : enquiries.length === 0 ? (
        <div className="bg-[#FDFBF7] border border-[#E8D7B5] p-12 text-center">
          <p className="font-display text-2xl text-[#4A1026]">No Enquiries Found</p>
          <p className="text-sm text-[#171514]/65 mt-1">
            Consultation requests submitted on the public website will appear here.
          </p>
        </div>
      ) : (
        <div className="bg-[#FDFBF7] border border-[#E8D7B5] overflow-x-auto rounded-xl">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E8D7B5] bg-[#F3EBDD]/70 text-[11px] uppercase tracking-[0.16em] text-[#4A1026]">
                <th className="p-4">Client</th>
                <th className="p-4">Event Details</th>
                <th className="p-4">Budget</th>
                <th className="p-4">Status</th>
                <th className="p-4">Quick Reach</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D7B5]">
              {enquiries.map((enq) => (
                <tr key={enq._id} className="hover:bg-[#F8F5EF]/60">
                  <td className="p-4">
                    <p className="font-semibold text-sm text-[#4A1026]">{enq.customerName}</p>
                    <p className="text-xs text-[#171514]/70">{enq.mobileNumber}</p>
                    <p className="text-xs text-[#171514]/60">{enq.email}</p>
                  </td>
                  <td className="p-4 text-xs space-y-0.5">
                    <p className="font-semibold text-[#681C35]">{enq.eventType}</p>
                    <p>Date: {enq.eventDate}</p>
                    <p className="text-[#171514]/70">{enq.eventLocation}</p>
                  </td>
                  <td className="p-4 text-xs text-[#171514]/80">{enq.budget || '—'}</td>
                  <td className="p-4">
                    <select
                      value={enq.status}
                      onChange={(e) => handleStatusChange(enq._id, e.target.value)}
                      className={`px-2.5 py-1 text-xs font-medium border border-[#C5A15B]/40 ${
                        STATUS_STYLE[enq.status] || ''
                      }`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s} className="bg-white text-[#171514]">
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${enq.mobileNumber.replace(/\s+/g, '')}`}
                        title="Call client"
                        className="p-2 border border-[#E8D7B5] text-[#4A1026] hover:bg-[#F3EBDD]"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          enq.mobileNumber,
                          `Hello ${enq.customerName}, thank you for contacting New Hanuman Decorators regarding your ${enq.eventType} on ${enq.eventDate}.`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        title="WhatsApp client"
                        className="p-2 border border-[#C5A15B] text-[#4A1026] hover:bg-[#E8D7B5]/40"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </td>
                  <td className="p-4 text-right space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => setActiveEnquiry({ ...enq })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#C5A15B] text-[#4A1026]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(enq)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-[#E8D7B5] text-[#681C35]"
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

      {/* Detail & Notes Modal */}
      {activeEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] border border-[#C5A15B] max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-[#E8D7B5] pb-3">
              <div>
                <h2 className="font-display text-2xl text-[#4A1026]">
                  {activeEnquiry.customerName}
                </h2>
                <p className="text-xs text-[#A98748]">
                  Submitted {new Date(activeEnquiry.createdAt).toLocaleString()}
                </p>
              </div>
              <button type="button" onClick={() => setActiveEnquiry(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm bg-[#F8F5EF] p-4 border border-[#E8D7B5]">
              <p><strong>Mobile:</strong> {activeEnquiry.mobileNumber}</p>
              <p><strong>Email:</strong> {activeEnquiry.email}</p>
              <p><strong>Event:</strong> {activeEnquiry.eventType}</p>
              <p><strong>Date:</strong> {activeEnquiry.eventDate}</p>
              <p><strong>Location:</strong> {activeEnquiry.eventLocation}</p>
              <p><strong>Budget:</strong> {activeEnquiry.budget || 'Not specified'}</p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                Client Requirements
              </p>
              <p className="text-sm bg-[#F8F5EF] p-4 border border-[#E8D7B5] whitespace-pre-line">
                {activeEnquiry.requirements}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                  Pipeline Status
                </label>
                <select
                  value={activeEnquiry.status}
                  onChange={(e) => setActiveEnquiry({ ...activeEnquiry, status: e.target.value })}
                  className="w-full bg-[#F8F5EF] border border-[#E8D7B5] px-3 py-2 text-sm"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
                Internal Studio Notes
              </label>
              <textarea
                rows={3}
                value={activeEnquiry.internalNotes || ''}
                onChange={(e) =>
                  setActiveEnquiry({ ...activeEnquiry, internalNotes: e.target.value })
                }
                placeholder="Add follow-up notes, quotation sent, site visit date..."
                className="w-full bg-[#F8F5EF] border border-[#E8D7B5] p-3 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveEnquiry(null)}
                className="px-4 py-2 text-xs border border-[#E8D7B5]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleSaveNotes}
                className="px-5 py-2 text-xs bg-[#4A1026] text-[#E8D7B5] font-semibold"
              >
                Save Update
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Enquiry"
        message={`Remove enquiry from "${deleteTarget?.customerName}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
