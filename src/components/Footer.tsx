import { Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="py-16 border-t border-[#2a2a2a]/20 bg-[#0d0d0d]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-[#c9a962]/60" />
            <span className="font-serif text-lg text-[#f5f5f0]/50 tracking-wide">
              {t('footer.title')}
            </span>
          </div>
          <p className="text-[#f5f5f0]/25 text-sm text-center leading-relaxed max-w-md tracking-wide">
            {t('footer.description')}
          </p>
          <p className="text-[#f5f5f0]/15 text-xs tracking-wider">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
