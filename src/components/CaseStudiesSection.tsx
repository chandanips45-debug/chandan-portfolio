import React from 'react';
import { ArrowUpRight, PlayCircle, Plus } from 'lucide-react';
import type { PortfolioItem } from '../types/portfolio';
import { extractYouTubeId } from '../utils/youtube';

interface CaseStudiesSectionProps {
  caseStudies: PortfolioItem[];
  onSelectCaseStudy: (item: PortfolioItem) => void;
  onAddCaseStudy: () => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  caseStudies,
  onSelectCaseStudy,
  onAddCaseStudy,
}) => {
  return (
    <section id="case-studies" className="border-b border-[#E4E4DE] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#76756D]">Business analysis practice</p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl text-balance">
              Case studies solved
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5B55] sm:text-base">
              Structured breakdowns moving from ambiguous business problem to root-cause diagnostics, executive recommendations, and measured outcomes.
            </p>
          </div>

          <button
            type="button"
            onClick={onAddCaseStudy}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 self-start rounded-lg border border-[#D4D3CC] bg-[#F7F7F5] px-4 py-2 text-sm font-medium text-[#141413] transition-colors duration-150 hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Case Study
          </button>
        </div>

        {caseStudies.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E4E4DE] bg-[#F7F7F5] px-6 py-12 text-center">
            <p className="font-editorial text-xl font-medium text-[#141413]">
              No case studies added yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5B55]">
              Document business problems you solved, methodology used, key findings, and before-and-after impact metrics.
            </p>
            <button
              type="button"
              onClick={onAddCaseStudy}
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Case Study
            </button>
          </div>
        ) : (
          <div className="mt-12 divide-y divide-[#E4E4DE] border-y border-[#E4E4DE]">
            {caseStudies.map((cs, index) => {
              const num = String(index + 1).padStart(2, '0');
              const hasVideo = Boolean(extractYouTubeId(cs.youtubeUrl));

              return (
                <div
                  key={cs.id}
                  onClick={() => onSelectCaseStudy(cs)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectCaseStudy(cs);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="group grid cursor-pointer gap-6 py-8 transition-colors duration-150 hover:bg-[#F7F7F5]/70 sm:px-3 lg:grid-cols-12 lg:items-start lg:gap-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-inset rounded-lg"
                >
                  <div className="flex items-baseline gap-4 lg:col-span-5">
                    <span className="font-mono text-sm text-[#76756D] tabular-nums shrink-0">
                      {num}.
                    </span>
                    <div>
                      <h3 className="font-editorial text-xl font-medium leading-snug text-[#141413] transition-colors group-hover:text-[#1D4ED8] sm:text-2xl">
                        {cs.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#76756D]">
                        <span>{cs.industry}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span>{cs.duration}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{cs.year}</span>
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-sm leading-relaxed text-[#5C5B55]">
                      {cs.problemStatement || cs.summary}
                    </p>
                    <p className="mt-3 text-xs text-[#76756D]">
                      {cs.tools.slice(0, 5).join(' · ')}
                    </p>
                    {hasVideo && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8]">
                        <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Includes YouTube walkthrough
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:flex-col lg:items-end lg:text-right">
                    <div>
                      <p className="font-mono text-xl font-medium text-[#141413] tabular-nums">
                        {cs.headlineMetric}
                      </p>
                      <p className="text-xs text-[#76756D]">{cs.headlineMetricLabel}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#141413] transition-colors group-hover:text-[#1D4ED8] whitespace-nowrap">
                      Open study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
