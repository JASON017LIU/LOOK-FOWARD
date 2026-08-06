import { User, Upload, Layers, Eye, Sparkles, ArrowRight, Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';

export default function ProcessSection() {
  const { t } = useTranslation();
  
  const steps = [
    {
      icon: User,
      step: '01',
      tag: t('process.step1.tag'),
      title: t('process.step1.title'),
      description: t('process.step1.description'),
      hint: t('process.step1.hint'),
    },
    {
      icon: Upload,
      step: '02',
      tag: t('process.step2.tag'),
      title: t('process.step2.title'),
      description: t('process.step2.description'),
      hint: t('process.step2.hint'),
    },
    {
      icon: Layers,
      step: '03',
      tag: t('process.step3.tag'),
      title: t('process.step3.title'),
      description: t('process.step3.description'),
      hint: t('process.step3.hint'),
    },
    {
      icon: Eye,
      step: '04',
      tag: t('process.step4.tag'),
      title: t('process.step4.title'),
      description: t('process.step4.description'),
      hint: t('process.step4.hint'),
    },
  ];

  const connectorText = i18n?.language === 'zh' 
    ? '→ 接着 → 然后 → 最后'
    : '→ then → and then → finally';

  return (
    <section className="relative py-40 bg-[#0d0d0d] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/[0.06] to-transparent" />
        <div className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/[0.04] to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-28 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-3 px-5 py-1.5 border border-[#c9a962]/10 rounded-full bg-[#c9a962]/[0.02] mb-8">
            <Sparkles className="w-3.5 h-3.5 text-[#c9a962]/60" />
            <span className="text-[#c9a962] text-[11px] tracking-[0.45em] uppercase">
              {t('process.sectionLabel')}
            </span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#f5f5f0] mb-8 tracking-tight leading-[1.2]">
            {t('process.title')}
          </h2>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-20 h-px bg-gradient-to-r from-transparent to-[#c9a962]/20" />
            <Layers className="w-4 h-4 text-[#c9a962]/30" />
            <div className="w-20 h-px bg-gradient-to-l from-transparent to-[#c9a962]/20" />
          </div>
          
          <p className="text-[#f5f5f0]/35 max-w-2xl mx-auto text-sm md:text-base leading-[2] tracking-wide">
            {t('process.subtitle')}
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="hidden xl:block absolute top-[140px] left-0 right-0">
            <div className="h-px bg-gradient-to-r from-transparent via-[#2a2a2a]/50 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className="group relative"
              >
                <div className="relative flex flex-col items-start">
                  <div className="relative w-full flex items-center justify-center xl:justify-start mb-10">
                    <div className="relative">
                      <div className="absolute -inset-4 rounded-full bg-[#c9a962]/0 group-hover:bg-[#c9a962]/[0.03] blur-xl transition-all duration-1000" />
                      
                      <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-[#1a1a1a]/30 border border-[#2a2a2a]/50 flex items-center justify-center group-hover:border-[#c9a962]/20 group-hover:bg-[#c9a962]/[0.04] transition-all duration-700">
                        <div className="absolute inset-1 rounded-full border border-[#2a2a2a]/20 group-hover:border-[#c9a962]/10 transition-all duration-700" />
                        <step.icon className="w-10 h-10 md:w-11 md:h-11 text-[#f5f5f0]/25 group-hover:text-[#c9a962] transition-all duration-700 group-hover:scale-110" />
                      </div>
                      
                      <span className="absolute -top-4 -right-2 md:-right-4 font-serif text-6xl md:text-7xl text-[#c9a962]/[0.07] group-hover:text-[#c9a962]/[0.12] leading-none transition-all duration-700">
                        {step.step}
                      </span>
                    </div>
                    
                    {index < steps.length - 1 && (
                      <div className="hidden xl:flex absolute left-[calc(100%-16px)] top-1/2 -translate-y-1/2 items-center gap-2">
                        <div className="w-16 h-px bg-gradient-to-r from-[#2a2a2a]/40 to-[#2a2a2a]/10" />
                        <ArrowRight className="w-3.5 h-3.5 text-[#c9a962]/25 group-hover:text-[#c9a962]/50 transition-colors" />
                      </div>
                    )}
                  </div>

                  <div className="w-full space-y-6 xl:pl-4">
                    <div className="w-full text-center xl:text-left">
                      <span className="inline-block px-3 py-1 mb-3 border border-[#c9a962]/10 bg-[#c9a962]/[0.02]">
                        <span className="text-[#c9a962]/80 text-[10px] md:text-[11px] tracking-[0.2em] uppercase">
                          {step.tag}
                        </span>
                      </span>
                      
                      <h3 className="font-serif text-2xl md:text-3xl text-[#f5f5f0] mb-4 tracking-wide group-hover:text-[#f5f5f0]/95 transition transition-colors duration-500">
                        {step.title}
                      </h3>
                      
                      <p className="text-[#f5f5f0]/32 text-sm md:text-[15px] leading-[2] tracking-wide group-hover:text-[#f5f5f0]/40 transition-colors duration-700">
                        {step.description}
                      </p>
                    </div>

                    <div className="w-full flex items-start gap-3 pt-4 mt-2 border-t border-[#2a2a2a]/20 group-hover:border-[#c9a962]/10 transition-colors duration-700">
                      <Quote className="w-4 h-4 text-[#c9a962]/25 shrink-0 mt-0.5 transition-colors duration-700 group-hover:text-[#c9a962]/40" />
                      <p className="font-serif italic text-[#f5f5f0]/30 text-sm leading-relaxed group-hover:text-[#c9a962]/50 group-hover:text-[#c9a962]/55 transition transition-all duration-700 transition">
                        {step.hint}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 flex items-center justify-center">
          <div className="inline-flex flex-col items-center gap-4 p-8 border border-[#c9a962]/10 bg-gradient-to-b from-[#c9a962]/[0.02] to-transparent max-w-md">
            <div className="flex items-center gap-3 text-[#c9a962]/40 text-xs tracking-[0.3em] uppercase">
              <span className="w-8 h-px bg-[#c9a962]/20" />
              <span>
                {i18n?.language === 'zh' ? '这是一段旅程' : 'It is a journey'}
              </span>
              <span className="w-8 h-px bg-[#c9a962]/20" />
            </div>
            <p className="font-serif text-center text-[#f5f5f0]/35 text-sm md:text-base leading-relaxed italic transition-colors duration-700 hover:text-[#f5f5f0]/50">
              {i18n?.language === 'zh' 
                ? '「慢一点，没关系。每一个细节，都是你们共同走过的时光。」'
                : '「Take it slow. Every detail — is a moment the two of you shared.」'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
