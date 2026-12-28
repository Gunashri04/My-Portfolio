import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Briefcase, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/layout/SectionHeader';
import { EXPERIENCES } from '../data/experienceData';

const EXPERIENCE_FILTERS = ['All', 'Ongoing', 'Completed'];

/**
 * Dedicated Internships / Work Experience page displaying all 5 internships
 * with status filter tabs, duration badges, and detailed responsibilities.
 */
export default function ExperiencePage() {
  const [activeFilter, setActiveFilter] = useState('All');

  // Filter internships based on whether they are marked as ongoing ("Present")
  const filteredExperiences = EXPERIENCES.filter((exp) => {
    if (activeFilter === 'Ongoing') return exp.isCurrent;
    if (activeFilter === 'Completed') return !exp.isCurrent;
    return true;
  });

  const getFilterCount = (filter) => {
    if (filter === 'Ongoing') return EXPERIENCES.filter((e) => e.isCurrent).length;
    if (filter === 'Completed') return EXPERIENCES.filter((e) => !e.isCurrent).length;
    return EXPERIENCES.length;
  };

  return (
    <main className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-[#A78BFA]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <SectionHeader
          label="Work Experience"
          title="Internships & Practical Experience"
          subtitle="Hands-on industry and technical internship experience across software development, full-stack web engineering, AI/ML, and data analytics."
        />

        {/* Status Filter Tabs */}
        <div
          className="mb-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter internships by status"
        >
          {EXPERIENCE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/20'
                    : 'border-zinc-800 bg-[#121218] text-zinc-300 hover:border-[#8B5CF6]/50 hover:text-white'
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-xs ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[#181822] text-zinc-400'
                  }`}
                >
                  {getFilterCount(filter)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Internships List */}
        <div className="flex flex-col gap-5">
          {filteredExperiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className="rounded-2xl border border-zinc-800 bg-[#121218] p-6 md:p-7 transition-colors hover:border-[#8B5CF6]/45"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-zinc-100">
                      {exp.role}
                    </h2>
                    <p className="text-sm font-medium text-[#A78BFA]">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 self-start rounded-full border px-3 py-1 text-xs font-medium ${
                    exp.isCurrent
                      ? 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#A78BFA]'
                      : 'border-zinc-700 bg-[#181822] text-zinc-300'
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  {exp.duration}
                </span>
              </div>

              {exp.projectNote && (
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  {exp.projectNote}
                </p>
              )}

              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                {exp.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                    <span className="leading-relaxed">{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
