import { Link } from 'react-router-dom';
import { ArrowDown, Sparkles, Quote, Heart, MessageCircle, Feather, HandCoins, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';

export default function HeroSection() {
  const { t } = useTranslation();
  
  const scrollToFeatures = () => {
    const features = document.getElementById('features');
    features?.scrollIntoView({ behavior: 'smooth' });
  };

  const stats = [
    { number: '10,000+', label: t('hero.stats.memories'), icon: Heart },
    { number: '25,000+', label: t('hero.stats.reunions'), icon: MessageCircle },
    { number: '500K+', label: t('hero.stats.words'), icon: Feather },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d0d0d]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/5 w-[700px] h-[700px] bg-[#c9a962]/[0.03] rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-1/4 right-1/5 w-[500px] h-[500px] bg-[#8b7355]/[0.04] rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#c9a962]/[0.015] rounded-full blur-3xl" />
        
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(201,169,98,0.8) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10 py-20">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-14">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c9a962]/20 to-[#c9a962]/40" />
            <div className="flex items-center gap-3 px-6 py-2 border border-[#c9a962]/10 rounded-full bg-[#c9a962]/[0.02]">
              <Sparkles className="w-4 h-4 text-[#c9a962]/60" />
              <span className="text-[#c9a962]/80 text-[11px] tracking-[0.4em] uppercase">{t('hero.tagline')}</span>
              <Sparkles className="w-4 h-4 text-[#c9a962]/60" />
            </div>
            <div className="w-20 h-px bg-gradient-to-l from-transparent via-[#c9a962]/20 to-[#c9a962]/40" />
          </div>

          <div className="mb-16 space-y-10 md:space-y-12">

            <div className="flex items-center justify-center gap-5 mb-2">
              <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-[#c9a962]/15 to-[#c9a962]/35" />
              <div className="flex items-center gap-3 px-5 sm:px-8 py-2 border border-[#c9a962]/[0.08] bg-[#c9a962]/[0.015]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9a962]/60" />
                <span className="font-serif text-[15px] sm:text-xl md:text-2xl tracking-[0.5em] sm:tracking-[0.55em] uppercase text-[#c9a962]/70">
                  {t('hero.onward')}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9a962]/60" />
              </div>
              <div className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent via-[#c9a962]/15 to-[#c9a962]/35" />
            </div>

            <h1 className="font-serif text-[44px] sm:text-6xl md:text-7xl lg:text-[88px] text-[#f5f5f0] leading-[1.02] tracking-[-0.01em] md:tracking-[-0.015em]">
              <span className="block md:inline">{t('hero.title')}</span>
              <span
                className="inline-block whitespace-nowrap ml-0 md:ml-4 bg-gradient-to-br from-[#e8cd89] via-[#d4b87a] to-[#b8934d] bg-clip-text text-transparent"
                style={{ filter: 'drop-shadow(0 2px 18px rgba(201,169,98,0.22))' }}
              >
                {t('hero.titleHighlight')}
              </span>
            </h1>

            <div className="flex items-center justify-center gap-6 -mt-1">
              <div className="h-px w-20 sm:w-36 bg-gradient-to-r from-transparent via-[#c9a962]/[0.16] to-transparent" />
              <div className="flex items-center gap-4">
                <span className="block w-[3px] h-[3px] rotate-45 bg-[#c9a962]/45" />
                <Sparkles className="w-3 h-3 text-[#c9a962]/55" />
                <span className="block w-[3px] h-[3px] rotate-45 bg-[#c9a962]/45" />
              </div>
              <div className="h-px w-20 sm:w-36 bg-gradient-to-l from-transparent via-[#c9a962]/[0.16] to-transparent" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#f5f5f0]/50 leading-[1.08] tracking-tight">
              <span className="block md:inline">{t('hero.titleLine2')}</span>
              <span
                className="inline-block whitespace-nowrap ml-0 md:ml-3 bg-gradient-to-br from-[#f5f5f0]/55 via-[#c9a962]/75 to-[#f5f5f0]/45 bg-clip-text text-transparent"
                style={{ filter: 'drop-shadow(0 1px 10px rgba(201,169,98,0.12))' }}
              >
                {t('hero.titleHighlight2')}
              </span>
            </h2>
          </div>

          <div className="max-w-2xl mx-auto mb-18 space-y-5">
            <p className="text-[#f5f5f0]/45 text-base md:text-lg leading-[2] tracking-wide">
              {t('hero.description')}
            </p>
            <p className="text-[#f5f5f0]/30 text-sm md:text-base leading-[2] tracking-wide">
              {t('hero.description2')}
            </p>
          </div>

          <div className="flex items-start justify-center gap-8 mb-20 text-left max-w-2xl mx-auto px-4">
            <Quote className="w-10 h-10 text-[#c9a962]/15 shrink-0 mt-1" />
            <div className="space-y-2">
              <p className="font-serif italic text-[#f5f5f0]/40 text-base md:text-lg leading-relaxed">
                {i18n?.language === 'zh' 
                  ? '「那些来不及说出口的话，那些还没讲完的故事——我们都替你收好了。」'
                  : '「The words left unspoken, the stories left untold — we keep them safe, for you.」'}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-28">
            <Link 
              to="/create" 
              className="group relative px-12 py-5 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#c9a962] via-[#d4b87a] to-[#c9a962] bg-[length:200%_100%] group-hover:bg-[length:100%_100%] transition-all duration-1000" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-2xl shadow-[#c9a962]/20" />
              <span className="relative z-10 text-[#0d0d0d] font-medium tracking-[0.2em] text-sm">{t('hero.cta')}</span>
            </Link>
            <button 
              onClick={scrollToFeatures} 
              className="group flex items-center gap-3 px-10 py-5 border border-[#2a2a2a]/60 hover:border-[#c9a962]/30 bg-[#c9a962]/[0.01] hover:bg-[#c9a962]/[0.04] text-[#f5f5f0]/50 hover:text-[#c9a962]/90 transition-all duration-700 tracking-[0.2em] text-sm"
            >
              {t('hero.ctaSecondary')}
              <ArrowDown className="w-4 h-4 -rotate-90 group-hover:translate-x-1 transition-all duration-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-20">
            {stats.map((stat, i) => (
              <div 
                key={i}
                className="group relative p-8 border border-[#2a2a2a]/30 bg-gradient-to-b from-[#1a1a1a]/20 to-transparent hover:border-[#c9a962]/15 hover:from-[#c9a962]/[0.03] transition-all duration-700"
              >
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/0 group-hover:via-[#c9a962]/30 to-transparent transition-all duration-1000" />
                
                <stat.icon className="w-5 h-5 text-[#c9a962]/40 mb-4 mx-auto group-hover:text-[#c9a962]/70 group-hover:scale-110 transition-all duration-500" />
                <div className="font-serif text-3xl md:text-4xl text-[#f5f5f0]/90 mb-2 tracking-tight">
                  {stat.number}
                </div>
                <div className="text-[#f5f5f0]/30 text-xs tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 max-w-3xl mx-auto">
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 px-6 py-3.5 border border-[#c9a962]/10 bg-[#c9a962]/[0.015] hover:border-[#c9a962]/25 hover:bg-[#c9a962]/[0.04] transition-all duration-700"
            >
              <HandCoins className="w-4 h-4 text-[#c9a962]/60 group-hover:text-[#c9a962] transition-colors" />
              <span className="text-[#c9a962]/75 text-[12px] tracking-[0.25em] group-hover:text-[#c9a962] transition-colors whitespace-nowrap">
                {i18n?.language === 'zh' ? '每年 9% 营收 · 捐殡葬公益' : '9% of revenue · donated yearly'}
              </span>
            </Link>
            <Link
              to="/home#pricing"
              className="group inline-flex items-center gap-3 px-6 py-3.5 border border-[#2a2a2a]/40 hover:border-[#c9a962]/20 hover:bg-[#c9a962]/[0.02] transition-all duration-700"
            >
              <Shield className="w-4 h-4 text-[#f5f5f0]/35 group-hover:text-[#c9a962]/70 transition-colors" />
              <span className="text-[#f5f5f0]/45 text-[12px] tracking-[0.25em] group-hover:text-[#f5f5f0]/75 transition-colors whitespace-nowrap">
                {i18n?.language === 'zh' ? '初见永久免费 · 永远可以说话' : 'First Glimpse · Free forever'}
              </span>
            </Link>
          </div>
        </div>

        <div className="flex justify-center mt-32">
          <button
            onClick={scrollToFeatures}
            className="group flex flex-col items-center gap-3 text-[#f5f5f0]/15 hover:text-[#c9a962]/50 transition-all duration-700"
          >
            <span className="text-[10px] tracking-[0.5em] uppercase opacity-50 group-hover:opacity-100 transition-opacity">
              {i18n?.language === 'zh' ? '继续往下' : 'Scroll Down'}
            </span>
            <ArrowDown className="w-5 h-5 animate-[bounce_2s_infinite] group-hover:animate-none" />
          </button>
        </div>
      </div>
    </section>
  );
}
