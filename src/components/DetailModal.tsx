import React, { useEffect, useState } from 'react';
import { ExternalLink, Pencil, Trash2, X } from 'lucide-react';
import type { PortfolioItem } from '../types/portfolio';
import {
  extractYouTubeId,
  getYouTubeEmbedUrl,
  getYouTubeWatchUrl,
  isSafeHttpUrl,
} from '../utils/youtube';
import { MediaThumb } from './MediaThumb';

interface DetailModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onEdit: (item: PortfolioItem) => void;
  onDelete: (id: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  item,
  onClose,
  onEdit,
  onDelete,
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const videoId = extractYouTubeId(item.youtubeUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#141413]/70 p-4 backdrop-blur-sm sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-[#E4E4DE] bg-white shadow-2xl">
        {/* Top Action Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E4E4DE] bg-white/95 px-6 py-4 backdrop-blur">
          <div className="flex min-w-0 items-center gap-2 text-xs text-[#76756D]">
            <span className="truncate">{item.industry}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">
              {item.kind === 'case-study' ? 'Case Study' : 'Project'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.year}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onEdit(item)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D4D3CC] bg-white px-3 text-xs font-medium text-[#141413] hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer whitespace-nowrap"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit
            </button>

            {confirmDelete ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onDelete(item.id);
                    onClose();
                  }}
                  className="inline-flex h-9 items-center rounded-lg bg-red-700 px-3 text-xs font-medium text-white hover:bg-red-800 cursor-pointer whitespace-nowrap"
                >
                  Confirm Delete
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="inline-flex h-9 items-center rounded-lg border border-[#D4D3CC] bg-white px-2.5 text-xs font-medium text-[#5C5B55] hover:text-[#141413] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                aria-label="Delete item"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4DE] text-[#5C5B55] hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail view"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#141413] text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Video Embed or Cover Image */}
        {videoId ? (
          <div className="bg-[#141413]">
            <div className="relative aspect-video w-full">
              <iframe
                src={getYouTubeEmbedUrl(videoId)}
                title={item.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-3 text-xs text-white/80">
              <span>Embedded YouTube walkthrough</span>
              <a
                href={getYouTubeWatchUrl(videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-white hover:underline underline-offset-4 whitespace-nowrap"
              >
                Open on YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <MediaThumb
            title={item.title}
            coverImage={item.coverImage}
            showPlayBadge={false}
            className="aspect-[21/9] w-full"
            priority
          />
        )}

        {/* Editorial Body */}
        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <div className="grid gap-8 border-b border-[#E4E4DE] pb-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2
                id="detail-modal-title"
                className="font-editorial text-2xl font-medium leading-tight tracking-tight text-[#141413] sm:text-4xl text-balance"
              >
                {item.title}
              </h2>
              {item.subtitle && (
                <p className="mt-3 text-base text-[#5C5B55]">{item.subtitle}</p>
              )}
              <p className="mt-4 text-sm leading-relaxed text-[#3F3E3A] sm:text-[15px]">
                {item.summary}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-xl bg-[#F7F7F5] p-5 lg:col-span-4">
              <div>
                <p className="font-mono text-3xl font-medium text-[#141413] tabular-nums">
                  {item.headlineMetric}
                </p>
                <p className="mt-1 text-xs font-medium text-[#5C5B55]">
                  {item.headlineMetricLabel}
                </p>
              </div>
              <dl className="space-y-2 border-t border-[#E4E4DE] pt-4 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#76756D]">Client / Team</dt>
                  <dd className="font-medium text-[#141413] text-right">{item.client}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#76756D]">Duration</dt>
                  <dd className="font-medium text-[#141413] tabular-nums text-right">
                    {item.duration}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#76756D]">Category</dt>
                  <dd className="font-medium text-[#141413] text-right">{item.category}</dd>
                </div>
              </dl>
              {isSafeHttpUrl(item.externalUrl) && (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#141413] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap"
                >
                  Open Live Resource
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Case Study Narrative Sections */}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {item.problemStatement && (
              <div>
                <h3 className="text-sm font-semibold text-[#141413]">01. Business Problem</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C5B55]">
                  {item.problemStatement}
                </p>
              </div>
            )}
            {item.methodology && (
              <div>
                <h3 className="text-sm font-semibold text-[#141413]">
                  02. Approach &amp; Methodology
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C5B55]">
                  {item.methodology}
                </p>
              </div>
            )}
          </div>

          {item.findings.length > 0 && (
            <div className="mt-8 border-t border-[#E4E4DE] pt-8">
              <h3 className="text-sm font-semibold text-[#141413]">03. Key Findings</h3>
              <ol className="mt-4 space-y-3">
                {item.findings.map((finding, idx) => (
                  <li key={idx} className="flex gap-3 text-sm leading-relaxed text-[#3F3E3A]">
                    <span className="font-mono text-xs text-[#76756D] tabular-nums pt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {item.solution && (
            <div className="mt-8 border-t border-[#E4E4DE] pt-8">
              <h3 className="text-sm font-semibold text-[#141413]">
                04. Solution &amp; Implementation
              </h3>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#5C5B55]">
                {item.solution}
              </p>
            </div>
          )}

          {/* Impact Metrics Table */}
          {item.metrics.length > 0 && (
            <div className="mt-8 border-t border-[#E4E4DE] pt-8">
              <h3 className="text-sm font-semibold text-[#141413]">Quantified Impact</h3>
              <div className="mt-4 overflow-x-auto rounded-xl border border-[#E4E4DE]">
                <table className="w-full min-w-[460px] text-left text-sm">
                  <thead className="border-b border-[#E4E4DE] bg-[#F7F7F5] text-xs font-medium text-[#5C5B55]">
                    <tr>
                      <th className="px-4 py-3">Metric</th>
                      <th className="px-4 py-3 text-right">Before</th>
                      <th className="px-4 py-3 text-right">After</th>
                      <th className="px-4 py-3 text-right">Change</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEFEB]">
                    {item.metrics.map((m) => (
                      <tr key={m.id}>
                        <td className="px-4 py-3 font-medium text-[#141413]">{m.label}</td>
                        <td className="px-4 py-3 text-right font-mono text-xs text-[#76756D] tabular-nums">
                          {m.before}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-xs text-[#141413] tabular-nums">
                          {m.after}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                          {m.change}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Deliverables & Tools */}
          {(item.deliverables.length > 0 || item.tools.length > 0) && (
            <div className="mt-8 grid gap-6 border-t border-[#E4E4DE] pt-8 sm:grid-cols-2">
              {item.deliverables.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-[#141413]">Deliverables</h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#5C5B55]">
                    {item.deliverables.map((d, idx) => (
                      <li key={idx}>{d}</li>
                    ))}
                  </ul>
                </div>
              )}
              {item.tools.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-[#141413]">Tools &amp; Methods</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5B55]">
                    {item.tools.join(' · ')}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
