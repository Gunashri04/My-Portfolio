import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Mail, MapPin } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import { PERSONAL_INFO } from '../../data/profileData';

/**
 * About Me section featuring profile photograph, professional bio,
 * and key profile summary cards.
 */
export default function AboutSection() {
  const quickFacts = [
    {
      icon: GraduationCap,
      label: 'Degree',
      value: 'B.Tech – Information Technology',
      subValue: '(Jeppiaar Engineering College)',
      badge: 'CGPA: 8.5 / 10',
    },
    {
      icon: Briefcase,
      label: 'Goal',
      value: 'Seeking entry-level Software Developer opportunities',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: PERSONAL_INFO.location,
    },
    {
      icon: Mail,
      label: 'Email',
      value: PERSONAL_INFO.email,
    },
  ];

  return (
    <section id="about" className="border-t border-zinc-800/70 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="About Me"
          title="Building reliable, user-focused software"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid gap-8 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Column: Circular Profile Photo & Tagline */}
          <div className="lg:col-span-4 flex flex-col items-center lg:pt-4">
            <div className="relative h-72 w-72 sm:h-84 sm:w-84">
              <div
                className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#8B5CF6]/25 via-[#8B5CF6]/10 to-transparent blur-xl"
                aria-hidden="true"
              />
              <div className="relative h-full w-full rounded-full border-2 border-[#8B5CF6]/40 bg-[#121218] p-1.5 shadow-xl">
                <div className="h-full w-full overflow-hidden rounded-full bg-[#FEFEFE]">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={`${PERSONAL_INFO.name} portrait`}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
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

          {/* Right Column: Intro Paragraph & Quick Facts */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div className="w-full rounded-2xl border border-zinc-800 bg-[#121218] p-6 md:p-8">
              <p className="text-base leading-relaxed text-zinc-300">
                {PERSONAL_INFO.bio}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {quickFacts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-zinc-800 bg-[#121218] p-5 transition-colors hover:border-[#8B5CF6]/40"
                  >
                    <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#A78BFA] mb-1.5">
                      <Icon className="h-4 w-4 text-[#8B5CF6]" />
                      {fact.label}
                    </div>
                    <p className="text-sm text-zinc-200 leading-relaxed">{fact.value}</p>
                    {fact.subValue && (
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {fact.subValue}
                      </p>
                    )}
                    {fact.badge && (
                      <span className="mt-2.5 inline-block rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2.5 py-0.5 text-xs font-medium text-[#A78BFA]">
                        {fact.badge}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
