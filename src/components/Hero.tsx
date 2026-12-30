import React from 'react';
import { ArrowDownRight, PlaySquare } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';
import { HERO_IMAGE } from '../data/seedData';

interface HeroProps {
  profile: ProfileData;
  caseStudyCount: number;
  videoCount: number;
  totalProjects: number;
  onAddYouTube: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  caseStudyCount,
  videoCount,
  totalProjects,
  onAddYouTube,
}) => {
  const stats = [
    {
      value: String(caseStudyCount).padStart(2, '0'),
      label: 'Case studies solved',
      note: 'End-to-end BA engagements',
    },
    {
      value: String(videoCount).padStart(2, '0'),
      label: 'YouTube walkthroughs',
      note: 'Linked project demos',
    },
    {
      value: profile.customStatValue || '$4.8M',
      label: profile.customStatLabel || 'Documented annual impact',
      note: 'Verified across portfolio',
    },
    {
      value: String(totalProjects).padStart(2, '0'),
      label: 'Published works',
      note: 'SQL, BI & strategy specs',
    },
  ];

  return (
    <section id="top" className="border-b border-[#E4E4DE]">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-12 lg:px-8 lg:pt-16 lg:pb-16">
        {/* Split-screen hero with matched column heights */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between py-2 lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#5C5B55]">
                <span>{profile.role}</span>
                <span className="mx-2 text-[#B8B7AE]" aria-hidden="true">
                  ·
                </span>
                <span>{profile.location}</span>
              </p>

              <h1 className="mt-5 max-w-2xl font-editorial text-[clamp(2.4rem,4.4vw,4rem)] font-medium leading-[1.07] tracking-[-0.02em] text-[#141413] text-balance">
                {profile.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5C5B55] sm:text-[17px]">
                {profile.subheadline}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onAddYouTube}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <PlaySquare className="h-4 w-4" aria-hidden="true" />
                Add YouTube Project
              </button>

              <a
                href="#case-studies"
                className="inline-flex min-h-11 items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-[#141413] underline decoration-[#C8C7BF] underline-offset-4 transition-colors duration-150 hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
              >
                Explore case studies
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-[#E4E4DE] bg-[#EAEAE4]">
              <img
                src={HERO_IMAGE}
                alt="Business analyst desk with financial strategy documents and analytical workstation"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-end justify-between text-white">
                <span className="text-xs font-medium tracking-wide text-white/95">
                  Analytics · Case Studies · Strategy
                </span>
                <span className="font-mono text-xs text-white/85 tabular-nums">
                  Portfolio Edition
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column KPI strip below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#E4E4DE] pt-8 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="font-mono text-2xl font-medium tracking-tight text-[#141413] tabular-nums sm:text-3xl">
                {stat.value}
              </p>
              <p className="text-sm font-medium text-[#141413]">{stat.label}</p>
              <p className="text-xs text-[#76756D]">{stat.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle editorial marquee divider */}
      <div className="overflow-hidden border-t border-[#E4E4DE] bg-white py-3">
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-[0.08em] text-[#76756D]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap" aria-hidden={dup === 1}>
              <span>Business Analysis</span>
              <span aria-hidden="true">·</span>
              <span>SQL &amp; Cohort Modeling</span>
              <span aria-hidden="true">·</span>
              <span>Executive BI Dashboards</span>
              <span aria-hidden="true">·</span>
              <span>YouTube Video Walkthroughs</span>
              <span aria-hidden="true">·</span>
              <span>Solved Case Studies</span>
              <span aria-hidden="true">·</span>
              <span>Requirements &amp; Process Design</span>
              <span aria-hidden="true">·</span>
              <span>Margin &amp; Revenue Strategy</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
