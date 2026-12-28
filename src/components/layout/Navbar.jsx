import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/profileData';

const NAV_ITEMS = [
  { label: 'Home', to: '/#hero', sectionId: 'hero' },
  { label: 'About', to: '/#about', sectionId: 'about' },
  { label: 'Education', to: '/#education', sectionId: 'education' },
  { label: 'Skills', to: '/#skills', sectionId: 'skills' },
  { label: 'Projects', to: '/projects', isRoute: true },
  { label: 'Experience', to: '/experience', isRoute: true },
  { label: 'Certifications', to: '/#certifications', sectionId: 'certifications' },
  { label: 'Contact', to: '/#contact', sectionId: 'contact' },
];

/**
 * Top sticky navigation bar with initials logo, section/page links,
 * a "Download CV" button, and a responsive mobile drawer.
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Navigate to Home section anchors smoothly even when starting from /projects
  const handleNavClick = (item) => {
    setMobileMenuOpen(false);

    if (item.isRoute) {
      navigate(item.to);
      return;
    }

    if (location.pathname !== '/') {
      navigate(item.to);
      return;
    }

    const target = document.getElementById(item.sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#0B0B0F]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Initials Logo */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#121218] font-display text-sm font-bold tracking-tight text-white transition-colors group-hover:border-[#8B5CF6] group-hover:bg-[#8B5CF6]/15">
            {PERSONAL_INFO.initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
            {PERSONAL_INFO.name}
          </span>
        </Link>

        {/* Desktop Menu Links */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isRouteActive = item.isRoute && location.pathname === item.to;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isRouteActive
                    ? 'bg-[#8B5CF6]/15 text-[#A78BFA]'
                    : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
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
            {NAV_ITEMS.map((item) => {
              const isRouteActive = item.isRoute && location.pathname === item.to;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isRouteActive
                      ? 'bg-[#8B5CF6]/15 text-[#A78BFA]'
                      : 'text-zinc-300 hover:bg-zinc-800/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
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
