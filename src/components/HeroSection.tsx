import { Link } from 'react-router-dom';
import { ArrowDown, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const scrollToFeatures = () => {
    const features = document.getElementById('features');
    features?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d0d0d]">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#c9a962]/3 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#c9a962]/2 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#c9a962]/1 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a962]/30" />
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#c9a962]/50" />
              <span className="text-[#c9a962] text-xs tracking-[0.4em] uppercase">Digital Reunion</span>
              <Sparkles className="w-4 h-4 text-[#c9a962]/50" />
            </div>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a962]/30" />
          </div>

          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-[#f5f5f0] leading-none mb-10 tracking-tight">
            让思念
            <br />
            <span className="text-[#c9a962]">有处安放</span>
          </h1>

          <p className="text-[#f5f5f0]/35 text-lg md:text-xl max-w-2xl mx-auto mb-16 leading-relaxed tracking-wide">
            通过分析您与已故亲友的过往对话，提取记忆碎片与语言DNA，
            <br className="hidden md:block" />
            让逝去的亲人以另一种形式继续陪伴。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/create" 
              className="group px-12 py-5 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.2em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700"
            >
              <span className="relative">开始重逢</span>
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#0d0d0d] group-hover:w-full transition-all duration-700" />
            </Link>
            <button 
              onClick={scrollToFeatures} 
              className="px-12 py-5 border border-[#2a2a2a] text-[#f5f5f0]/50 hover:border-[#c9a962]/50 hover:text-[#c9a962] transition-all duration-700 tracking-[0.2em]"
            >
              了解更多
            </button>
          </div>
        </div>

        <button
          onClick={scrollToFeatures}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 text-[#f5f5f0]/15 hover:text-[#c9a962]/50 transition-all duration-700 group"
        >
          <ArrowDown className="w-6 h-6 animate-bounce group-hover:animate-none" />
        </button>
      </div>
    </section>
  );
}
