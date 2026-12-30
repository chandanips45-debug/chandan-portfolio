import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Pencil } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';
import { isSafeHttpUrl } from '../utils/youtube';

interface AboutSectionProps {
  profile: ProfileData;
  onEditProfile: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile, onEditProfile }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#76756D]">Background &amp; approach</p>
                <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl text-balance">
                  About {profile.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onEditProfile}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#D4D3CC] bg-[#F7F7F5] px-3.5 py-1.5 text-xs font-medium text-[#141413] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Edit Profile
              </button>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#3F3E3A]">
              {profile.bio}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C5B55] sm:text-[15px]">
              {profile.approach}
            </p>

            {profile.certifications.length > 0 && (
              <div className="mt-10 border-t border-[#E4E4DE] pt-8">
                <h3 className="text-sm font-semibold text-[#141413]">
                  Certifications &amp; Credentials
                </h3>
                <ul className="mt-4 divide-y divide-[#EFEFEB]">
                  {profile.certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#141413]">{cert.title}</p>
                        <p className="text-xs text-[#76756D]">{cert.issuer}</p>
                      </div>
                      <span className="font-mono text-xs text-[#5C5B55] tabular-nums shrink-0">
                        {cert.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4DE] bg-[#F7F7F5] p-7 lg:col-span-5 lg:p-8">
            <div>
              <p className="text-xs font-medium text-[#76756D]">Direct contact</p>
              <h3 className="mt-2 font-editorial text-2xl font-medium text-[#141413] text-balance">
                Open to Business Analyst &amp; Strategy roles
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5B55]">
                Reach out to discuss full-time roles, analytical consulting engagements, or a walkthrough of any case study in this portfolio.
              </p>

              <div className="mt-6 space-y-3 border-t border-[#E4E4DE] pt-6">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="truncate text-sm font-medium text-[#141413] underline decoration-[#C8C7BF] underline-offset-4 hover:text-[#1D4ED8] hover:decoration-[#1D4ED8]"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-md border border-[#D4D3CC] bg-white px-2.5 py-1 text-xs font-medium text-[#141413] hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1D4ED8]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-[#76756D]">{profile.location}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#E4E4DE] pt-6 text-sm font-medium text-[#141413]">
              {isSafeHttpUrl(profile.linkedinUrl) && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8] whitespace-nowrap"
                >
                  LinkedIn
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {isSafeHttpUrl(profile.githubUrl) && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8] whitespace-nowrap"
                >
                  GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {isSafeHttpUrl(profile.youtubeChannelUrl) && (
                <a
                  href={profile.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8] whitespace-nowrap"
                >
                  YouTube
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {isSafeHttpUrl(profile.resumeUrl) && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Resume PDF
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
