import React from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import type { SkillGroup, SkillItem } from '../types/portfolio';

interface SkillsSectionProps {
  skills: SkillItem[];
  onAddSkill: () => void;
  onEditSkill: (skill: SkillItem) => void;
  onDeleteSkill: (skillId: string) => void;
}

const GROUPS: { key: SkillGroup; index: string; description: string }[] = [
  {
    key: 'Data & Querying',
    index: '01.',
    description: 'Extracting, cleaning, and modeling structured business data reliably.',
  },
  {
    key: 'BI & Visualization',
    index: '02.',
    description: 'Designing executive views that accelerate weekly operational decisions.',
  },
  {
    key: 'Business Strategy & Process',
    index: '03.',
    description: 'Framing ambiguity into crisp requirements, experiments, and playbooks.',
  },
];

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  skills,
  onAddSkill,
  onEditSkill,
  onDeleteSkill,
}) => {
  return (
    <section id="skills" className="border-b border-[#E4E4DE] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#76756D]">Capabilities &amp; stack</p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl text-balance">
              Analytical skills &amp; toolkit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5B55] sm:text-base">
              Core competencies spanning data querying, dashboard architecture, and stakeholder-aligned business analysis.
            </p>
          </div>

          <button
            type="button"
            onClick={onAddSkill}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 self-start rounded-lg border border-[#D4D3CC] bg-white px-4 py-2 text-sm font-medium text-[#141413] transition-colors duration-150 hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Skill
          </button>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {GROUPS.map((group) => {
            const groupSkills = skills.filter((s) => s.group === group.key);
            return (
              <div key={group.key} className="flex flex-col">
                <div className="border-b border-[#141413]/15 pb-4">
                  <h3 className="text-base font-semibold text-[#141413]">
                    <span className="mr-2 font-mono text-sm font-normal text-[#76756D] tabular-nums">
                      {group.index}
                    </span>
                    {group.key}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C5B55]">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 space-y-6">
                  {groupSkills.length === 0 ? (
                    <p className="text-xs text-[#76756D]">No skills listed in this group yet.</p>
                  ) : (
                    groupSkills.map((skill) => (
                      <div key={skill.id} className="group/skill">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#141413] leading-snug">
                              {skill.name}
                            </p>
                            {skill.note && (
                              <p className="mt-0.5 text-xs text-[#76756D]">{skill.note}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <span className="font-mono text-xs text-[#5C5B55] tabular-nums">
                              {skill.level}
                            </span>
                            <button
                              type="button"
                              onClick={() => onEditSkill(skill)}
                              aria-label={`Edit ${skill.name}`}
                              className="rounded p-1 text-[#76756D] opacity-60 transition-opacity hover:bg-[#EFEFEB] hover:text-[#141413] hover:opacity-100 cursor-pointer focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteSkill(skill.id)}
                              aria-label={`Remove ${skill.name}`}
                              className="rounded p-1 text-[#76756D] opacity-60 transition-opacity hover:bg-red-50 hover:text-red-700 hover:opacity-100 cursor-pointer focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div
                          className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E4E4DE]"
                          role="progressbar"
                          aria-valuenow={skill.proficiency}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${skill.name} proficiency`}
                        >
                          <div
                            className="h-full rounded-full bg-[#141413] transition-transform duration-300 origin-left"
                            style={{ transform: `scaleX(${Math.max(0.05, Math.min(1, skill.proficiency / 100))})` }}
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
