import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, ArrowLeft, Trash2, Send, User, Briefcase, Calendar, Smile, MessageCircle, Edit3 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSkillStore } from '@/store/skillStore';
import { useTranslation } from 'react-i18next';

export default function SkillDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { currentSkill, fetchSkillById, deleteSkill, isLoading, error } = useSkillStore();
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    if (id) {
      fetchSkillById(id);
    }
  }, [id, fetchSkillById]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory, isTyping]);

  const handleSendMessage = async () => {
    if (!message.trim() || !currentSkill || isTyping) return;
    
    setChatHistory((prev) => [...prev, { role: 'user', content: message }]);
    setMessage('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillId: currentSkill.id,
          message,
        }),
      });

      const data = await response.json();
      setChatHistory((prev) => [...prev, { role: 'assistant', content: data.response }]);
    } catch (err) {
      console.error('Chat error:', err);
      setChatHistory((prev) => [...prev, { role: 'assistant', content: `${currentSkill.name}：网络有点波动，我收到了你的心意。` }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !currentSkill) return;
    if (confirm(t('detail.deleteConfirm', { name: currentSkill.name }))) {
      await deleteSkill(id);
      navigate('/skills');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full border border-[#c9a962]/20 flex items-center justify-center">
            <Heart className="w-8 h-8 text-[#c9a962]/60 animate-pulse" />
          </div>
          <p className="text-[#f5f5f0]/30 text-sm tracking-wider">正在唤醒记忆...</p>
        </div>
      </div>
    );
  }

  if (error || !currentSkill) {
    return (
      <div className="min-h-screen bg-[#0d0d0d]">
        <Header />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-6">
            <div className="max-w-md mx-auto text-center py-32">
              <div className="w-24 h-24 rounded-full bg-[#1a1a1a]/30 border border-[#2a2a2a] flex items-center justify-center mx-auto mb-8">
                <Heart className="w-12 h-12 text-[#3a3a3a]" />
              </div>
              <p className="text-[#f5f5f0]/50 mb-8 text-lg">{error || t('detail.notExist')}</p>
              <button 
                onClick={() => navigate('/skills')} 
                className="px-10 py-4 border border-[#c9a962] text-[#c9a962] hover:bg-[#c9a962] hover:text-[#0d0d0d] transition-all duration-500 tracking-wider"
              >
                {t('detail.backToList')}
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <Header />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-16">
              <button 
                onClick={() => navigate('/skills')} 
                className="group flex items-center gap-3 text-[#f5f5f0]/40 hover:text-[#c9a962] transition-all duration-500"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-500" />
                <span className="text-sm tracking-wider">{t('detail.back')}</span>
              </button>
              <div className="flex items-center gap-4">
                <Link 
                  to={`/skills/${currentSkill.id}/edit`} 
                  className="text-[#f5f5f0]/30 hover:text-[#c9a962] text-sm flex items-center gap-2 transition-all duration-500"
                >
                  <Edit3 className="w-4 h-4" />
                  <span className="tracking-wider">{t('skills.edit')}</span>
                </Link>
                <button 
                  onClick={handleDelete} 
                  className="text-[#f5f5f0]/15 hover:text-red-400 text-sm flex items-center gap-2 transition-all duration-500"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="tracking-wider">{t('detail.delete')}</span>
                </button>
              </div>
            </div>

            <div className="mb-16">
              <div className="flex items-start gap-8 mb-10">
                <div className="relative">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#242424] border border-[#c9a962]/20 flex items-center justify-center shadow-lg">
                    <Heart className="w-14 h-14 text-[#c9a962]/80" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#c9a962]/90 flex items-center justify-center shadow-[0_0_20px_rgba(201,169,98,0.3)]">
                    <span className="w-3 h-3 bg-[#0d0d0d] rounded-full" />
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="font-serif text-5xl text-[#f5f5f0] mb-4 leading-tight">
                    {currentSkill.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-6 text-sm">
                    {currentSkill.relationship && (
                      <span className="text-[#f5f5f0]/40 flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span className="tracking-wider">{currentSkill.relationship}</span>
                      </span>
                    )}
                    <span className="text-[#f5f5f0]/40 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span className="tracking-wider">{formatDate(currentSkill.createdAt)} {t('detail.created')}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {currentSkill.profession && (
                  <div className="bg-[#1a1a1a]/20 border border-[#2a2a2a]/50 p-5 transition-all duration-500 hover:border-[#c9a962]/20">
                    <Briefcase className="w-5 h-5 text-[#c9a962]/30 mb-3" />
                    <p className="text-[#f5f5f0]/20 text-xs tracking-wider mb-2">{t('detail.profession')}</p>
                    <p className="text-[#f5f5f0]/80 text-sm">{currentSkill.profession}</p>
                  </div>
                )}
                {currentSkill.personality && (
                  <div className="bg-[#1a1a1a]/20 border border-[#2a2a2a]/50 p-5 transition-all duration-500 hover:border-[#c9a962]/20">
                    <Smile className="w-5 h-5 text-[#c9a962]/30 mb-3" />
                    <p className="text-[#f5f5f0]/20 text-xs tracking-wider mb-2">{t('detail.personality')}</p>
                    <p className="text-[#f5f5f0]/80 text-sm">{currentSkill.personality}</p>
                  </div>
                )}
                {currentSkill.birthDate && (
                  <div className="bg-[#1a1a1a]/20 border border-[#2a2a2a]/50 p-5 transition-all duration-500 hover:border-[#c9a962]/20">
                    <Calendar className="w-5 h-5 text-[#c9a962]/30 mb-3" />
                    <p className="text-[#f5f5f0]/20 text-xs tracking-wider mb-2">{t('detail.birthDate')}</p>
                    <p className="text-[#f5f5f0]/80 text-sm">{formatDate(currentSkill.birthDate)}</p>
                  </div>
                )}
                {currentSkill.deathDate && (
                  <div className="bg-[#1a1a1a]/20 border border-[#2a2a2a]/50 p-5 transition-all duration-500 hover:border-[#c9a962]/20">
                    <Calendar className="w-5 h-5 text-[#c9a962]/30 mb-3" />
                    <p className="text-[#f5f5f0]/20 text-xs tracking-wider mb-2">{t('detail.deathDate')}</p>
                    <p className="text-[#f5f5f0]/80 text-sm">{formatDate(currentSkill.deathDate)}</p>
                  </div>
                )}
              </div>

              {(currentSkill.basicInfo || currentSkill.emotionProfile) && (
                <div className="grid md:grid-cols-2 gap-6">
                  {currentSkill.basicInfo && (
                    <div className="bg-[#1a1a1a]/10 border border-[#2a2a2a]/30 p-6">
                      <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-4">{t('detail.basicInfo')}</h3>
                      <p className="text-[#f5f5f0]/60 text-sm leading-relaxed">{currentSkill.basicInfo}</p>
                    </div>
                  )}
                  {currentSkill.emotionProfile && (
                    <div className="bg-[#1a1a1a]/10 border border-[#2a2a2a]/30 p-6">
                      <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-4">{t('detail.emotionProfile')}</h3>
                      <p className="text-[#f5f5f0]/60 text-sm leading-relaxed">{currentSkill.emotionProfile}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="bg-[#1a1a1a]/10 border border-[#2a2a2a]/30 rounded-xl overflow-hidden">
              <div className="flex items-center gap-4 px-6 py-5 border-b border-[#2a2a2a]/30">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0d0d0d] to-[#1a1a1a] border border-[#c9a962]/20 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-[#c9a962]/80" />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-[#f5f5f0]">{currentSkill.name}</h2>
                  <p className="text-[#f5f5f0]/25 text-xs flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-[#c9a962] rounded-full animate-pulse" />
                    <span className="tracking-wider">{t('detail.chatting')}</span>
                  </p>
                </div>
              </div>
              
              <div 
                ref={chatContainerRef}
                className="px-6 py-6 h-[50vh] overflow-y-auto space-y-8"
              >
                {chatHistory.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="w-24 h-24 rounded-full bg-[#1a1a1a]/30 border border-[#2a2a2a]/30 flex items-center justify-center mx-auto mb-8">
                      <MessageCircle className="w-12 h-12 text-[#3a3a3a]" />
                    </div>
                    <p className="text-[#f5f5f0]/30 text-sm mb-2 tracking-wider">{t('detail.startChat', { name: currentSkill.name })}</p>
                    <p className="text-[#f5f5f0]/15 text-xs">{t('detail.chatTip')}</p>
                  </div>
                ) : (
                  chatHistory.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className={`max-w-sm md:max-w-md ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                        {msg.role === 'assistant' && (
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0d0d0d] to-[#1a1a1a] border border-[#c9a962]/20 flex items-center justify-center">
                              <Heart className="w-4 h-4 text-[#c9a962]/80" />
                            </div>
                            <span className="text-[#f5f5f0]/40 text-xs tracking-wider">{currentSkill.name}</span>
                          </div>
                        )}
                        <div
                          className={`px-6 py-4 rounded-2xl ${
                            msg.role === 'user'
                              ? 'bg-gradient-to-br from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] shadow-lg'
                              : 'bg-[#1a1a1a]/50 text-[#f5f5f0]/80 border border-[#2a2a2a]/50'
                          }`}
                        >
                          <p className="text-sm leading-relaxed">{msg.content.replace(`${currentSkill.name}：`, '')}</p>
                        </div>
                        {msg.role === 'user' && (
                          <div className="flex items-center gap-3 mt-3 justify-end">
                            <span className="text-[#f5f5f0]/25 text-xs tracking-wider">{t('detail.you')}</span>
                            <div className="w-8 h-8 rounded-full bg-[#2a2a2a]/50 border border-[#3a3a3a]/50 flex items-center justify-center">
                              <User className="w-4 h-4 text-[#f5f5f0]/30" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="max-w-sm md:max-w-md">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0d0d0d] to-[#1a1a1a] border border-[#c9a962]/20 flex items-center justify-center">
                          <Heart className="w-4 h-4 text-[#c9a962]/80" />
                        </div>
                        <span className="text-[#f5f5f0]/40 text-xs tracking-wider">{currentSkill.name}</span>
                      </div>
                      <div className="bg-[#1a1a1a]/50 px-6 py-4 rounded-2xl border border-[#2a2a2a]/50">
                        <div className="flex gap-2">
                          <span className="w-2 h-2 bg-[#c9a962]/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-2 h-2 bg-[#c9a962]/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-2 h-2 bg-[#c9a962]/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="px-6 py-5 border-t border-[#2a2a2a]/30">
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      className="w-full bg-[#1a1a1a]/30 border border-[#2a2a2a]/50 rounded-xl px-6 py-4 text-[#f5f5f0] placeholder-[#f5f5f0]/15 focus:outline-none focus:border-[#c9a962]/50 focus:ring-1 focus:ring-[#c9a962]/20 transition-all duration-500"
                      placeholder={t('detail.chatPlaceholder', { name: currentSkill.name })}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                    />
                  </div>
                  <button
                    onClick={handleSendMessage}
                    disabled={!message.trim() || isTyping}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] flex items-center justify-center hover:shadow-lg hover:shadow-[#c9a962]/20 transition-all duration-500 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-16 text-center">
              <p className="text-[#f5f5f0]/15 text-xs tracking-wider italic">
                「本对话是AI模拟，旨在提供情感陪伴，无法替代真实的亲人」
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
