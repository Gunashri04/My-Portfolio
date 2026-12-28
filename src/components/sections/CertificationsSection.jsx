import { motion } from 'motion/react';
import { Award, Trophy } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import {
  ACHIEVEMENTS_AND_PARTICIPATION,
  CERTIFICATIONS_AND_COURSES,
} from '../../data/profileData';

/**
 * Reusable card group displaying either Certifications & Courses
 * or Achievements & Participation in a consistent dark-bordered container.
 */
function CredentialGroupCard({ icon: Icon, title, items, detailKey, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay }}
      className="rounded-2xl border border-zinc-800 bg-[#121218] p-6 md:p-7"
    >
      {/* Group Card Header */}
      <div className="flex items-center gap-3 border-b border-zinc-800/80 pb-4 mb-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA]">
          <Icon className="h-4 w-4" />
        </span>
        <h3 className="font-display text-lg font-semibold text-zinc-100">
          {title}
        </h3>
      </div>

      {/* Group Items List */}
      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-800/90 bg-[#181822]/75 px-4 py-3 transition-colors hover:border-[#8B5CF6]/45"
          >
            <span className="text-sm font-medium text-zinc-100">
              {item.title}
            </span>
            <span className="text-xs font-medium text-[#A78BFA]">
              {item[detailKey]}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/**
 * Certifications & Achievements section.
 * Aligns Certifications & Courses alongside Achievements & Participation.
 */
export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-t border-zinc-800/70 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Certifications & Achievements"
          title="Courses, certifications & participation"
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          <CredentialGroupCard
            icon={Award}
            title="Certifications & Courses"
            items={CERTIFICATIONS_AND_COURSES}
            detailKey="organization"
          />

          <CredentialGroupCard
            icon={Trophy}
            title="Achievements & Participation"
            items={ACHIEVEMENTS_AND_PARTICIPATION}
            detailKey="detail"
            delay={0.08}
          />
        </div>
      </div>
    </section>
  );
}
