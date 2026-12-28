import { motion } from 'motion/react';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons';
import { PERSONAL_INFO, getGmailComposeUrl } from '../../data/profileData';

/**
 * Hero section with introduction and CTA buttons on the left,
 * and profile photograph on the right.
 */
export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden py-16 md:py-24">
      {/* Subtle radial purple background glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Text & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#A78BFA] mb-6">
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
            {PERSONAL_INFO.role}
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="text-[#8B5CF6]">{PERSONAL_INFO.name}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {PERSONAL_INFO.heroIntro}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
            <span className="inline-flex items-center rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-0.5 text-xs font-medium text-[#A78BFA]">
              CGPA: 8.5 / 10
            </span>
            <span className="text-zinc-700">•</span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#8B5CF6]" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/25 transition-all hover:bg-[#7C3AED] hover:shadow-[#8B5CF6]/35 cursor-pointer"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-[#121218] px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-[#8B5CF6]/60 hover:text-white cursor-pointer"
            >
              Contact Me
            </button>

            <a
              href={PERSONAL_INFO.resumePdf}
              download="Gunashri_V_I_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-transparent px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
            >
              <Download className="h-4 w-4 text-[#8B5CF6]" />
              Resume
            </a>
          </div>

          {/* Direct Social Links */}
          <div className="mt-8 flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#121218] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#8B5CF6]/60 hover:text-white"
            >
              <GithubIcon className="h-4 w-4 text-[#8B5CF6]" />
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#121218] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#8B5CF6]/60 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4 text-[#8B5CF6]" />
              LinkedIn
            </a>
            <a
              href={getGmailComposeUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#121218] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#8B5CF6]/60 hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#8B5CF6]" />
              Email
            </a>
          </div>
        </motion.div>

        {/* Right Column: Large Circular Profile Photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5 flex flex-col items-center lg:items-end"
        >
          <div className="flex flex-col items-center">
            <div className="relative h-76 w-76 sm:h-92 sm:w-92 lg:h-[400px] lg:w-[400px]">
              {/* Soft purple glow behind the circular portrait */}
              <div
                className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#8B5CF6]/35 via-[#8B5CF6]/10 to-transparent blur-2xl"
                aria-hidden="true"
              />
              <div className="relative h-full w-full rounded-full border-2 border-[#8B5CF6]/45 bg-[#121218] p-1.5 shadow-2xl">
                <div className="h-full w-full overflow-hidden rounded-full bg-[#FEFEFE]">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-zinc-800 bg-[#121218] px-4 py-2">
              <span className="font-display text-sm font-semibold text-zinc-100">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-zinc-600">•</span>
              <span className="text-xs font-medium text-[#A78BFA]">
                {PERSONAL_INFO.role}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
