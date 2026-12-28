/**
 * Reusable section heading with a small uppercase purple label above the title.
 * Keeps section typography consistent across Home and Projects pages.
 */
export default function SectionHeader({ label, title, subtitle, align = 'left' }) {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-10 md:mb-12 ${alignmentClass}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B5CF6] mb-3">
        {label}
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-zinc-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
