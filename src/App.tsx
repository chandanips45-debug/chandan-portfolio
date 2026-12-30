import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_PORTFOLIO_STATE, STORAGE_KEY } from './data/seedData';
import type {
  PortfolioItem,
  PortfolioItemKind,
  PortfolioState,
  ProfileData,
  SkillItem,
} from './types/portfolio';
import { extractYouTubeId } from './utils/youtube';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { DetailModal } from './components/DetailModal';
import { ItemFormModal } from './components/ItemFormModal';
import { BackupModal, ProfileModal, SkillModal } from './components/ProfileSkillModals';

function loadInitialState(): PortfolioState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_STATE;
    const parsed = JSON.parse(raw) as PortfolioState;
    if (
      parsed &&
      parsed.profile &&
      Array.isArray(parsed.items) &&
      Array.isArray(parsed.skills)
    ) {
      return parsed;
    }
  } catch {
    // Fall back to default state if storage is unreadable
  }
  return DEFAULT_PORTFOLIO_STATE;
}

export default function App() {
  const [state, setState] = useState<PortfolioState>(loadInitialState);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const [itemFormOpen, setItemFormOpen] = useState(false);
  const [itemFormKind, setItemFormKind] = useState<PortfolioItemKind>('project');
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);

  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<SkillItem | null>(null);

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota or privacy mode fallback
    }
  }, [state]);

  useEffect(() => {
    document.title = `${state.profile.name} — Business Analyst Portfolio`;
  }, [state.profile.name]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  };

  const selectedItem = useMemo(
    () => state.items.find((item) => item.id === selectedItemId) ?? null,
    [state.items, selectedItemId]
  );

  const caseStudies = useMemo(
    () => state.items.filter((item) => item.kind === 'case-study'),
    [state.items]
  );

  const videoCount = useMemo(
    () => state.items.filter((item) => Boolean(extractYouTubeId(item.youtubeUrl))).length,
    [state.items]
  );

  const handleOpenAdd = (kind: PortfolioItemKind = 'project') => {
    setEditingItem(null);
    setItemFormKind(kind);
    setItemFormOpen(true);
  };

  const handleEditItem = (item: PortfolioItem) => {
    setSelectedItemId(null);
    setEditingItem(item);
    setItemFormKind(item.kind);
    setItemFormOpen(true);
  };

  const handleSaveItem = (saved: PortfolioItem) => {
    setState((prev) => {
      const exists = prev.items.some((i) => i.id === saved.id);
      const nextItems = exists
        ? prev.items.map((i) => (i.id === saved.id ? saved : i))
        : [saved, ...prev.items];
      return { ...prev, items: nextItems };
    });
    showToast(
      editingItem
        ? 'Entry updated'
        : extractYouTubeId(saved.youtubeUrl)
          ? 'YouTube project published'
          : 'Portfolio entry added'
    );
  };

  const handleDeleteItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.id !== id),
    }));
    showToast('Entry removed');
  };

  const handleSaveSkill = (skill: SkillItem) => {
    setState((prev) => {
      const exists = prev.skills.some((s) => s.id === skill.id);
      const nextSkills = exists
        ? prev.skills.map((s) => (s.id === skill.id ? skill : s))
        : [...prev.skills, skill];
      return { ...prev, skills: nextSkills };
    });
    showToast(editingSkill ? 'Skill updated' : 'Skill added');
  };

  const handleDeleteSkill = (id: string) => {
    setState((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
    showToast('Skill removed');
  };

  const handleSaveProfile = (profile: ProfileData) => {
    setState((prev) => ({ ...prev, profile }));
    showToast('Profile saved');
  };

  const handleImportState = (newState: PortfolioState) => {
    setState(newState);
    showToast('Portfolio backup restored');
  };

  const handleResetState = () => {
    setState(DEFAULT_PORTFOLIO_STATE);
    showToast('Starter portfolio restored');
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#141413]">
      <Header brandName={state.profile.name} onAddClick={() => handleOpenAdd('project')} />

      <main>
        <Hero
          profile={state.profile}
          caseStudyCount={caseStudies.length}
          videoCount={videoCount}
          totalProjects={state.items.length}
          onAddYouTube={() => handleOpenAdd('project')}
        />

        <ProjectsSection
          items={state.items}
          onSelectItem={(item) => setSelectedItemId(item.id)}
          onAddProject={handleOpenAdd}
        />

        <CaseStudiesSection
          caseStudies={caseStudies}
          onSelectCaseStudy={(item) => setSelectedItemId(item.id)}
          onAddCaseStudy={() => handleOpenAdd('case-study')}
        />

        <SkillsSection
          skills={state.skills}
          onAddSkill={() => {
            setEditingSkill(null);
            setSkillModalOpen(true);
          }}
          onEditSkill={(skill) => {
            setEditingSkill(skill);
            setSkillModalOpen(true);
          }}
          onDeleteSkill={handleDeleteSkill}
        />

        <AboutSection
          profile={state.profile}
          onEditProfile={() => setProfileModalOpen(true)}
        />
      </main>

      <footer className="border-t border-[#E4E4DE] bg-[#F7F7F5] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="text-xs text-[#76756D]">
            <span>© {new Date().getFullYear()} {state.profile.name}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Business Analyst Portfolio</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5C5B55]">
            <a href="#work" className="hover:text-[#141413]">
              Work
            </a>
            <a href="#case-studies" className="hover:text-[#141413]">
              Case Studies
            </a>
            <a href="#skills" className="hover:text-[#141413]">
              Skills
            </a>
            <button
              type="button"
              onClick={() => setBackupModalOpen(true)}
              className="hover:text-[#1D4ED8] cursor-pointer"
            >
              Backup &amp; Restore
            </button>
          </div>
        </div>
      </footer>

      <DetailModal
        item={selectedItem}
        onClose={() => setSelectedItemId(null)}
        onEdit={handleEditItem}
        onDelete={handleDeleteItem}
      />

      <ItemFormModal
        open={itemFormOpen}
        defaultKind={itemFormKind}
        editingItem={editingItem}
        onClose={() => {
          setItemFormOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveItem}
      />

      <SkillModal
        open={skillModalOpen}
        editingSkill={editingSkill}
        onClose={() => {
          setSkillModalOpen(false);
          setEditingSkill(null);
        }}
        onSave={handleSaveSkill}
      />

      <ProfileModal
        open={profileModalOpen}
        profile={state.profile}
        onClose={() => setProfileModalOpen(false)}
        onSave={handleSaveProfile}
      />

      <BackupModal
        open={backupModalOpen}
        state={state}
        onClose={() => setBackupModalOpen(false)}
        onImport={handleImportState}
        onReset={handleResetState}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 rounded-lg bg-[#141413] px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
