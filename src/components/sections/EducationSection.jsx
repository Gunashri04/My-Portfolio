import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import { EDUCATION } from '../../data/profileData';

/**
 * Education section displaying academic qualifications, institutions,
 * study durations, and results in a responsive card grid.
 */
export default function EducationSection() {
  return (
    <section id="education" className="border-t border-zinc-800/70 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Education"
          title="Academic background"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {EDUCATION.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#121218] p-6 transition-colors hover:border-[#8B5CF6]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <span className="rounded-full border border-zinc-700 bg-[#181822] px-3 py-1 text-xs font-medium text-zinc-300">
                    {item.duration}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-zinc-100 leading-snug">
                  {item.qualification}
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {item.institution}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-800/80">
                <span className="inline-block rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1 text-xs font-medium text-[#A78BFA]">
                  {item.result}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
