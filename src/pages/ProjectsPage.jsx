import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, FolderGit2 } from 'lucide-react';
import { GithubIcon } from '../components/icons/BrandIcons';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/layout/SectionHeader';
import { PROJECT_FILTERS, PROJECTS } from '../data/projectsData';

/**
 * Dedicated Projects page displaying all 9 projects with category filter tabs,
 * tech stack badges, and GitHub repository links only (no screenshots or live demos).
 */
export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  const getFilterCount = (filter) => {
    if (filter === 'All') return PROJECTS.length;
    return PROJECTS.filter((project) => project.categories.includes(filter)).length;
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
          label="Portfolio"
          title="All Projects"
          subtitle="A collection of 9 documented software engineering, full-stack web, AI/ML, and spatial computing projects."
        />

        {/* Category Filter Tabs */}
        <div
          className="mb-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_FILTERS.map((filter) => {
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

        {/* Projects Card Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#121218] p-6 transition-colors hover:border-[#8B5CF6]/50"
            >
              <div>
                {/* Top Icon & Category Badges */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA]">
                    <FolderGit2 className="h-5 w-5" />
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {project.categories.map((category) => (
                      <span
                        key={category}
                        className="rounded-full border border-zinc-700 bg-[#181822] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Title & Description */}
                <h3 className="font-display text-lg font-semibold text-zinc-100 leading-snug">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                {/* Key Features & Contribution */}
                <div className="mt-4 rounded-xl border border-zinc-800/90 bg-[#181822]/70 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A78BFA] mb-1">
                    Key Features & Contribution
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-300">
                    {project.highlights}
                  </p>
                </div>
              </div>

              {/* Tech Stack Pills & GitHub Link */}
              <div className="mt-5 pt-4 border-t border-zinc-800/80">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-[#181822] px-2 py-1 text-[11px] font-medium text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-4 py-2.5 text-sm font-semibold text-[#A78BFA] transition-all hover:bg-[#8B5CF6] hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                  View on GitHub
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
