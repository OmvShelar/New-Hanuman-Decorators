import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { publicApi } from '../services/api';
import SEOHead from '../components/common/SEOHead';
import PageBanner from '../components/common/PageBanner';
import SmartImage from '../components/common/SmartImage';
import SectionHeader from '../components/home/SectionHeader';
import { RevealBlock, RevealImage, ParallaxFrame } from '../components/animations/ScrollPrimitives';

export default function AboutPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    publicApi
      .getAbout()
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  const about = data?.about || {};
  const whyChoose = data?.whyChoose || {};

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center pt-24">
        <div className="w-10 h-10 border-2 border-[#C5A15B] border-t-[#4A1026] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <SEOHead pageKey="about" canonicalPath="/about" />
      <PageBanner
        eyebrow={about.heroEyebrow || 'OUR HERITAGE & VISION'}
        title={about.heroTitle || 'Architecture of Joyful Celebrations'}
        subtitle={about.heroSubtitle}
        imageUrl={about.heroImageUrl || '/uploads/real/real-palace-jali-ivory-stage.jpg'}
      />

      {/* Brand Story */}
      <section className="py-20 lg:py-28 bg-[#F8F5EF]">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <div className="hidden sm:block absolute -bottom-5 -right-5 left-8 top-8 rounded-2xl border border-[#C5A15B]/60 pointer-events-none" />
            <RevealImage className="relative aspect-[4/3] rounded-2xl shadow-editorial">
              <ParallaxFrame className="w-full h-[112%] -mt-[6%]" offset={20}>
                <SmartImage
                  src={about.storyImageUrl || '/uploads/real/real-night-chandelier-corridor.jpg'}
                  alt={about.storyHeading || 'New Hanuman Decorators Story'}
                  width={1000}
                  className="w-full h-full"
                />
              </ParallaxFrame>
            </RevealImage>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              eyebrow="BRAND STORY"
              title={about.storyHeading || 'Crafted with Devotion & Design Discipline'}
            />
            <div className="space-y-4 text-sm sm:text-base text-[#171514]/80 leading-relaxed whitespace-pre-line">
              {about.storyContent}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-[#F3EBDD]/70 border-y border-[#E8D7B5]">
        <div className="editorial-container grid grid-cols-1 md:grid-cols-2 gap-8">
          <RevealBlock className="bg-[#FDFBF7] border border-[#C5A15B]/60 p-8 sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#A98748] font-semibold">
              01 • PURPOSE
            </p>
            <h2 className="font-display text-3xl text-[#4A1026] mt-2">
              {about.missionHeading || 'Our Mission'}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#171514]/80 leading-relaxed">
              {about.missionText}
            </p>
          </RevealBlock>

          <RevealBlock delay={0.1} className="bg-[#4A1026] text-[#F8F5EF] border border-[#C5A15B] p-8 sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A15B] font-semibold">
              02 • ASPIRATION
            </p>
            <h2 className="font-display text-3xl text-[#E8D7B5] mt-2">
              {about.visionHeading || 'Our Vision'}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#E8D7B5]/85 leading-relaxed">
              {about.visionText}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Expertise */}
      {about.expertiseItems?.length > 0 && (
        <section className="py-20 lg:py-24 bg-[#F8F5EF]">
          <div className="editorial-container">
            <SectionHeader
              eyebrow="DISCIPLINE"
              title={about.expertiseHeading || 'Core Pillars of Expertise'}
              centered
            />
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-7">
              {about.expertiseItems.map((item, idx) => (
                <RevealBlock
                  key={item._id || idx}
                  delay={idx * 0.06}
                  className="luxury-card p-8 flex gap-5"
                >
                  <span className="font-display text-3xl text-[#C5A15B] font-semibold">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-[#4A1026]">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#171514]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Team Showcase */}
      {about.teamMembers?.length > 0 && (
        <section className="py-20 lg:py-24 bg-[#FDFBF7] border-t border-[#E8D7B5]">
          <div className="editorial-container">
            <SectionHeader
              eyebrow="THE ATELIER TEAM"
              title={about.teamHeading || 'Studio Leadership & Artisans'}
              subtitle={about.teamSubtitle}
              centered
            />
            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
              {about.teamMembers.map((member, idx) => (
                <RevealBlock key={member._id || idx} delay={idx * 0.08} className="luxury-card overflow-hidden">
                  <div className="aspect-[16/11] overflow-hidden">
                    <SmartImage
                      src={member.imageUrl}
                      alt={member.name}
                      width={700}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-7">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#A98748] font-semibold">
                      {member.role}
                    </p>
                    <h3 className="font-display text-2xl text-[#4A1026] mt-1">{member.name}</h3>
                    {member.bio && (
                      <p className="mt-3 text-sm text-[#171514]/75 leading-relaxed">{member.bio}</p>
                    )}
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      {whyChoose.whyChooseItems?.length > 0 && (
        <section className="py-20 bg-[#F3EBDD]/60 border-t border-[#E8D7B5]">
          <div className="editorial-container">
            <SectionHeader
              eyebrow={whyChoose.whyChooseEyebrow || 'WHY CHOOSE US'}
              title={whyChoose.whyChooseHeading || 'Why Families & Hosts Trust Us'}
              centered
            />
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyChoose.whyChooseItems.map((item, idx) => {
                const IconComp = LucideIcons[item.icon] || Sparkles;
                return (
                  <div key={item._id || idx} className="bg-[#FDFBF7] border border-[#E8D7B5] p-6">
                    <IconComp className="w-5 h-5 text-[#C5A15B] mb-3" />
                    <h3 className="font-display text-xl text-[#4A1026]">{item.title}</h3>
                    <p className="mt-2 text-xs text-[#171514]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 bg-[#4A1026] text-[#F8F5EF] px-8 py-4 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#681C35] transition-colors"
              >
                <span>Plan Your Celebration With Us</span>
                <ArrowRight className="w-4 h-4 text-[#C5A15B]" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
