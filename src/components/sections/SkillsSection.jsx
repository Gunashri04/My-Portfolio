import { motion } from 'motion/react';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import { SKILL_CATEGORIES } from '../../data/skillsData';

const CATEGORY_ICONS = {
  'programming-languages': Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  'data-analytics': BarChart3,
  'ai-ml': BrainCircuit,
  tools: Wrench,
};

/**
 * Technical Skills section displaying all 7 categories in clean,
 * bordered cards with skill pill badges (no percentage bars).
 */
export default function SkillsSection() {
  return (
    <section id="skills" className="border-t border-zinc-800/70 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Technical Skills"
          title="Tools & technologies I work with"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="rounded-2xl border border-zinc-800 bg-[#121218] p-6 transition-colors hover:border-[#8B5CF6]/45"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-zinc-100">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-800 bg-[#181822] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#8B5CF6]/40 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
