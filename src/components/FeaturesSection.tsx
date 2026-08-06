import { MessageSquare, Clock, Lock, HeartHandshake, Sparkles, Bookmark } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function FeaturesSection() {
  const { t } = useTranslation();
  
  const features = [
    {
      icon: MessageSquare,
      tag: t('features.feature1.tag'),
      title: t('features.feature1.title'),
      description: t('features.feature1.description'),
      scene: t('features.feature1.scene'),
    },
    {
      icon: Clock,
      tag: t('features.feature2.tag'),
      title: t('features.feature2.title'),
      description: t('features.feature2.description'),
      scene: t('features.feature2.scene'),
    },
    {
      icon: Lock,
      tag: t('features.feature3.tag'),
      title: t('features.feature3.title'),
      description: t('features.feature3.description'),
      scene: t('features.feature3.scene'),
    },
    {
      icon: HeartHandshake,
      tag: t('features.feature4.tag'),
      title: t('features.feature4.title'),
      description: t('features.feature4.description'),
      scene: t('features.feature4.scene'),
    },
  ];

  return (
    <section id="features" className="relative py-40 bg-[#0d0d0d] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-20 right-1/4 w-px h-40 bg-gradient-to-b from-transparent via-[#c9a962]/20 to-transparent" />
        <div className="absolute bottom-40 left-1/4 w-px h-60 bg-gradient-to-b from-transparent via-[#c9a962]/15 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-28 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-3 px-5 py-1.5 border border-[#c9a962]/10 rounded-full bg-[#c9a962]/[0.02] mb-8">
            <Sparkles className="w-3.5 h-3.5 text-[#c9a962]/60" />
            <span className="text-[#c9a962] text-[11px] tracking-[0.45em] uppercase">
              {t('features.sectionLabel')}
            </span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#f5f5f0] mb-8 tracking-tight leading-[1.2]">
            {t('features.title')}
          </h2>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a962]/20" />
            <span className="text-[#c9a962]/30 text-[10px] tracking-[0.4em]">◈</span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a962]/20" />
          </div>
          
          <p className="text-[#f5f5f0]/35 max-w-2xl mx-auto text-sm md:text-base leading-[2] tracking-wide">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-10 md:p-12 border border-[#2a2a2a]/30 bg-gradient-to-br from-[#1a1a1a]/[0.15] to-transparent hover:border-[#c9a962]/15 hover:from-[#c9a962]/[0.02] hover:to-[#1a1a1a]/[0.08] transition-all duration-1000"
            >
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/0 group-hover:via-[#c9a962]/25 to-transparent transition-all duration-1000" />
              <div className="absolute bottom-0 left-0 h-full w-px bg-gradient-to-b from-transparent via-[#c9a962]/0 group-hover:via-[#c9a962]/15 to-transparent transition-all duration-1000" />
              
              <div className="absolute top-8 right-8 font-serif text-7xl md:text-8xl text-[#c9a962]/[0.04] group-hover:text-[#c9a962]/[0.08] transition-all duration-700 leading-none">
                0{index + 1}
              </div>

              <div className="flex flex-col gap-8 relative">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="w-14 h-14 md:w-16 md:h-16 border border-[#2a2a2a]/50 flex items-center justify-center bg-[#1a1a1a]/20 group-hover:border-[#c9a962]/25 group-hover:bg-[#c9a962]/[0.04] transition-all duration-700">
                    <feature.icon className="w-6 h-6 md:w-7 md:h-7 text-[#f5f5f0]/25 group-hover:text-[#c9a962] transition-all duration-700 group-hover:scale-110" />
                  </div>
                  
                  <div className="px-3.5 py-1 border border-[#c9a962]/10 bg-[#c9a962]/[0.025]">
                    <span className="text-[#c9a962]/80 text-[10px] md:text-[11px] tracking-[0.2em] uppercase whitespace-nowrap">
                      {feature.tag}
                    </span>
                  </div>
                </div>

                <div className="space-y-5">
                  <h3 className="font-serif text-2xl md:text-3xl text-[#f5f5f0]/90 tracking-wide group-hover:text-[#f5f5f0] transition-colors duration-500">
                    {feature.title}
                  </h3>
                  
                  <p className="text-[#f5f5f0]/30 text-sm md:text-[15px] leading-[2] tracking-wide group-hover:text-[#f5f5f0]/45 transition-colors duration-700">
                    {feature.description}
                  </p>
                </div>

                <div className="pt-4 mt-2 border-t border-[#2a2a2a]/20 group-hover:border-[#c9a962]/10 transition-colors duration-700">
                  <div className="flex items-start gap-3">
                    <Bookmark className="w-4 h-4 text-[#c9a962]/30 shrink-0 mt-1" />
                    <p className="font-serif italic text-[#f5f5f0]/35 text-sm md:text-[14px] leading-relaxed group-hover:text-[#c9a962]/60 transition-colors duration-700">
                      {feature.scene}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-6 mt-28 max-w-xl mx-auto">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#c9a962]/15" />
          <HeartHandshake className="w-5 h-5 text-[#c9a962]/25" />
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#c9a962]/15" />
        </div>
      </div>
    </section>
  );
}
