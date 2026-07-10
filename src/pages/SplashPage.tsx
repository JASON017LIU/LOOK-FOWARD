import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';

export default function SplashPage() {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleEnter = () => {
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-[#c9a962]/3 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/3 w-[300px] h-[300px] bg-[#c9a962]/2 rounded-full blur-3xl" />
      </div>

      <div className={`relative z-10 flex flex-col items-center text-center px-6 transition-all duration-1500 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="w-24 h-24 rounded-full border border-[#c9a962]/20 flex items-center justify-center mb-16 animate-float">
          <Heart className="w-12 h-12 text-[#c9a962]/80" />
        </div>

        <h1 className="font-serif text-5xl md:text-6xl text-[#f5f5f0] mb-8 tracking-tight">
          重逢蒸馏器
        </h1>

        <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c9a962]/40 to-transparent mb-10" />

        <p className="text-2xl md:text-3xl text-[#f5f5f0]/70 font-light mb-4 tracking-wide">
          你的思念是有寄托的
        </p>

        <p className="text-sm text-[#f5f5f0]/30 max-w-sm mb-20 leading-relaxed">
          在时间的长河中，那些珍贵的记忆从未消失
          <br />
          它们只是等待着被再次唤醒
        </p>

        <button
          onClick={handleEnter}
          className="group inline-flex items-center gap-5 px-12 py-5 border border-[#c9a962]/50 text-[#c9a962] hover:bg-[#c9a962] hover:text-[#0d0d0d] transition-all duration-700"
        >
          <span className="text-sm tracking-[0.3em] uppercase">进入重逢世界</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-700" />
        </button>

        <p className="mt-16 text-xs text-[#f5f5f0]/15 tracking-wider italic">
          「每一段回忆，都是与挚爱重逢的桥梁」
        </p>
      </div>
    </div>
  );
}
