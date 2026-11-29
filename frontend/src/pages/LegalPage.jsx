import { useSite } from '../context/SiteContext';
import SEOHead from '../components/common/SEOHead';
import PageBanner from '../components/common/PageBanner';

export default function LegalPage({ type = 'privacy' }) {
  const { settings } = useSite();
  const isPrivacy = type === 'privacy';

  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const content = isPrivacy ? settings?.privacyPolicyContent : settings?.termsContent;

  return (
    <>
      <SEOHead
        pageKey={isPrivacy ? 'privacy' : 'terms'}
        canonicalPath={isPrivacy ? '/privacy-policy' : '/terms'}
      />
      <PageBanner eyebrow="LEGAL INFORMATION" title={title} />

      <section className="py-16 lg:py-24 bg-[#F8F5EF]">
        <div className="editorial-container max-w-3xl bg-[#FDFBF7] border border-[#E8D7B5] p-8 sm:p-12">
          <div className="prose prose-sm sm:prose-base max-w-none text-[#171514]/85 leading-relaxed whitespace-pre-line">
            {content || 'Content can be updated directly from Website Settings in the Admin CMS.'}
          </div>
        </div>
      </section>
    </>
  );
}
