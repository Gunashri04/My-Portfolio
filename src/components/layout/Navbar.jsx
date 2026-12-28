import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/profileData';

const NAV_ITEMS = [
  { label: 'Home', sectionId: 'hero' },
  { label: 'About', sectionId: 'about' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Certifications', sectionId: 'certifications' },
  { label: 'Education', sectionId: 'education' },
  { label: 'Contact', sectionId: 'contact' },
];

/**
 * Top sticky navigation bar with initials logo, smooth-scrolling section links,
 * a "Download CV" button, and a responsive mobile drawer.
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#0B0B0F]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Initials Logo */}
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="group flex items-center gap-3 focus:outline-none cursor-pointer"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#121218] font-display text-sm font-bold tracking-tight text-white transition-colors group-hover:border-[#8B5CF6] group-hover:bg-[#8B5CF6]/15">
            {PERSONAL_INFO.initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
            {PERSONAL_INFO.name}
          </span>
        </button>

        {/* Desktop Menu Links */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => scrollToSection(item.sectionId)}
              className="rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap text-zinc-300 transition-colors hover:bg-zinc-800/60 hover:text-white cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop Download CV Button */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PERSONAL_INFO.resumePdf}
            download="Gunashri_V_I_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/20 transition-all hover:bg-[#7C3AED] hover:shadow-[#8B5CF6]/30"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-zinc-800 bg-[#121218] p-2 text-zinc-300 transition-colors hover:border-[#8B5CF6]/50 hover:text-white lg:hidden"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-800/80 bg-[#0F0F15] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToSection(item.sectionId)}
                className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-800/70 hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <a
              href={PERSONAL_INFO.resumePdf}
              download="Gunashri_V_I_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7C3AED]"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
