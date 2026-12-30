import React, { useEffect, useState } from 'react';
import { Download, Plus, Trash2, Upload, X } from 'lucide-react';
import type {
  CertificationItem,
  PortfolioState,
  ProfileData,
  SkillGroup,
  SkillItem,
  SkillLevel,
} from '../types/portfolio';
import { generateId } from '../utils/youtube';

interface SkillModalProps {
  open: boolean;
  editingSkill: SkillItem | null;
  onClose: () => void;
  onSave: (skill: SkillItem) => void;
}

const SKILL_GROUPS: SkillGroup[] = [
  'Data & Querying',
  'BI & Visualization',
  'Business Strategy & Process',
];

const SKILL_LEVELS: SkillLevel[] = ['Core', 'Proficient', 'Advanced', 'Expert'];

export const SkillModal: React.FC<SkillModalProps> = ({
  open,
  editingSkill,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState('');
  const [group, setGroup] = useState<SkillGroup>('Data & Querying');
  const [level, setLevel] = useState<SkillLevel>('Advanced');
  const [proficiency, setProficiency] = useState(85);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!open) return;
    if (editingSkill) {
      setName(editingSkill.name);
      setGroup(editingSkill.group);
      setLevel(editingSkill.level);
      setProficiency(editingSkill.proficiency);
      setNote(editingSkill.note);
    } else {
      setName('');
      setGroup('Data & Querying');
      setLevel('Advanced');
      setProficiency(85);
      setNote('');
    }
  }, [open, editingSkill]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      id: editingSkill?.id ?? generateId('sk'),
      name: name.trim(),
      group,
      level,
      proficiency: Math.max(10, Math.min(100, proficiency)),
      note: note.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E4E4DE] bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E4E4DE] px-6 py-4">
          <h2 id="skill-modal-title" className="font-editorial text-xl font-medium text-[#141413]">
            {editingSkill ? 'Edit skill' : 'Add skill'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4DE] text-[#5C5B55] hover:text-[#141413] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          <div>
            <label htmlFor="sk-name" className="block text-xs font-semibold text-[#141413]">
              Skill name *
            </label>
            <input
              id="sk-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Cohort Analysis & Retention Modeling"
              className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="sk-group" className="block text-xs font-semibold text-[#141413]">
              Discipline
            </label>
            <select
              id="sk-group"
              value={group}
              onChange={(e) => setGroup(e.target.value as SkillGroup)}
              className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
            >
              {SKILL_GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="sk-level" className="block text-xs font-semibold text-[#141413]">
                Proficiency label
              </label>
              <select
                id="sk-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as SkillLevel)}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] bg-white px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              >
                {SKILL_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sk-pct" className="block text-xs font-semibold text-[#141413]">
                Strength ({proficiency}%)
              </label>
              <input
                id="sk-pct"
                type="range"
                min={20}
                max={100}
                step={5}
                value={proficiency}
                onChange={(e) => setProficiency(Number(e.target.value))}
                className="mt-3 w-full accent-[#1D4ED8]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="sk-note" className="block text-xs font-semibold text-[#141413]">
              Tools or context note
            </label>
            <input
              id="sk-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., BigQuery, Snowflake, dbt"
              className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-[#E4E4DE] bg-[#F7F7F5] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#D4D3CC] bg-white px-4 py-2 text-sm font-medium text-[#141413] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] cursor-pointer"
          >
            Save Skill
          </button>
        </div>
      </form>
    </div>
  );
};

interface ProfileModalProps {
  open: boolean;
  profile: ProfileData;
  onClose: () => void;
  onSave: (profile: ProfileData) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  open,
  profile,
  onClose,
  onSave,
}) => {
  const [draft, setDraft] = useState<ProfileData>(profile);

  useEffect(() => {
    if (open) setDraft(profile);
  }, [open, profile]);

  if (!open) return null;

  const updateCert = (id: string, field: keyof Omit<CertificationItem, 'id'>, value: string) => {
    setDraft((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    }));
  };

  const addCert = () => {
    setDraft((prev) => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        { id: generateId('cert'), title: '', issuer: '', year: String(new Date().getFullYear()) },
      ],
    }));
  };

  const removeCert = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...draft,
      name: draft.name.trim() || 'Portfolio',
      certifications: draft.certifications.filter((c) => c.title.trim()),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#141413]/70 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E4E4DE] bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E4E4DE] px-6 py-4">
          <h2 id="profile-modal-title" className="font-editorial text-xl font-medium text-[#141413]">
            Edit profile &amp; credentials
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile editor"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4DE] text-[#5C5B55] hover:text-[#141413] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[72vh] space-y-5 overflow-y-auto px-6 py-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pf-name" className="block text-xs font-semibold text-[#141413]">
                Display name / wordmark
              </label>
              <input
                id="pf-name"
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-role" className="block text-xs font-semibold text-[#141413]">
                Role title
              </label>
              <input
                id="pf-role"
                type="text"
                value={draft.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-loc" className="block text-xs font-semibold text-[#141413]">
                Location / availability
              </label>
              <input
                id="pf-loc"
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-email" className="block text-xs font-semibold text-[#141413]">
                Contact email
              </label>
              <input
                id="pf-email"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="pf-headline" className="block text-xs font-semibold text-[#141413]">
                Hero headline
              </label>
              <input
                id="pf-headline"
                type="text"
                value={draft.headline}
                onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="pf-sub" className="block text-xs font-semibold text-[#141413]">
                Hero description
              </label>
              <textarea
                id="pf-sub"
                rows={2}
                value={draft.subheadline}
                onChange={(e) => setDraft({ ...draft, subheadline: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#D4D3CC] px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="pf-bio" className="block text-xs font-semibold text-[#141413]">
                About biography
              </label>
              <textarea
                id="pf-bio"
                rows={3}
                value={draft.bio}
                onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#D4D3CC] px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-stat-v" className="block text-xs font-semibold text-[#141413]">
                Featured impact KPI
              </label>
              <input
                id="pf-stat-v"
                type="text"
                value={draft.customStatValue}
                onChange={(e) => setDraft({ ...draft, customStatValue: e.target.value })}
                placeholder="$4.8M"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 font-mono text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-stat-l" className="block text-xs font-semibold text-[#141413]">
                Featured impact label
              </label>
              <input
                id="pf-stat-l"
                type="text"
                value={draft.customStatLabel}
                onChange={(e) => setDraft({ ...draft, customStatLabel: e.target.value })}
                placeholder="Documented annual impact"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-li" className="block text-xs font-semibold text-[#141413]">
                LinkedIn URL
              </label>
              <input
                id="pf-li"
                type="text"
                value={draft.linkedinUrl}
                onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-gh" className="block text-xs font-semibold text-[#141413]">
                GitHub URL
              </label>
              <input
                id="pf-gh"
                type="text"
                value={draft.githubUrl}
                onChange={(e) => setDraft({ ...draft, githubUrl: e.target.value })}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-yt" className="block text-xs font-semibold text-[#141413]">
                YouTube Channel URL
              </label>
              <input
                id="pf-yt"
                type="text"
                value={draft.youtubeChannelUrl}
                onChange={(e) => setDraft({ ...draft, youtubeChannelUrl: e.target.value })}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-res" className="block text-xs font-semibold text-[#141413]">
                Resume PDF URL (optional)
              </label>
              <input
                id="pf-res"
                type="text"
                value={draft.resumeUrl}
                onChange={(e) => setDraft({ ...draft, resumeUrl: e.target.value })}
                placeholder="https://..."
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D4D3CC] px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          <div className="border-t border-[#E4E4DE] pt-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#141413]">Certifications</p>
              <button
                type="button"
                onClick={addCert}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add credential
              </button>
            </div>
            <div className="mt-3 space-y-2">
              {draft.certifications.map((cert) => (
                <div key={cert.id} className="grid grid-cols-12 items-center gap-2">
                  <input
                    type="text"
                    value={cert.title}
                    onChange={(e) => updateCert(cert.id, 'title', e.target.value)}
                    placeholder="Certification title"
                    className="col-span-5 h-9 rounded-lg border border-[#D4D3CC] px-2.5 text-xs focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) => updateCert(cert.id, 'issuer', e.target.value)}
                    placeholder="Issuer"
                    className="col-span-4 h-9 rounded-lg border border-[#D4D3CC] px-2.5 text-xs focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={cert.year}
                    onChange={(e) => updateCert(cert.id, 'year', e.target.value)}
                    placeholder="Year"
                    className="col-span-2 h-9 rounded-lg border border-[#D4D3CC] px-2 font-mono text-xs focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeCert(cert.id)}
                    aria-label="Remove certification"
                    className="col-span-1 flex h-9 items-center justify-center rounded-lg text-[#76756D] hover:bg-red-50 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-[#E4E4DE] bg-[#F7F7F5] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#D4D3CC] bg-white px-4 py-2 text-sm font-medium text-[#141413] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-[#1D4ED8] px-5 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] cursor-pointer"
          >
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
};

interface BackupModalProps {
  open: boolean;
  state: PortfolioState;
  onClose: () => void;
  onImport: (newState: PortfolioState) => void;
  onReset: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  open,
  state,
  onClose,
  onImport,
  onReset,
}) => {
  const [importError, setImportError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.profile.name.toLowerCase().replace(/\s+/g, '-')}-portfolio-backup.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PortfolioState;
        if (!parsed || !parsed.profile || !Array.isArray(parsed.items) || !Array.isArray(parsed.skills)) {
          setImportError('This JSON file does not match the portfolio backup structure.');
          return;
        }
        onImport(parsed);
        setImportError('');
        onClose();
      } catch {
        setImportError('Could not read JSON file. Please choose a valid portfolio backup.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E4E4DE] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E4E4DE] px-6 py-4">
          <h2 id="backup-modal-title" className="font-editorial text-xl font-medium text-[#141413]">
            Backup &amp; restore data
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close backup modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4DE] text-[#5C5B55] hover:text-[#141413] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 px-6 py-6">
          <p className="text-sm leading-relaxed text-[#5C5B55]">
            Your portfolio changes are automatically saved in this browser. Export a JSON copy anytime to back up or move your projects, YouTube links, skills, and case studies to another device.
          </p>

          {importError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
              {importError}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#141413] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Export JSON
            </button>

            <label className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4D3CC] bg-white px-4 py-2 text-sm font-medium text-[#141413] hover:border-[#1D4ED8] hover:text-[#1D4ED8]">
              <Upload className="h-4 w-4" aria-hidden="true" />
              Import JSON
              <input type="file" accept="application/json" onChange={handleFileChange} className="hidden" />
            </label>
          </div>

          <div className="border-t border-[#E4E4DE] pt-4">
            {confirmReset ? (
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-[#5C5B55]">Restore default sample entries?</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onReset();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="rounded-md bg-red-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-800 cursor-pointer"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-md border border-[#D4D3CC] px-3 py-1.5 text-xs font-medium text-[#5C5B55] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs font-medium text-[#76756D] hover:text-red-700 cursor-pointer"
              >
                Reset portfolio to starter examples
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
