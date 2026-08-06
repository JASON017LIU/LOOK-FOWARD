import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, Heart, ChevronDown, ChevronUp, Quote, Sparkles, User } from 'lucide-react';

export default function StoriesSection() {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState<number | null>(null);

  const stories = [
    {
      tag: t('stories.story1.tag'),
      name: t('stories.story1.name'),
      excerpt: t('stories.story1.excerpt'),
      full: t('stories.story1.full'),
      accent: 'from-[#c9a962]/5 via-[#e8cd89]/[0.02] to-transparent',
    },
    {
      tag: t('stories.story2.tag'),
      name: t('stories.story2.name'),
      excerpt: t('stories.story2.excerpt'),
      full: t('stories.story2.full'),
      accent: 'from-[#a8c962]/5 via-[#d4e889]/[0.02] to-transparent',
    },
    {
      tag: t('stories.story3.tag'),
      name: t('stories.story3.name'),
      excerpt: t('stories.story3.excerpt'),
      full: t('stories.story3.full'),
      accent: 'from-[#c9a9e8]/5 via-[#e8c4d9]/[0.02] to-transparent',
    },
    {
      tag: t('stories.story4.tag'),
      name: t('stories.story4.name'),
      excerpt: t('stories.story4.excerpt'),
      full: t('stories.story4.full'),
      accent: 'from-[#e89a62]/5 via-[#e8b389]/[0.02] to-transparent',
    },
  ];

  return (
    <section id="stories" className="relative py-40 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0d0d0d 0%, #111215 50%, #0d0d0d 100%)' }}
    >
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-20 left-1/4 w-px h-60 bg-gradient-to-b from-transparent via-[#c9a962]/10 to-transparent" />
        <div className="absolute bottom-40 right-1/4 w-px h-80 bg-gradient-to-b from-transparent via-[#c9a962]/15 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-28 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-3 px-5 py-1.5 border border-[#c9a962]/10 rounded-full bg-[#c9a962]/[0.02] mb-8">
            <Heart className="w-3.5 h-3.5 text-[#c9a962]/60" />
            <span className="text-[#c9a962] text-[11px] tracking-[0.45em] uppercase">
              {t('stories.sectionLabel')}
            </span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#f5f5f0] mb-8 tracking-tight leading-[1.2]">
            {t('stories.title')}
          </h2>

          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a962]/20" />
            <Quote className="w-4 h-4 text-[#c9a962]/30" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a962]/20" />
          </div>

          <p className="text-[#f5f5f0]/35 max-w-2xl mx-auto text-sm md:text-base leading-[2] tracking-wide">
            {t('stories.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {stories.map((story, i) => {
            const isOpen = expanded === i;
            return (
              <article
                key={i}
                className={`group relative border border-[#2a2a2a]/30 transition-all duration-1000 overflow-hidden
                  ${isOpen ? 'md:col-span-2 border-[#c9a962]/20' : ''}
                `}
                style={{
                  background: `linear-gradient(135deg, ${story.accent}) , #141416`,
                }}
              >
                <div className={`relative p-8 md:p-10 lg:p-12 ${isOpen ? 'md:p-14 lg:p-16' : ''}`}>
                  <div className="absolute top-0 right-0 opacity-[0.03]">
                    <Quote className="w-32 h-32 md:w-40 md:h-40 text-[#c9a962] -rotate-6 translate-x-10 -translate-y-6" />
                  </div>

                  <div className="relative">
                    <div className="flex flex-wrap items-center gap-4 mb-7">
                      <div className="w-11 h-11 border border-[#2a2a2a]/50 rounded-full flex items-center justify-center bg-[#1a1a1a]/40">
                        <User className="w-4 h-4 md:w-5 md:h-5 text-[#c9a962]/45" />
                      </div>
                      <div>
                        <div className="text-[#c9a962]/65 text-[11px] tracking-[0.3em] uppercase mb-1">
                          {story.tag}
                        </div>
                        <h3 className="font-serif text-xl md:text-2xl text-[#f5f5f0]/90 tracking-wide">
                          {story.name}
                        </h3>
                      </div>
                    </div>

                    <p className={`font-serif italic text-[#f5f5f0]/55 text-[15px] md:text-lg leading-[2] transition-all duration-700
                      ${isOpen ? 'text-[#f5f5f0]/75 text-lg md:text-xl' : ''}
                    `}>
                      {story.excerpt}
                    </p>

                    {isOpen && (
                      <div className="mt-8 space-y-5 animate-page-turn">
                        <div className="flex items-center gap-4 w-full">
                          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#c9a962]/20 to-transparent" />
                          <Sparkles className="w-4 h-4 text-[#c9a962]/40" />
                          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#c9a962]/20 to-transparent" />
                        </div>
                        {String(story.full || '').split('\n\n').filter(Boolean).map((p, idx) => (
                        <p key={idx} className="font-serif text-[#f5f5f0]/65 text-[15px] md:text-base leading-[2.2] tracking-wide">
                          {p}
                        </p>
                      ))}
                      </div>
                    )}

                    <button
                      onClick={() => setExpanded(isOpen ? null : i)}
                      className="group/btn mt-8 inline-flex items-center gap-2 px-4 py-2 border border-[#c9a962]/15 bg-[#c9a962]/[0.02] hover:border-[#c9a962]/35 hover:bg-[#c9a962]/[0.06] transition-all duration-500"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#c9a962]/55 group-hover/btn:text-[#c9a962] transition-colors" />
                      <span className="text-[#c9a962]/75 text-[12px] tracking-[0.2em] group-hover/btn:text-[#c9a962] transition-colors">
                        {isOpen ? t('stories.collapse') : t('stories.readMore')}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5 text-[#c9a962]/55 group-hover/btn:text-[#c9a962] transition-colors" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-[#c9a962]/55 group-hover/btn:text-[#c9a962] transition-colors" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
