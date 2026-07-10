import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Clock, Loader2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSkillStore } from '@/store/skillStore';

export default function SkillsPage() {
  const { skills, fetchSkills, isLoading, error } = useSkillStore();

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-20 gap-8">
              <div>
                <span className="text-[#c9a962] text-xs tracking-[0.4em] uppercase mb-6 block">
                  Reunion List
                </span>
                <h1 className="font-serif text-5xl text-[#f5f5f0] mb-4 tracking-tight">重逢列表</h1>
                <p className="text-[#f5f5f0]/30 text-sm tracking-wider">
                  与逝去亲友的数字重逢
                </p>
              </div>
              <Link 
                to="/create" 
                className="group px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700"
              >
                创建新重逢
              </Link>
            </div>

            {isLoading && (
              <div className="flex items-center justify-center py-32">
                <div className="flex flex-col items-center gap-6">
                  <div className="w-16 h-16 rounded-full border border-[#c9a962]/20 flex items-center justify-center">
                    <Heart className="w-8 h-8 text-[#c9a962]/60 animate-pulse" />
                  </div>
                  <p className="text-[#f5f5f0]/30 text-sm tracking-wider">正在加载...</p>
                </div>
              </div>
            )}

            {error && (
              <div className="text-center py-32">
                <div className="w-24 h-24 rounded-full bg-[#1a1a1a]/30 border border-[#2a2a2a]/30 flex items-center justify-center mx-auto mb-10">
                  <Heart className="w-12 h-12 text-[#3a3a3a]" />
                </div>
                <p className="text-[#f5f5f0]/50 mb-10 text-lg">{error}</p>
                <button 
                  onClick={() => fetchSkills()} 
                  className="px-10 py-4 border border-[#c9a962] text-[#c9a962] hover:bg-[#c9a962] hover:text-[#0d0d0d] transition-all duration-700 tracking-wider"
                >
                  重试
                </button>
              </div>
            )}

            {!isLoading && !error && (
              <div className="space-y-6">
                {skills.length === 0 ? (
                  <div className="text-center py-32">
                    <div className="w-28 h-28 rounded-full bg-[#1a1a1a]/20 border border-[#2a2a2a]/30 flex items-center justify-center mx-auto mb-12">
                      <Heart className="w-14 h-14 text-[#3a3a3a]" />
                    </div>
                    <p className="text-[#f5f5f0]/35 text-lg mb-10 tracking-wider">
                      还没有创建任何重逢
                    </p>
                    <Link 
                      to="/create" 
                      className="px-12 py-5 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.2em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700"
                    >
                      开始第一次重逢
                    </Link>
                  </div>
                ) : (
                  skills.map((skill, index) => (
                    <Link
                      key={skill.id}
                      to={`/skills/${skill.id}`}
                      className="group p-8 border border-[#2a2a2a]/30 hover:border-[#c9a962]/20 transition-all duration-700"
                    >
                      <div className="flex items-center gap-8">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#242424] border border-[#2a2a2a]/50 flex items-center justify-center flex-shrink-0 group-hover:border-[#c9a962]/30 transition-all duration-700">
                          <Heart className="w-10 h-10 text-[#f5f5f0]/20 group-hover:text-[#c9a962]/80 transition-all duration-700" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-serif text-2xl text-[#f5f5f0] mb-3 group-hover:text-[#c9a962] transition-all duration-700">
                            {skill.name}
                          </h3>
                          <p className="text-[#f5f5f0]/25 text-sm mb-4 line-clamp-2">
                            {skill.description}
                          </p>
                          <div className="flex items-center gap-6 text-[#f5f5f0]/15 text-xs tracking-wider">
                            <span className="flex items-center gap-2">
                              <Clock className="w-3 h-3" />
                              {formatDate(skill.createdAt)}
                            </span>
                          </div>
                        </div>
                        <div className="w-10 h-10 border border-[#2a2a2a]/30 flex items-center justify-center group-hover:border-[#c9a962]/30 transition-all duration-700">
                          <span className="text-[#f5f5f0]/20 group-hover:text-[#c9a962] text-lg transition-all duration-700">→</span>
                        </div>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
