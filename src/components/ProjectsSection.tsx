import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Plus, Search, X } from 'lucide-react';
import type { PortfolioItem, ProjectCategory } from '../types/portfolio';
import { extractYouTubeId } from '../utils/youtube';
import { MediaThumb } from './MediaThumb';

interface ProjectsSectionProps {
  items: PortfolioItem[];
  onSelectItem: (item: PortfolioItem) => void;
  onAddProject: (defaultKind?: 'project' | 'case-study') => void;
}

const FILTER_TABS: ProjectCategory[] = [
  'All',
  'YouTube Projects',
  'Case Studies',
  'BI & Dashboards',
  'SQL & Analytics',
  'Strategy',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  items,
  onSelectItem,
  onAddProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const hasVideo = Boolean(extractYouTubeId(item.youtubeUrl));
      const matchesFilter =
        activeFilter === 'All'
          ? true
          : activeFilter === 'YouTube Projects'
            ? hasVideo
            : activeFilter === 'Case Studies'
              ? item.kind === 'case-study'
              : item.category === activeFilter;

      if (!matchesFilter) return false;
      if (!q) return true;

      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q) ||
        item.tools.some((tool) => tool.toLowerCase().includes(q))
      );
    });
  }, [items, activeFilter, query]);

  return (
    <section id="work" className="border-b border-[#E4E4DE] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#76756D]">Selected portfolio</p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl text-balance">
              Projects &amp; video walkthroughs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5B55] sm:text-base">
              Paste any YouTube link to embed live walkthroughs alongside dashboards, SQL models, and business analysis deliverables.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onAddProject('project')}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 self-start rounded-lg border border-[#D4D3CC] bg-white px-4 py-2 text-sm font-medium text-[#141413] transition-colors duration-150 hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add YouTube Link
          </button>
        </div>

        {/* Interactive Filter Tabs + Search */}
        <div className="mt-10 flex flex-col gap-4 border-b border-[#E4E4DE] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EFEFEB] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    active
                      ? 'bg-white text-[#141413] shadow-sm'
                      : 'text-[#5C5B55] hover:text-[#141413]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#76756D]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, tool, or industry"
              aria-label="Search projects"
              className="h-10 w-full rounded-lg border border-[#E4E4DE] bg-white pr-9 pl-9 text-sm text-[#141413] placeholder:text-[#8E8D85] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-[#76756D] hover:text-[#141413] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Bento Showcase Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#E4E4DE] bg-white px-6 py-16 text-center">
            <h3 className="font-editorial text-xl font-medium text-[#141413]">
              {activeFilter === 'YouTube Projects'
                ? 'No YouTube video projects yet'
                : 'No matching projects found'}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5B55]">
              {activeFilter === 'YouTube Projects'
                ? 'Add your first project using a YouTube video link to display its thumbnail and interactive player right inside your portfolio.'
                : 'Try adjusting your filter or search terms, or add a new project directly.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {activeFilter !== 'All' || query ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('All');
                    setQuery('');
                  }}
                  className="rounded-lg border border-[#D4D3CC] bg-white px-4 py-2 text-sm font-medium text-[#141413] hover:bg-[#F7F7F5] cursor-pointer"
                >
                  Show all projects
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => onAddProject('project')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add YouTube Project
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const hasVideo = Boolean(extractYouTubeId(item.youtubeUrl));
              const isHeroTile =
                idx === 0 && filteredItems.length >= 3 && activeFilter === 'All' && !query;

              return (
                <article
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectItem(item);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E4E4DE] bg-white transition-all duration-200 hover:border-[#C5C4BC] hover:shadow-[0_10px_30px_-12px_rgba(20,20,19,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
                    isHeroTile ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div className={isHeroTile ? 'lg:col-span-7' : ''}>
                    <MediaThumb
                      title={item.title}
                      youtubeUrl={item.youtubeUrl}
                      coverImage={item.coverImage}
                      className={isHeroTile ? 'aspect-[16/10] h-full w-full' : 'aspect-[16/10] w-full'}
                      priority={idx === 0}
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 ${
                      isHeroTile ? 'lg:col-span-5 lg:p-7' : ''
                    }`}
                  >
                    <div>
                      {/* Clean unboxed inline metadata — zero pills */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#76756D]">
                        <span>{item.industry}</span>
                        <span aria-hidden="true">·</span>
                        <span>{hasVideo ? 'Video Walkthrough' : item.kind === 'case-study' ? 'Case Study' : 'Project'}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.year}</span>
                      </div>

                      <h3
                        className={`mt-3 font-editorial font-medium leading-snug tracking-tight text-[#141413] transition-colors group-hover:text-[#1D4ED8] ${
                          isHeroTile ? 'text-2xl' : 'text-xl'
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#5C5B55] line-clamp-3">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#EFEFEB] pt-4">
                      <div>
                        <p className="font-mono text-lg font-medium text-[#141413] tabular-nums">
                          {item.headlineMetric}
                        </p>
                        <p className="text-xs text-[#76756D]">{item.headlineMetricLabel}</p>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#141413] transition-colors group-hover:text-[#1D4ED8] whitespace-nowrap shrink-0">
                        {hasVideo ? 'Watch' : 'Read brief'}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
