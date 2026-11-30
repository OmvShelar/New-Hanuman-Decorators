import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { publicApi } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import { buildWhatsAppUrl } from '../../utils/media';

const schema = z.object({
  customerName: z.string().trim().min(2, 'Please enter your full name'),
  mobileNumber: z.string().trim().min(8, 'Please enter a valid mobile number'),
  email: z.string().trim().email('Please enter a valid email address'),
  eventType: z.string().trim().min(2, 'Please choose an event type'),
  eventDate: z.string().trim().min(2, 'Please select your event date'),
  eventLocation: z.string().trim().min(2, 'Please enter the venue or city'),
  budget: z.string().trim().optional(),
  requirements: z
    .string()
    .trim()
    .min(10, 'Please describe your decoration vision (at least 10 characters)'),
});

const EVENT_TYPES = [
  'Wedding Decoration',
  'Traditional Mandap Decoration',
  'Reception Stage Decoration',
  'Haldi & Mehendi Decoration',
  'Engagement Decoration',
  'Birthday / Milestone Party',
  'Corporate Event / Gala',
  'Ganpati & Festival Decoration',
  'Custom Theme Decoration',
];

export default function EnquiryForm({
  sourcePage = 'website',
  defaultEventType = '',
  glass = false,
}) {
  const { settings } = useSite();
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      eventType: defaultEventType,
    },
  });

  const onSubmit = async (values) => {
    setServerError('');
    try {
      await publicApi.submitEnquiry({ ...values, sourcePage });
      setSubmitted(true);
      reset();
      showToast('Your consultation request has been received!');
    } catch (err) {
      setServerError(err.message || 'Unable to submit enquiry. Please try again.');
      showToast(err.message || 'Submission failed', 'error');
    }
  };

  if (submitted) {
    return (
      <div
        className={`${
          glass ? 'glass-ivory rounded-2xl' : 'bg-[#FDFBF7] border border-[#C5A15B]'
        } p-8 sm:p-10 text-center space-y-4`}
      >
        <CheckCircle2 className="w-12 h-12 text-[#4A1026] mx-auto" />
        <h3 className="font-display text-3xl text-[#4A1026]">Consultation Request Received</h3>
        <p className="text-sm text-[#171514]/80 max-w-md mx-auto leading-relaxed">
          Thank you for reaching out to {settings?.businessName || 'New Hanuman Decorators'}. Our
          design studio will review your celebration details and contact you shortly.
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-6 py-2.5 text-xs uppercase tracking-[0.18em] border border-[#4A1026] text-[#4A1026] hover:bg-[#4A1026] hover:text-[#F8F5EF] transition-colors"
          >
            Submit Another Enquiry
          </button>
          <a
            href={buildWhatsAppUrl(settings?.whatsappNumber)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 text-xs uppercase tracking-[0.18em] bg-[#4A1026] text-[#E8D7B5] hover:bg-[#681C35] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  const inputClass = glass
    ? 'w-full bg-white/55 backdrop-blur-md border border-[#C5A15B]/45 rounded-xl px-4 py-3 text-sm text-[#171514] placeholder:text-[#171514]/45 focus:outline-none focus:border-[#4A1026] focus:bg-white/80 transition-all'
    : 'w-full bg-[#F8F5EF] border border-[#E8D7B5] px-4 py-3 text-sm text-[#171514] placeholder:text-[#171514]/45 focus:outline-none focus:border-[#4A1026] transition-colors';
  const labelClass = 'block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#4A1026] mb-1.5';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`${
        glass ? 'glass-ivory rounded-2xl' : 'bg-[#FDFBF7] border border-[#E8D7B5] shadow-editorial'
      } p-6 sm:p-10 space-y-5`}
      noValidate
    >
      {serverError && (
        <div className="p-3.5 bg-[#4A1026]/10 border border-[#4A1026] text-xs text-[#4A1026]">
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Customer Name *</label>
          <input
            type="text"
            placeholder="Your full name"
            className={inputClass}
            {...register('customerName')}
          />
          {errors.customerName && (
            <p className="text-xs text-[#681C35] mt-1">{errors.customerName.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Mobile Number *</label>
          <input
            type="tel"
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
            {...register('mobileNumber')}
          />
          {errors.mobileNumber && (
            <p className="text-xs text-[#681C35] mt-1">{errors.mobileNumber.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Email Address *</label>
          <input
            type="email"
            placeholder="you@example.com"
            className={inputClass}
            {...register('email')}
          />
          {errors.email && <p className="text-xs text-[#681C35] mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className={labelClass}>Event Type *</label>
          <select className={inputClass} {...register('eventType')}>
            <option value="">Select celebration type</option>
            {EVENT_TYPES.map((ev) => (
              <option key={ev} value={ev}>
                {ev}
              </option>
            ))}
          </select>
          {errors.eventType && (
            <p className="text-xs text-[#681C35] mt-1">{errors.eventType.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Event Date *</label>
          <input type="date" className={inputClass} {...register('eventDate')} />
          {errors.eventDate && (
            <p className="text-xs text-[#681C35] mt-1">{errors.eventDate.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Event Location / Venue *</label>
          <input
            type="text"
            placeholder="Venue name or city"
            className={inputClass}
            {...register('eventLocation')}
          />
          {errors.eventLocation && (
            <p className="text-xs text-[#681C35] mt-1">{errors.eventLocation.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className={labelClass}>Approximate Budget (Optional)</label>
        <input
          type="text"
          placeholder="e.g., ₹2,50,000 – ₹5,00,000"
          className={inputClass}
          {...register('budget')}
        />
      </div>

      <div>
        <label className={labelClass}>Description / Requirements *</label>
        <textarea
          rows={4}
          placeholder="Share guest count, ceremony functions (Haldi, Mandap, Reception), preferred colour palette or theme inspirations..."
          className={inputClass}
          {...register('requirements')}
        />
        {errors.requirements && (
          <p className="text-xs text-[#681C35] mt-1">{errors.requirements.message}</p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 bg-[#4A1026] text-[#F8F5EF] px-8 py-4 text-xs uppercase tracking-[0.22em] font-semibold border border-[#4A1026] hover:bg-[#681C35] hover:border-[#C5A15B] transition-all duration-300 disabled:opacity-60"
        >
          <Send className="w-4 h-4 text-[#C5A15B]" />
          <span>{isSubmitting ? 'Submitting Request...' : 'Request a Consultation'}</span>
        </button>

        <a
          href={buildWhatsAppUrl(settings?.whatsappNumber)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-4 text-xs uppercase tracking-[0.18em] font-semibold border border-[#C5A15B] text-[#4A1026] hover:bg-[#E8D7B5]/40 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#4A1026]" />
          <span>WhatsApp Consultation</span>
        </a>
      </div>
    </form>
  );
}
