import React, { useState } from 'react';
import { Menu, Plus, X } from 'lucide-react';

interface HeaderProps {
  brandName: string;
  onAddClick: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
];

export const Header: React.FC<HeaderProps> = ({ brandName, onAddClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4DE] bg-[#F7F7F5]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-editorial text-xl font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 rounded"
        >
          {brandName}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5C5B55] transition-colors duration-150 hover:text-[#141413] hover:underline underline-offset-4 decoration-[#1D4ED8] decoration-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onAddClick}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#141413] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Project
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E4DE] bg-white text-[#141413] md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E4E4DE] bg-white px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#141413] hover:bg-[#F7F7F5] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onAddClick();
              }}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-[#141413] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Project
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
