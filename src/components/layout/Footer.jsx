import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons';
import { PERSONAL_INFO, getGmailComposeUrl } from '../../data/profileData';

const CURRENT_YEAR = new Date().getFullYear();

const scrollToSection = (sectionId) => {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
};

/**
 * Shared "Let's Work Together" call-to-action banner and site footer.
 */
export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#0B0B0F] pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* "Let's Work Together" Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#121218] p-8 md:p-10 mb-12">
          {/* Subtle purple ambient highlight */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#8B5CF6]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B5CF6] mb-2">
                Open to Opportunities
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-zinc-100">
                Let&apos;s Work Together
              </h2>
              <p className="mt-2 text-sm md:text-base text-zinc-400 leading-relaxed">
                Seeking entry-level Software Developer opportunities to contribute to real-world
                full-stack, backend, data analytics, and AI/ML projects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/20 transition-all hover:bg-[#7C3AED] cursor-pointer"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-[#181822] px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-[#8B5CF6]/60 hover:text-white cursor-pointer"
              >
                View Projects
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="flex flex-col gap-6 border-t border-zinc-800/80 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#8B5CF6]/40 bg-[#121218] font-display text-xs font-bold text-white">
                {PERSONAL_INFO.initials}
              </span>
              <span className="font-display text-sm font-semibold text-zinc-100">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-zinc-600">•</span>
              <span className="text-sm text-zinc-400">{PERSONAL_INFO.role}</span>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
              {PERSONAL_INFO.location}
            </p>
          </div>

          {/* Quick Navigation & Social Links */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-4 text-sm text-zinc-400 mr-2">
              <button
                type="button"
                onClick={() => scrollToSection('hero')}
                className="transition-colors hover:text-white cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="transition-colors hover:text-white cursor-pointer"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('experience')}
                className="transition-colors hover:text-white cursor-pointer"
              >
                Experience
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="transition-colors hover:text-white cursor-pointer"
              >
                Contact
              </button>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={getGmailComposeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Send email via Gmail"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#121218] text-zinc-400 transition-colors hover:border-[#8B5CF6]/60 hover:text-[#A78BFA]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#121218] text-zinc-400 transition-colors hover:border-[#8B5CF6]/60 hover:text-[#A78BFA]"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#121218] text-zinc-400 transition-colors hover:border-[#8B5CF6]/60 hover:text-[#A78BFA]"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-600 md:text-left">
          © {CURRENT_YEAR} {PERSONAL_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
