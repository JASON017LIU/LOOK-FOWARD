import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';
import {
  Sparkles, Heart, Shield, FileCheck, Users, HandCoins, Mail, MessageCircle,
  BookOpen, Leaf, Gift, Eye,
} from 'lucide-react';

export default function AboutPage() {
  const { t } = useTranslation();

  const promises = [
    {
      icon: Eye,
      title: t('about.promise.p1Title'),
      content: t('about.promise.p1Content'),
      accent: 'from-[#c9a962]/8 via-transparent to-transparent',
    },
    {
      icon: HandCoins,
      title: t('about.promise.p2Title'),
      content: t('about.promise.p2Content'),
      accent: 'from-[#e8cd89]/8 via-transparent to-transparent',
    },
    {
      icon: Shield,
      title: t('about.promise.p3Title'),
      content: t('about.promise.p3Content'),
      accent: 'from-[#a8c962]/8 via-transparent to-transparent',
    },
    {
      icon: Leaf,
      title: t('about.promise.p4Title'),
      content: t('about.promise.p4Content'),
      accent: 'from-[#c9a9e8]/8 via-transparent to-transparent',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <Header />
      <main className="pt-20">
        <section className="relative py-32 overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse at top, rgba(201,169,98,0.08) 0%, rgba(13,13,13,0) 55%), linear-gradient(180deg, #0d0d0d 0%, #121316 100%)',
          }}
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-32 left-1/4 w-px h-80 bg-gradient-to-b from-transparent via-[#c9a962]/20 to-transparent" />
            <div className="absolute top-40 right-1/4 w-px h-96 bg-gradient-to-b from-transparent via-[#c9a962]/10 to-transparent" />
          </div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-3 px-5 py-1.5 border border-[#c9a962]/10 rounded-full bg-[#c9a962]/[0.02] mb-10">
                <BookOpen className="w-3.5 h-3.5 text-[#c9a962]/60" />
                <span className="text-[#c9a962] text-[11px] tracking-[0.45em] uppercase">
                  {t('about.sectionLabel')}
                </span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#f5f5f0] mb-10 tracking-tight leading-[1.1]">
                {t('about.title')}
              </h1>
              <div className="flex items-center justify-center gap-4 mb-10">
                <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a962]/25" />
                <Heart className="w-5 h-5 text-[#c9a962]/40" />
                <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a962]/25" />
              </div>
              <p className="font-serif italic text-[#f5f5f0]/55 text-xl md:text-2xl leading-[2] max-w-2xl mx-auto">
                {t('about.subtitle')}
              </p>
            </div>
          </div>
        </section>

        <section className="relative py-28">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-16">
              <Sparkles className="w-6 h-6 text-[#c9a962]/40 mx-auto mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl text-[#f5f5f0] tracking-wide">
                {t('about.origin.title')}
              </h2>
            </div>
            <div className="relative p-10 md:p-14 lg:p-16 border border-[#c9a962]/12"
              style={{
                background: 'linear-gradient(135deg, rgba(201,169,98,0.06), rgba(180,130,55,0.015) 40%, #121316)',
              }}
            >
              <div className="absolute -top-10 left-10 md:left-14 opacity-30">
                <QuoteBlock />
              </div>
              <div className="space-y-6 pt-4">
                {String(t('about.origin.content') || '').split('\n\n').filter(Boolean).map((p, i) => (
                  <p key={i} className="font-serif text-[#f5f5f0]/60 text-[16px] md:text-lg leading-[2.2] tracking-wide">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-28"
          style={{ background: 'linear-gradient(180deg, #0d0d0d 0%, #111114 50%, #0d0d0d 100%)' }}
        >
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-20 max-w-2xl mx-auto">
              <Shield className="w-6 h-6 text-[#c9a962]/40 mx-auto mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl text-[#f5f5f0] tracking-wide">
                {t('about.promise.title')}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {promises.map((p, i) => (
                <div
                  key={i}
                  className="group relative p-8 md:p-10 border border-[#2a2a2a]/30 hover:border-[#c9a962]/20 transition-all duration-1000 overflow-hidden"
                  style={{ background: `linear-gradient(140deg, ${p.accent}), #131315` }}
                >
                  <div className="absolute top-6 right-8 font-serif text-7xl text-[#c9a962]/[0.03] group-hover:text-[#c9a962]/[0.07] transition-all duration-700">
                    0{i + 1}
                  </div>
                  <div className="relative">
                    <div className="w-14 h-14 border border-[#2a2a2a]/50 flex items-center justify-center bg-[#1a1a1a]/30 mb-7 group-hover:border-[#c9a962]/25 transition-all duration-700">
                      <p.icon className="w-6 h-6 text-[#c9a962]/60 group-hover:text-[#c9a962] transition-all" />
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl text-[#f5f5f0]/90 tracking-wide mb-5">
                      {p.title}
                    </h3>
                    <p className="font-serif text-[#f5f5f0]/45 text-[15px] leading-[2.1] group-hover:text-[#f5f5f0]/60 transition-colors duration-700">
                      {p.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-28">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-16">
              <Users className="w-6 h-6 text-[#c9a962]/40 mx-auto mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl text-[#f5f5f0] tracking-wide mb-5">
                {t('about.team.title')}
              </h2>
            </div>
            <div className="relative p-10 md:p-14 border border-[#2a2a2a]/30 bg-[#121316]/[0.6]">
              <div className="space-y-6">
                {String(t('about.team.content') || '').split('\n\n').filter(Boolean).map((p, i) => (
                  <p key={i} className="font-serif text-[#f5f5f0]/55 text-[16px] leading-[2.2]">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-28"
          style={{ background: 'linear-gradient(180deg, #0d0d0d 0%, #111114 50%, #0d0d0d 100%)' }}
        >
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-16">
              <FileCheck className="w-6 h-6 text-[#c9a962]/40 mx-auto mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl text-[#f5f5f0] tracking-wide mb-5">
                {t('about.pricingExplain.title')}
              </h2>
            </div>
            <div className="relative p-10 md:p-14 border border-[#c9a962]/10"
              style={{
                background:
                  'linear-gradient(135deg, rgba(201,169,98,0.05), rgba(232,205,137,0.015) 40%, #131315)',
              }}
            >
              <div className="space-y-6">
                {String(t('about.pricingExplain.content') || '').split('\n\n').filter(Boolean).map((p, i) => (
                  <p key={i} className="font-serif text-[#f5f5f0]/55 text-[16px] leading-[2.2]">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-28">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-16">
              <Mail className="w-6 h-6 text-[#c9a962]/40 mx-auto mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl text-[#f5f5f0] tracking-wide mb-5">
                {t('about.contact.title')}
              </h2>
              <p className="font-serif italic text-[#f5f5f0]/45 text-lg max-w-2xl mx-auto leading-[2]">
                {t('about.contact.content')}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ContactCard
                icon={Mail}
                label="Email"
                value={t('about.contact.email')}
                href={`mailto:${t('about.contact.email')}`}
              />
              <ContactCard
                icon={MessageCircle}
                label="WeChat"
                value={t('about.contact.wechat')}
              />
              <ContactCard
                icon={Gift}
                label="公益监督"
                value={t('about.contact.donation')}
              />
            </div>

            <div className="mt-24 text-center">
              <div className="inline-flex items-center justify-center gap-4 px-8 py-5 border border-[#c9a962]/10 bg-[#c9a962]/[0.02]">
                <Heart className="w-5 h-5 text-[#c9a962]/45" />
                <p className="font-serif italic text-[#c9a962]/75 text-lg md:text-xl tracking-wide">
                  {t('about.signature')}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function QuoteBlock() {
  return (
    <svg width="80" height="64" viewBox="0 0 80 64" fill="none" className="text-[#c9a962]/15">
      <path
        d="M20 52 C 10 48 4 40 4 28 C 4 16 12 8 22 6 L 24 10 C 17 12 13 17 13 24 C 13 26 13 28 14 30 C 18 24 25 20 34 20 L 34 44 L 32 52 C 28 52 24 54 20 52 Z
           M 56 52 C 46 48 40 40 40 28 C 40 16 48 8 58 6 L 60 10 C 53 12 49 17 49 24 C 49 26 49 28 50 30 C 54 24 61 20 70 20 L 70 44 L 68 52 C 64 52 60 54 56 52 Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ContactCard({ icon: Icon, label, value, href }: {
  icon: any;
  label: string;
  value: string;
  href?: string;
}) {
  const Wrapper: any = href ? 'a' : 'div';
  return (
    <Wrapper
      {...(href ? { href } : {})}
      className="group relative p-8 border border-[#2a2a2a]/30 bg-[#131315] hover:border-[#c9a962]/25 transition-all duration-700 block"
    >
      <div className="w-12 h-12 border border-[#2a2a2a]/50 flex items-center justify-center bg-[#1a1a1a]/30 mb-6 group-hover:border-[#c9a962]/30 transition-all">
        <Icon className="w-5 h-5 text-[#c9a962]/55 group-hover:text-[#c9a962] transition-colors" />
      </div>
      <div className="text-[#c9a962]/55 text-[11px] tracking-[0.3em] uppercase mb-3">
        {label}
      </div>
      <p className="font-serif text-[#f5f5f0]/60 text-[15px] leading-[1.7] group-hover:text-[#f5f5f0]/85 transition-colors break-all">
        {value}
      </p>
    </Wrapper>
  );
}
