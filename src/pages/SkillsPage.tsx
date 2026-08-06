import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Clock, Trash2, Edit3, X } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSkillStore } from '@/store/skillStore';
import { useTranslation } from 'react-i18next';

export default function SkillsPage() {
  const { skills, fetchSkills, deleteSkill, isLoading, error } = useSkillStore();
  const { t } = useTranslation();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [skillToDelete, setSkillToDelete] = useState<string | null>(null);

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

  const handleDeleteModal = (id: string) => {
    setSkillToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (skillToDelete) {
      deleteSkill(skillToDelete);
      setShowDeleteModal(false);
      setSkillToDelete(null);
    }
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
                <h1 className="font-serif text-5xl text-[#f5f5f0] mb-4 tracking-tight">{t('skills.title')}</h1>
                <p className="text-[#f5f5f0]/30 text-sm tracking-wider">
                  {t('skills.subtitle')}
                </p>
              </div>
              <Link
                to="/create"
                className="group px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700"
              >
                {t('skills.create')}
              </Link>
            </div>

            {isLoading && (
              <div className="flex items-center justify-center py-32">
                <div className="flex flex-col items-center gap-6">
                  <div className="w-16 h-16 rounded-full border border-[#c9a962]/20 flex items-center justify-center">
                    <Heart className="w-8 h-8 text-[#c9a962]/60 animate-pulse" />
                  </div>
                  <p className="text-[#f5f5f0]/30 text-sm tracking-wider">{t('skills.loading')}</p>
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
                  {t('skills.retry')}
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
                      {t('skills.empty')}
                    </p>
                    <p className="text-[#f5f5f0]/25 text-sm mb-10 tracking-wider">
                      {t('skills.emptyDescription')}
                    </p>
                    <Link
                      to="/create"
                      className="px-12 py-5 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.2em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700"
                    >
                      {t('skills.create')}
                    </Link>
                  </div>
                ) : (
                  skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="group p-8 border border-[#2a2a2a]/30 hover:border-[#c9a962]/20 transition-all duration-700"
                    >
                      <div className="flex items-center gap-8">
                        <Link
                          to={`/skills/${skill.id}`}
                          className="flex-1 flex items-center gap-8"
                        >
                          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#242424] border border-[#2a2a2a]/50 flex items-center justify-center flex-shrink-0 group-hover:border-[#c9a962]/30 transition-all duration-700">
                            <Heart className="w-10 h-10 text-[#f5f5f0]/20 group-hover:text-[#c9a962]/80 transition-all duration-700" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-serif text-2xl text-[#f5f5f0] mb-3 group-hover:text-[#c9a962] transition-all duration-700">
                              {skill.name}
                            </h3>
                            <p className="text-[#f5f5f0]/25 text-sm mb-4 line-clamp-2">
                              {skill.description || t('skills.noDescription')}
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
                        </Link>
                        <div className="flex items-center gap-3 pl-4 border-l border-[#2a2a2a]/30">
                          <Link
                            to={`/skills/${skill.id}/edit`}
                            className="w-10 h-10 border border-[#2a2a2a]/30 flex items-center justify-center text-[#f5f5f0]/20 hover:text-[#c9a962] hover:border-[#c9a962]/30 transition-all duration-700"
                            title={t('skills.edit')}
                          >
                            <Edit3 className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDeleteModal(skill.id)}
                            className="w-10 h-10 border border-[#2a2a2a]/30 flex items-center justify-center text-[#f5f5f0]/20 hover:text-red-400 hover:border-red-400/30 transition-all duration-700"
                            title={t('skills.delete')}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />

      {showDeleteModal && (
        <div className="fixed inset-0 bg-[#0d0d0d]/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a]/50 rounded-xl w-full max-w-md p-8 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-2xl text-[#f5f5f0]">{t('skills.delete')}</h3>
              <button onClick={() => setShowDeleteModal(false)} className="text-[#f5f5f0]/30 hover:text-[#f5f5f0] transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="text-[#f5f5f0]/50 mb-8">{t('skills.deleteConfirm')}</p>

            <div className="flex justify-end gap-4">
              <button onClick={() => setShowDeleteModal(false)} className="px-8 py-3 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                {t('create.cancel')}
              </button>
              <button onClick={confirmDelete} className="px-8 py-3 bg-red-500/20 border border-red-500/50 text-red-400 hover:bg-red-500/30 transition-all duration-700 tracking-wider">
                {t('skills.confirmDelete')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
