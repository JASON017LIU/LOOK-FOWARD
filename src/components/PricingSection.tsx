import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles, CheckCircle2, Shield,
  Layers, Heart, BookMarked, Users, Gift, ArrowRight,
} from 'lucide-react';

export default function PricingSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const tiers = [
    {
      key: 'tier1',
      level: 1,
      icon: Heart,
      accent: 'from-[#8b8a89]/5 via-[#c9a962]/[0.015] to-transparent',
      ring: 'group-hover:border-[#c9a962]/10',
      nameClass: 'text-[#f5f5f0]/85',
      priceClass: 'text-[#f5f5f0]/90',
      ctaClass: 'border-[#2a2a2a]/50 text-[#f5f5f0]/65 hover:border-[#c9a962]/25 hover:text-[#c9a962] hover:bg-[#c9a962]/[0.04]',
      badge: null,
    },
    {
      key: 'tier2',
      level: 2,
      icon: BookMarked,
      accent: 'from-[#c9a962]/12 via-[#e8cd89]/[0.04] to-transparent',
      ring: 'border-[#c9a962]/30 md:-translate-y-4 group-hover:border-[#c9a962]/50 group-hover:-translate-y-5',
      nameClass: 'text-[#f5f5f0]',
      priceClass: 'text-[#e8cd89]',
      ctaClass: 'bg-gradient-to-br from-[#c9a962] via-[#d4b87a] to-[#b8934d] text-[#161410] hover:brightness-110 shadow-[0_10px_30px_-10px_rgba(201,169,98,0.55)]',
      badge: 'badge',
    },
    {
      key: 'tier3',
      level: 3,
      icon: Gift,
      accent: 'from-[#e89a62]/8 via-[#c9a962]/[0.025] to-transparent',
      ring: 'group-hover:border-[#c9a962]/25',
      nameClass: 'text-[#f5f5f0]/90',
      priceClass: 'text-[#f5f5f0]',
      ctaClass: 'border-[#c9a962]/20 text-[#c9a962]/85 hover:bg-[#c9a962]/[0.06] hover:border-[#c9a962]/40',
      badge: 'badge',
    },
  ];

  return (
    <section id="pricing" className="relative py-40 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0d0d0d 0%, #111113 50%, #0d0d0d 100%)' }}
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-3 px-5 py-1.5 border border-[#c9a962]/10 rounded-full bg-[#c9a962]/[0.02] mb-8">
            <Layers className="w-3.5 h-3.5 text-[#c9a962]/60" />
            <span className="text-[#c9a962] text-[11px] tracking-[0.45em] uppercase">
              {t('pricing.sectionLabel')}
            </span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#f5f5f0] mb-8 tracking-tight leading-[1.2]">
            {t('pricing.title')}
          </h2>

          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a962]/20" />
            <Shield className="w-4 h-4 text-[#c9a962]/30" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a962]/20" />
          </div>

          <p className="text-[#f5f5f0]/35 max-w-2xl mx-auto text-sm md:text-base leading-[2] tracking-wide whitespace-pre-line">
            {t('pricing.subtitle')}
          </p>

          <div className="mt-12 inline-flex items-center gap-4 px-6 py-3 border border-[#c9a962]/10 bg-[#c9a962]/[0.015]">
            <Shield className="w-4 h-4 text-[#c9a962]/55" />
            <p className="font-serif text-[#c9a962]/70 text-[13px] md:text-[14px] tracking-wide italic">
              {t('pricing.freeForeverGuarantee')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto mb-28">
          {tiers.map((tier) => {
            const info = t(`pricing.${tier.key}`, { returnObjects: true }) as any || {};
            const Icon = tier.icon;
            return (
              <div
                key={tier.key}
                className={`group relative border border-[#2a2a2a]/30 transition-all duration-700 ${tier.ring}`}
                style={{
                  background: `linear-gradient(160deg, ${tier.accent}) , #131315`,
                }}
              >
                {tier.badge && info.badge && (
                  <div className="absolute -top-px left-1/2 -translate-x-1/2 px-4 py-1.5 text-[10px] tracking-[0.3em] uppercase text-[#161410] font-medium"
                    style={{
                      background: tier.key === 'tier2'
                        ? 'linear-gradient(90deg, #c9a962, #e8cd89, #c9a962)'
                        : 'linear-gradient(90deg, #876235, #c9a962, #876235)',
                    }}
                  >
                    ✦ {info.badge} ✦
                  </div>
                )}

                <div className="p-8 md:p-10 lg:p-11 h-full flex flex-col">
                  <div className="mb-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 md:w-14 md:h-14 border border-[#2a2a2a]/50 flex items-center justify-center bg-[#1a1a1a]/40 group-hover:border-[#c9a962]/25 transition-all duration-700">
                        <Icon className="w-5 h-5 md:w-6 md:h-6 text-[#c9a962]/55 group-hover:text-[#c9a962] transition-all" />
                      </div>
                      <div>
                        <div className="text-[#c9a962]/45 text-[10px] tracking-[0.3em] uppercase mb-1.5">
                          {String(tier.level).padStart(2, '0')} · 阶梯
                        </div>
                        <h3 className={`font-serif text-2xl md:text-3xl tracking-wide ${tier.nameClass}`}>
                          {info.name}
                        </h3>
                      </div>
                    </div>
                    <p className="font-serif italic text-[#f5f5f0]/40 md:text-[15px] leading-[1.8]">
                      {info.tagline}
                    </p>
                  </div>

                  <div className="mb-8 pb-8 border-b border-[#2a2a2a]/25">
                    <div className="flex items-end gap-2 mb-2">
                      <span className={`font-serif text-5xl md:text-6xl tracking-tight ${tier.priceClass} leading-none`}>
                        {info.price}
                      </span>
                    </div>
                    <p className="text-[#f5f5f0]/30 text-[13px] tracking-wide">
                      {info.priceNote}
                    </p>
                  </div>

                  <div className="mb-8">
                    <p className="text-[#c9a962]/55 text-[11px] tracking-[0.25em] uppercase mb-5">
                      {info.includeLabel}
                    </p>
                    <ul className="space-y-3.5">
                      {(Array.isArray(info?.items) ? info.items : []).map((item: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-[#f5f5f0]/45 text-[14px] leading-[1.9] group-hover:text-[#f5f5f0]/60 transition-colors duration-700">
                          <CheckCircle2 className="w-4 h-4 text-[#c9a962]/55 shrink-0 mt-1 group-hover:text-[#c9a962]/85 transition-colors" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => navigate('/create')}
                    className={`mt-auto inline-flex items-center justify-center gap-3 w-full px-6 py-4 transition-all duration-700 tracking-[0.25em] text-[12px] ${tier.ctaClass}`}
                  >
                    <span>{info.choose}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="max-w-5xl mx-auto mb-28">
          <div className="relative p-10 md:p-14 lg:p-16 border border-[#c9a962]/15 overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(201,169,98,0.07) 0%, rgba(232,205,137,0.025) 40%, rgba(13,13,13,0.01) 100%), #131315',
            }}
          >
            <Users className="absolute top-10 right-10 w-16 h-16 text-[#c9a962]/10" />
            <div className="max-w-3xl">
              <div className="text-[#c9a962]/50 text-[11px] tracking-[0.4em] uppercase mb-4">
                ✦ ✦ ✦ 特别 · 家族传承 ✦ ✦ ✦
              </div>
              <h3 className="font-serif text-3xl md:text-4xl text-[#f5f5f0] mb-4 tracking-wide">
                {t('pricing.family.title')}
              </h3>
              <p className="font-serif italic text-[#f5f5f0]/50 text-[15px] md:text-lg leading-[2] mb-8">
                {t('pricing.family.subtitle')}
              </p>
              <div className="text-4xl md:text-5xl font-serif text-[#e8cd89] mb-10 tracking-tight">
                {t('pricing.family.price')}
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {(t('pricing.family.items', { returnObjects: true, defaultValue: [] }) as string[] || []).map((it, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#f5f5f0]/55 text-[14px] leading-[1.9]">
                    <Sparkles className="w-4 h-4 text-[#c9a962]/60 shrink-0 mt-1" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate('/create')}
                className="inline-flex items-center gap-3 px-7 py-4 border border-[#c9a962]/30 bg-[#c9a962]/[0.08] hover:bg-[#c9a962]/[0.15] hover:border-[#c9a962]/50 text-[#e8cd89] tracking-[0.25em] text-[12px] transition-all duration-700"
              >
                {t('pricing.family.choose')}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="font-serif text-2xl md:text-3xl text-[#f5f5f0]/85 mb-10 tracking-wide">
            — {t('pricing.philosophy.title')} —
          </h3>
          <div className="space-y-5">
            {(['line1', 'line2', 'line3', 'line4'] as const).map((k) => (
              <p key={k} className="font-serif italic text-[#f5f5f0]/45 md:text-[15px] leading-[2.2]">
                {t(`pricing.philosophy.${k}`)}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
