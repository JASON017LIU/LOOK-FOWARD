import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight, Sparkles, Feather } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';

export default function SplashPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSubtitle2, setShowSubtitle2] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    const t1 = setTimeout(() => setIsVisible(true), 300);
    const t2 = setTimeout(() => setShowSubtitle2(true), 1600);
    const t3 = setTimeout(() => setShowButton(true), 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const handleEnter = () => {
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 -left-20 w-[600px] h-[600px] bg-[#c9a962]/[0.028] rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute bottom-1/4 -right-10 w-[450px] h-[450px] bg-[#8b7355]/[0.035] rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s', animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#c9a962]/[0.012] rounded-full blur-3xl" />
        
        <div className="absolute inset-0 opacity-[0.022]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(201,169,98,1) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <Sparkles
            key={i}
            className="absolute w-1 h-1 text-[#c9a962]/[0.15] animate-[twinkle_3s_infinite]"
            style={{
              left: `${8 + (i * 6) % 85}%`,
              top: `${10 + ((i * 13) % 80)}%`,
              animationDelay: `${i * 0.25}s`,
              animationDuration: `${3 + (i % 4)}s`,
            }}
          />
        ))}
      </div>

      <div className={`relative z-10 flex flex-col items-center text-center px-6 transition-all duration-1500 ease-out delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="relative mb-16">
          <div className="absolute -inset-6 rounded-full bg-[#c9a962]/[0.05] blur-2xl animate-pulse" style={{ animationDuration: '6s' }} />
          <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full border border-[#c9a962]/20 flex items-center justify-center animate-float bg-gradient-to-br from-[#c9a962]/[0.03] to-transparent">
            <div className="absolute inset-1.5 rounded-full border border-[#c9a962]/10" />
            <Heart className="w-11 h-11 md:w-13 md:h-13 text-[#c9a962]/75" fill="rgba(201,169,98,0.15)" />
          </div>
          
          <Feather className="absolute -top-2 -right-4 w-4 h-4 text-[#c9a962]/35 animate-[float_5s_ease-in-out_infinite]" />
          <Feather className="absolute -bottom-1 -left-6 w-3 h-3 text-[#c9a962]/25 animate-[float_6s_ease-in-out_infinite]" style={{ animationDelay: '1s' }} />
        </div>

        <div className="mb-10 flex items-center gap-5">
          <div className="w-14 md:w-20 h-px bg-gradient-to-r from-transparent via-[#c9a962]/25 to-[#c9a962]/50" />
          <Sparkles className="w-4 h-4 text-[#c9a962]/50" />
          <div className="w-14 md:w-20 h-px bg-gradient-to-l from-transparent via-[#c9a962]/25 to-[#c9a962]/50" />
        </div>

        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#f5f5f0] mb-9 tracking-tight leading-tight">
          {t('splash.title')}
        </h1>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a962]/40 to-transparent mb-12" />

        <div className="space-y-5 mb-16 max-w-xl">
          <p className="text-2xl md:text-3xl lg:text-[2.5rem] text-[#f5f5f0]/65 font-light tracking-wide leading-snug">
            {t('splash.subtitle')}
          </p>
          
          <p className={`text-lg md:text-xl text-[#c9a962]/50 font-light tracking-[0.1em] transition-all duration-1000 ease-out ${showSubtitle2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            {t('splash.subtitle2')}
          </p>
        </div>

        <div className="max-w-md space-y-5 mb-24">
          <p className="text-sm md:text-base text-[#f5f5f0]/28 leading-[2.2] tracking-wide">
            {t('splash.description')}
          </p>
          <p className="text-xs md:text-sm text-[#c9a962]/40 italic font-light leading-relaxed">
            {t('splash.description2')}
          </p>
        </div>

        <button
          onClick={handleEnter}
          className={`group inline-flex items-center gap-5 px-12 py-5 border border-[#c9a962]/45 hover:bg-[#c9a962] hover:text-[#0d0d0d] text-[#c9a962] transition-all duration-900 ease-out ${showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="text-sm md:text-[15px] tracking-[0.3em] uppercase">{t('splash.enter')}</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-700 ease-out" />
        </button>

        <div className="mt-24 space-y-5 max-w-lg">
          <div className="flex items-center justify-center gap-4">
            <div className="w-8 h-px bg-[#c9a962]/15" />
            <span className="text-[#c9a962]/20 text-[10px] tracking-[0.5em]">◈ ◈ ◈</span>
            <div className="w-8 h-px bg-[#c9a962]/15" />
          </div>
          
          <div className="space-y-3 font-serif italic">
            <p className="text-xs md:text-sm text-[#f5f5f0]/14 tracking-wider">
              「{t('splash.poemLine1')}」
            </p>
            <p className="text-xs md:text-sm text-[#f5f5f0]/20 tracking-wider">
              「{t('splash.poemLine2')}」
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
