import React, { useEffect, useState } from 'react';
import { CheckCircle2, Plus, Trash2, X } from 'lucide-react';
import type { ImpactMetric, PortfolioItem, PortfolioItemKind } from '../types/portfolio';
import {
  extractYouTubeId,
  generateId,
  getYouTubeThumbnailUrl,
  isSafeHttpUrl,
} from '../utils/youtube';
import { CHURN_IMAGE, FINTECH_IMAGE, RETAIL_IMAGE, SUPPLY_CHAIN_IMAGE } from '../data/seedData';

interface ItemFormModalProps {
  open: boolean;
  defaultKind: PortfolioItemKind;
  editingItem: PortfolioItem | null;
  onClose: () => void;
  onSave: (item: PortfolioItem) => void;
}

const COVER_PRESETS = [
  { label: 'Analytics', src: CHURN_IMAGE },
  { label: 'Operations', src: SUPPLY_CHAIN_IMAGE },
  { label: 'Finance', src: FINTECH_IMAGE },
  { label: 'Retail', src: RETAIL_IMAGE },
];

const CATEGORIES: PortfolioItem['category'][] = [
  'BI & Dashboards',
  'SQL & Analytics',
  'Strategy',
];

export const ItemFormModal: React.FC<ItemFormModalProps> = ({
  open,
  defaultKind,
  editingItem,
  onClose,
  onSave,
}) => {
  const [kind, setKind] = useState<PortfolioItemKind>(defaultKind);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [coverImage, setCoverImage] = useState(CHURN_IMAGE);
  const [category, setCategory] = useState<PortfolioItem['category']>('BI & Dashboards');
  const [client, setClient] = useState('');
  const [industry, setIndustry] = useState('');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [duration, setDuration] = useState('4 Weeks');
  const [headlineMetric, setHeadlineMetric] = useState('');
  const [headlineMetricLabel, setHeadlineMetricLabel] = useState('');
  const [summary, setSummary] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [methodology, setMethodology] = useState('');
  const [findingsText, setFindingsText] = useState('');
  const [solution, setSolution] = useState('');
  const [deliverablesText, setDeliverablesText] = useState('');
  const [toolsText, setToolsText] = useState('');
  const [externalUrl, setExternalUrl] = useState('');
  const [metrics, setMetrics] = useState<ImpactMetric[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (editingItem) {
      setKind(editingItem.kind);
      setTitle(editingItem.title);
      setSubtitle(editingItem.subtitle);
      setYoutubeUrl(editingItem.youtubeUrl ?? '');
      setCoverImage(editingItem.coverImage ?? CHURN_IMAGE);
      setCategory(editingItem.category);
      setClient(editingItem.client);
      setIndustry(editingItem.industry);
      setYear(editingItem.year);
      setDuration(editingItem.duration);
      setHeadlineMetric(editingItem.headlineMetric);
      setHeadlineMetricLabel(editingItem.headlineMetricLabel);
      setSummary(editingItem.summary);
      setProblemStatement(editingItem.problemStatement);
      setMethodology(editingItem.methodology);
      setFindingsText(editingItem.findings.join('\n'));
      setSolution(editingItem.solution);
      setDeliverablesText(editingItem.deliverables.join(', '));
      setToolsText(editingItem.tools.join(', '));
      setExternalUrl(editingItem.externalUrl ?? '');
      setMetrics(editingItem.metrics);
    } else {
      setKind(defaultKind);
      setTitle('');
      setSubtitle('');
      setYoutubeUrl('');
      setCoverImage(defaultKind === 'case-study' ? SUPPLY_CHAIN_IMAGE : FINTECH_IMAGE);
      setCategory(defaultKind === 'case-study' ? 'Strategy' : 'BI & Dashboards');
      setClient('');
      setIndustry('');
      setYear(String(new Date().getFullYear()));
      setDuration(defaultKind === 'case-study' ? '6 Weeks' : '3 Weeks');
      setHeadlineMetric('');
      setHeadlineMetricLabel('');
      setSummary('');
      setProblemStatement('');
      setMethodology('');
      setFindingsText('');
      setSolution('');
      setDeliverablesText('');
      setToolsText('SQL, Power BI, Excel');
      setExternalUrl('');
      setMetrics([]);
    }
    setError('');
  }, [open, editingItem, defaultKind]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const detectedVideoId = extractYouTubeId(youtubeUrl);
  const youtubeInvalid = youtubeUrl.trim().length > 0 && !detectedVideoId;

  const handleAddMetricRow = () => {
    setMetrics((prev) => [
      ...prev,
      { id: generateId('m'), label: '', before: '', after: '', change: '' },
    ]);
  };

  const handleUpdateMetric = (id: string, field: keyof Omit<ImpactMetric, 'id'>, value: string) => {
    setMetrics((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
  };

  const handleRemoveMetric = (id: string) => {
    setMetrics((prev) => prev.filter((m) => m.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a title for your project or case study.');
      return;
    }
    if (youtubeInvalid) {
      setError('The YouTube URL could not be recognized. Paste a valid youtube.com or youtu.be link, or clear the field.');
      return;
    }
    if (externalUrl.trim() && !isSafeHttpUrl(externalUrl.trim())) {
      setError('External resource links must start with https:// or http://.');
      return;
    }

    const cleanedMetrics = metrics.filter((m) => m.label.trim());
    const cleanedFindings = findingsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const cleanedDeliverables = deliverablesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const cleanedTools = toolsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const saved: PortfolioItem = {
      id: editingItem?.id ?? generateId('item'),
      kind,
      title: title.trim(),
      subtitle: subtitle.trim(),
      category,
      client: client.trim() || 'Independent Analysis',
      industry: industry.trim() || 'Business Analytics',
      year: year.trim() || String(new Date().getFullYear()),
      duration: duration.trim() || 'Self-paced',
      featured: editingItem?.featured ?? false,
      youtubeUrl: youtubeUrl.trim() || undefined,
      coverImage: coverImage || undefined,
      headlineMetric: headlineMetric.trim() || (detectedVideoId ? 'Video' : 'Solved'),
      headlineMetricLabel:
        headlineMetricLabel.trim() || (kind === 'case-study' ? 'Measured outcome' : 'Walkthrough'),
      summary:
        summary.trim() ||
        problemStatement.trim().slice(0, 180) ||
        'Analytical project walkthrough and business impact summary.',
      problemStatement: problemStatement.trim(),
      methodology: methodology.trim(),
      findings: cleanedFindings,
      solution: solution.trim(),
      deliverables: cleanedDeliverables,
      tools: cleanedTools,
      metrics: cleanedMetrics,
      externalUrl: externalUrl.trim() || undefined,
      createdAt: editingItem?.createdAt ?? new Date().toISOString().slice(0, 10),
    };

    onSave(saved);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#141413]/70 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-form-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E4E4DE] bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E4E4DE] bg-white px-6 py-4">
          <h2 id="item-form-title" className="font-editorial text-xl font-medium text-[#141413]">
            {editingItem
              ? 'Edit portfolio entry'
              : kind === 'case-study'
                ? 'Add case study solved'
                : 'Add YouTube video project'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4DE] text-[#5C5B55] hover:text-[#141413] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[75vh] space-y-6 overflow-y-auto px-6 py-6">
          {/* Kind Switcher */}
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#EFEFEB] p-1">
            <button
              type="button"
              onClick={() => setKind('project')}
              className={`rounded-md py-2 text-xs font-medium transition-colors cursor-pointer ${
                kind === 'project'
                  ? 'bg-white text-[#141413] shadow-sm'
                  : 'text-[#5C5B55] hover:text-[#141413]'
              }`}
            >
              YouTube Video / Project
            </button>
            <button
              type="button"
              onClick={() => setKind('case-study')}
              className={`rounded-md py-2 text-xs font-medium transition-colors cursor-pointer ${
                kind === 'case-study'
                  ? 'bg-white text-[#141413] shadow-sm'
                  : 'text-[#5C5B55] hover:text-[#141413]'
              }`}
            >
              Business Case Study Solved
            </button>
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
              {error}
            </div>
          )}

          {/* YouTube Link Field with Instant Live Preview */}
          <div>
            <label htmlFor="yt-url" className="block text-xs font-semibold text-[#141413]">
              YouTube video link {kind === 'case-study' ? '(optional)' : ''}
            </label>
            <input
              id="yt-url"
              type="text"
              value={youtubeUrl}
              onChange={(e) => {
                setYoutubeUrl(e.target.value);
                if (error) setError('');
              }}
              placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
              className={`mt-1.5 h-10 w-full rounded-lg border bg-white px-3 text-sm text-[#141413] placeholder:text-[#8E8D85] focus:outline-none focus:ring-2 ${
                youtubeInvalid
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-[#D4D3CC] focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15'
              }`}
            />
            {youtubeInvalid && (
              <p className="mt-1.5 text-xs text-red-700">
                Paste a standard YouTube watch, share (youtu.be), shorts, or embed link.
              </p>
            )}
            {detectedVideoId && (
              <div className="mt-3 flex items-center gap-4 rounded-xl border border-[#E4E4DE] bg-[#F7F7F5] p-3">
                <img
                  src={getYouTubeThumbnailUrl(detectedVideoId, 'hqdefault')}
                  alt="YouTube video preview"
                  referrerPolicy="no-referrer"
                  className="aspect-video w-28 rounded-lg object-cover bg-[#EAEAE4] shrink-0"
                />
                <div className="min-w-0 text-xs">
                  <p className="inline-flex items-center gap-1.5 font-medium text-[#1D4ED8]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Video detected
                  </p>
                  <p className="mt-1 font-mono text-[#5C5B55] truncate">ID: {detectedVideoId}</p>
                  <p className="mt-0.5 text-[#76756D]">
                    Thumbnail and player will embed automatically.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Core Identity */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="item-title" className="block text-xs font-semibold text-[#141413]">
                Title *
              </label>
              <input
                id="item-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., E-Commerce Funnel Drop-Off & Retention Analysis"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm text-[#141413] placeholder:text-[#8E8D85] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="item-subtitle" className="block text-xs font-semibold text-[#141413]">
                One-line subtitle
              </label>
              <input
                id="item-subtitle"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Short context displayed below the title"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm text-[#141413] placeholder:text-[#8E8D85] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label htmlFor="item-industry" className="block text-xs font-semibold text-[#141413]">
                Domain / Industry
              </label>
              <input
                id="item-industry"
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g., FinTech, Retail, SaaS"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label htmlFor="item-client" className="block text-xs font-semibold text-[#141413]">
                Client / Context
              </label>
              <input
                id="item-client"
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="e.g., Retail Ops Team"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label htmlFor="item-category" className="block text-xs font-semibold text-[#141413]">
                Focus area
              </label>
              <select
                id="item-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as PortfolioItem['category'])}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="item-year" className="block text-xs font-semibold text-[#141413]">
                  Year
                </label>
                <input
                  id="item-year"
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 font-mono text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
              </div>
              <div>
                <label htmlFor="item-duration" className="block text-xs font-semibold text-[#141413]">
                  Duration
                </label>
                <input
                  id="item-duration"
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="6 Weeks"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
              </div>
            </div>

            <div>
              <label htmlFor="item-metric" className="block text-xs font-semibold text-[#141413]">
                Headline impact figure
              </label>
              <input
                id="item-metric"
                type="text"
                value={headlineMetric}
                onChange={(e) => setHeadlineMetric(e.target.value)}
                placeholder="e.g., +18% or $420K"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 font-mono text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label htmlFor="item-metric-label" className="block text-xs font-semibold text-[#141413]">
                Impact label
              </label>
              <input
                id="item-metric-label"
                type="text"
                value={headlineMetricLabel}
                onChange={(e) => setHeadlineMetricLabel(e.target.value)}
                placeholder="e.g., Revenue lift"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>
          </div>

          {/* Fallback cover picker when no YouTube video */}
          {!detectedVideoId && (
            <div>
              <p className="text-xs font-semibold text-[#141413]">Fallback cover visual</p>
              <div className="mt-2 grid grid-cols-4 gap-2.5">
                {COVER_PRESETS.map((preset) => {
                  const selected = coverImage === preset.src;
                  return (
                    <button
                      key={preset.src}
                      type="button"
                      onClick={() => setCoverImage(preset.src)}
                      className={`overflow-hidden rounded-lg border text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/25'
                          : 'border-[#E4E4DE] hover:border-[#B8B7AE]'
                      }`}
                    >
                      <img
                        src={preset.src}
                        alt={preset.label}
                        className="aspect-video w-full object-cover"
                      />
                      <span className="block px-2 py-1 text-[11px] font-medium text-[#5C5B55]">
                        {preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Narrative */}
          <div className="space-y-4">
            <div>
              <label htmlFor="item-summary" className="block text-xs font-semibold text-[#141413]">
                Executive summary
              </label>
              <textarea
                id="item-summary"
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Brief 1-2 sentence takeaway shown on the portfolio card."
                className="mt-1.5 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 py-2 text-sm text-[#141413] placeholder:text-[#8E8D85] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label htmlFor="item-problem" className="block text-xs font-semibold text-[#141413]">
                Business problem statement
              </label>
              <textarea
                id="item-problem"
                rows={3}
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                placeholder="What business pain point, stalled metric, or operational bottleneck needed solving?"
                className="mt-1.5 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 py-2 text-sm text-[#141413] placeholder:text-[#8E8D85] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label htmlFor="item-method" className="block text-xs font-semibold text-[#141413]">
                Approach &amp; methodology
              </label>
              <textarea
                id="item-method"
                rows={3}
                value={methodology}
                onChange={(e) => setMethodology(e.target.value)}
                placeholder="Data sources, SQL queries, analytical frameworks, and stakeholder alignment steps."
                className="mt-1.5 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 py-2 text-sm text-[#141413] placeholder:text-[#8E8D85] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label htmlFor="item-findings" className="block text-xs font-semibold text-[#141413]">
                Key findings (one per line)
              </label>
              <textarea
                id="item-findings"
                rows={3}
                value={findingsText}
                onChange={(e) => setFindingsText(e.target.value)}
                placeholder="Top insight discovered from the data&#10;Secondary root cause uncovered"
                className="mt-1.5 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 py-2 text-sm text-[#141413] placeholder:text-[#8E8D85] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label htmlFor="item-solution" className="block text-xs font-semibold text-[#141413]">
                Solution &amp; recommendation
              </label>
              <textarea
                id="item-solution"
                rows={2}
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                placeholder="What changed as a result of your analysis?"
                className="mt-1.5 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 py-2 text-sm text-[#141413] placeholder:text-[#8E8D85] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>
          </div>

          {/* Dynamic Before/After Impact Metrics */}
          <div className="border-t border-[#E4E4DE] pt-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#141413]">Before &amp; After Impact Table</p>
              <button
                type="button"
                onClick={handleAddMetricRow}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add metric row
              </button>
            </div>
            {metrics.length > 0 && (
              <div className="mt-3 space-y-2">
                {metrics.map((m) => (
                  <div key={m.id} className="grid grid-cols-12 items-center gap-2">
                    <input
                      type="text"
                      value={m.label}
                      onChange={(e) => handleUpdateMetric(m.id, 'label', e.target.value)}
                      placeholder="Metric name"
                      aria-label="Metric name"
                      className="col-span-5 h-9 rounded-lg border border-[#D4D3CC] px-2.5 text-xs focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={m.before}
                      onChange={(e) => handleUpdateMetric(m.id, 'before', e.target.value)}
                      placeholder="Before"
                      aria-label="Before value"
                      className="col-span-2 h-9 rounded-lg border border-[#D4D3CC] px-2 text-xs font-mono focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={m.after}
                      onChange={(e) => handleUpdateMetric(m.id, 'after', e.target.value)}
                      placeholder="After"
                      aria-label="After value"
                      className="col-span-2 h-9 rounded-lg border border-[#D4D3CC] px-2 text-xs font-mono focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={m.change}
                      onChange={(e) => handleUpdateMetric(m.id, 'change', e.target.value)}
                      placeholder="+12%"
                      aria-label="Change delta"
                      className="col-span-2 h-9 rounded-lg border border-[#D4D3CC] px-2 text-xs font-mono focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveMetric(m.id)}
                      aria-label="Remove metric row"
                      className="col-span-1 flex h-9 items-center justify-center rounded-lg text-[#76756D] hover:bg-red-50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="item-tools" className="block text-xs font-semibold text-[#141413]">
                Tools &amp; methods (comma-separated)
              </label>
              <input
                id="item-tools"
                type="text"
                value={toolsText}
                onChange={(e) => setToolsText(e.target.value)}
                placeholder="SQL, Power BI, Python, Jira"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label htmlFor="item-deliv" className="block text-xs font-semibold text-[#141413]">
                Deliverables (comma-separated)
              </label>
              <input
                id="item-deliv"
                type="text"
                value={deliverablesText}
                onChange={(e) => setDeliverablesText(e.target.value)}
                placeholder="PRD, SQL Model, Executive Deck"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="item-ext" className="block text-xs font-semibold text-[#141413]">
                External link (GitHub, dashboard, slides — optional)
              </label>
              <input
                id="item-ext"
                type="text"
                value={externalUrl}
                onChange={(e) => setExternalUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-[#E4E4DE] bg-[#F7F7F5] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#D4D3CC] bg-white px-4 py-2 text-sm font-medium text-[#141413] hover:bg-[#EFEFEB] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-[#1D4ED8] px-5 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] cursor-pointer"
          >
            {editingItem ? 'Save Changes' : 'Publish to Portfolio'}
          </button>
        </div>
      </form>
    </div>
  );
};
