import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t('header.home'), path: '/home' },
    { label: t('header.create'), path: '/create' },
    { label: t('header.skills'), path: '/skills' },
    { label: t('about.navLadder'), path: '/home#pricing' },
    { label: t('about.nav'), path: '/about' },
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsLangMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled
          ? 'bg-[#0d0d0d]/95 backdrop-blur-md border-b border-[#2a2a2a]/20'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 border border-[#c9a962]/30 flex items-center justify-center transition-all duration-700 group-hover:border-[#c9a962]">
              <Heart className="w-5 h-5 text-[#c9a962]/80 group-hover:text-[#c9a962] transition-colors duration-700" />
            </div>
            <span className="font-serif text-xl text-[#f5f5f0]/80 tracking-wider">
              {t('header.title')}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-12">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-[#f5f5f0]/35 hover:text-[#c9a962] transition-all duration-700 text-sm tracking-[0.2em] uppercase relative ${
                  location.pathname === item.path ? 'text-[#c9a962]' : ''
                }`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <span className="absolute -bottom-2 left-0 w-full h-px bg-[#c9a962]" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                className="flex items-center gap-2 text-[#f5f5f0]/35 hover:text-[#c9a962] transition-all duration-700 text-sm tracking-wider"
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              >
                <Globe className="w-4 h-4" />
                <span>{i18n.language === 'zh' ? '中文' : 'EN'}</span>
              </button>
              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 bg-[#1a1a1a]/95 backdrop-blur-md border border-[#2a2a2a]/30 rounded-lg py-2 min-w-[100px]">
                  <button
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors duration-300 ${
                      i18n.language === 'zh' ? 'text-[#c9a962]' : 'text-[#f5f5f0]/50 hover:text-[#c9a962]'
                    }`}
                    onClick={() => changeLanguage('zh')}
                  >
                    中文
                  </button>
                  <button
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors duration-300 ${
                      i18n.language === 'en' ? 'text-[#c9a962]' : 'text-[#f5f5f0]/50 hover:text-[#c9a962]'
                    }`}
                    onClick={() => changeLanguage('en')}
                  >
                    English
                  </button>
                </div>
              )}
            </div>

            <button
              className="md:hidden text-[#f5f5f0]/50 p-2 hover:text-[#c9a962] transition-colors duration-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden py-8 border-t border-[#2a2a2a]/20">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block py-4 text-[#f5f5f0]/40 hover:text-[#c9a962] transition-colors duration-700 text-sm tracking-[0.2em] uppercase ${
                  location.pathname === item.path ? 'text-[#c9a962]' : ''
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-[#2a2a2a]/20">
              <button
                className="block w-full text-left py-4 text-[#f5f5f0]/40 hover:text-[#c9a962] transition-colors duration-700 text-sm tracking-[0.2em] uppercase flex items-center gap-2"
                onClick={() => {
                  changeLanguage(i18n.language === 'zh' ? 'en' : 'zh');
                }}
              >
                <Globe className="w-4 h-4" />
                {i18n.language === 'zh' ? 'English' : '中文'}
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
