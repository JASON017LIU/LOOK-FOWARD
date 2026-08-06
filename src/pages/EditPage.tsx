import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Upload, MessageSquare, Image, FileText, ChevronRight, Heart, X, Plus, ChevronDown, Sparkles } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSkillStore, CreateSkillData } from '@/store/skillStore';
import { useTranslation } from 'react-i18next';

type Step = 'info' | 'upload' | 'recall' | 'preview';

export default function EditPage() {
  const { id } = useParams<{ id: string }>();
  const [currentStep, setCurrentStep] = useState<Step>('info');
  const [formData, setFormData] = useState<CreateSkillData>({
    name: '',
    basicInfo: '',
    emotionProfile: '',
    profession: '',
    personality: '',
    birthDate: '',
    deathDate: '',
    relationship: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState<{ id: string; type: string; name: string; content: string }[]>([]);
  const [previewData, setPreviewData] = useState<{ memory: string; language: string } | null>(null);
  const [recallAnswers, setRecallAnswers] = useState<{ question: string; answer: string }[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string>('');
  const [modalContent, setModalContent] = useState('');
  const { currentSkill, fetchSkillById, updateSkill, isLoading } = useSkillStore();
  const { t } = useTranslation();
  
  const recallQuestions = [
    { question: t('create.question1'), hint: t('create.question1Hint'), category: 'deepest_memory' },
    { question: t('create.question2'), hint: t('create.question2Hint'), category: 'childhood' },
    { question: t('create.question3'), hint: t('create.question3Hint'), category: 'language_habit' },
    { question: t('create.question4'), hint: t('create.question4Hint'), category: 'influence' },
    { question: t('create.question5'), hint: t('create.question5Hint'), category: 'dream_regret' },
    { question: t('create.question6'), hint: t('create.question6Hint'), category: 'warm_moment' },
    { question: t('create.question7'), hint: t('create.question7Hint'), category: 'hobby_habit' },
    { question: t('create.question8'), hint: t('create.question8Hint'), category: 'unspoken_words' },
  ];
  const navigate = useNavigate();
  
  const fileInputRefs = {
    chatRecords: useRef<HTMLInputElement>(null),
    letters: useRef<HTMLInputElement>(null),
    photos: useRef<HTMLInputElement>(null),
    memories: useRef<HTMLInputElement>(null),
  };

  useEffect(() => {
    if (id) {
      fetchSkillById(id);
    }
  }, [id, fetchSkillById]);

  useEffect(() => {
    if (currentSkill) {
      setFormData({
        name: currentSkill.name || '',
        basicInfo: currentSkill.basicInfo || '',
        emotionProfile: currentSkill.emotionProfile || '',
        profession: currentSkill.profession || '',
        personality: currentSkill.personality || '',
        birthDate: currentSkill.birthDate || '',
        deathDate: currentSkill.deathDate || '',
        relationship: currentSkill.relationship || '',
      });
    }
  }, [currentSkill]);

  const handleInputChange = (field: keyof CreateSkillData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileSelect = async (type: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const content = await readFileContent(file);
      const newFile = {
        id: Date.now().toString(),
        type,
        name: file.name,
        content,
      };
      setUploadedFiles((prev) => [...prev, newFile]);
      
      if (type === 'chatRecords') {
        handleInputChange('chatRecords', (formData.chatRecords || '') + '\n\n' + content);
      } else if (type === 'letters') {
        handleInputChange('letters', (formData.letters || '') + '\n\n' + content);
      } else if (type === 'photos') {
        handleInputChange('photos', (formData.photos || '') + '\n\n' + `照片: ${file.name}`);
      } else if (type === 'memories') {
        handleInputChange('memories', (formData.memories || '') + '\n\n' + content);
      }
    } catch (err) {
      console.error('Failed to read file:', err);
    }
    
    event.target.value = '';
  };

  const readFileContent = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = reject;
      
      if (file.type.startsWith('image/')) {
        reader.readAsDataURL(file);
      } else {
        reader.readAsText(file);
      }
    });
  };

  const openTextInputModal = (type: string) => {
    setModalType(type);
    setModalContent('');
    setShowModal(true);
  };

  const handleModalSubmit = () => {
    if (!modalContent.trim()) {
      setShowModal(false);
      return;
    }
    
    const newFile = {
      id: Date.now().toString(),
      type: modalType,
      name: '手动输入',
      content: modalContent,
    };
    setUploadedFiles((prev) => [...prev, newFile]);
    
    if (modalType === 'chatRecords') {
      handleInputChange('chatRecords', (formData.chatRecords || '') + '\n\n' + modalContent);
    } else if (modalType === 'letters') {
      handleInputChange('letters', (formData.letters || '') + '\n\n' + modalContent);
    } else if (modalType === 'photos') {
      handleInputChange('photos', (formData.photos || '') + '\n\n' + modalContent);
    } else if (modalType === 'memories') {
      handleInputChange('memories', (formData.memories || '') + '\n\n' + modalContent);
    }
    
    setShowModal(false);
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleRecallAnswerChange = (index: number, answer: string) => {
    const updated = [...recallAnswers];
    if (answer.trim()) {
      updated[index] = {
        question: recallQuestions[index].question,
        answer,
      };
    } else {
      delete updated[index];
    }
    setRecallAnswers(updated.filter(Boolean));
  };

  const generatePreview = () => {
    const allContent = [formData.chatRecords, formData.letters, formData.memories, formData.photos].filter(Boolean).join('\n\n');
    
    const recallContent = recallAnswers.map((item) => `${item.question} ${item.answer}`).join('\n\n');
    
    const combinedContent = [allContent, recallContent].filter(Boolean).join('\n\n');
    
    const memoryLines = combinedContent.split('\n').filter((line) => line.length > 10).slice(0, 12);
    const languageLines = combinedContent.split('\n').filter((line) => line.length > 0).slice(0, 8);
    
    setPreviewData({
      memory: memoryLines.length > 0 ? memoryLines.join('\n- ') : t('create.memoryFragmentsPlaceholder'),
      language: languageLines.length > 0 ? languageLines.join('\n- ') : t('create.noLanguageFeatures'),
    });
    setCurrentStep('preview');
  };

  const handleSubmit = async () => {
    if (!formData.name || !id) return;
    
    const memoriesContent = recallAnswers.map((item) => `${item.question}：${item.answer}`).join('\n\n');
    
    const submitData = {
      ...formData,
      memories: (formData.memories || '') + '\n\n' + memoriesContent,
    };
    
    try {
      await updateSkill(id, submitData);
      navigate(`/skills/${id}`);
    } catch (err) {
      console.error('Failed to update skill:', err);
    }
  };

  const steps = [
    { key: 'info', label: t('create.step1') },
    { key: 'upload', label: t('create.step2') },
    { key: 'recall', label: t('create.step4') },
    { key: 'preview', label: t('edit.preview') },
  ];

  const getFileTypeName = (type: string) => {
    const map: Record<string, string> = {
      chatRecords: t('create.fileType.chatRecords'),
      letters: t('create.fileType.letters'),
      photos: t('create.fileType.photos'),
      memories: t('create.fileType.memories'),
    };
    return map[type] || type;
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
              {steps.map((step) => (
                <div key={step.key} className="flex items-center gap-2">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-sm transition-all duration-700 ${
                      currentStep === step.key
                        ? 'bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d]'
                        : 'bg-[#1a1a1a]/20 text-[#f5f5f0]/20 border border-[#2a2a2a]/30'
                    }`}
                  >
                    {steps.indexOf(step) + 1}
                  </div>
                  <span
                    className={`text-sm tracking-wider ${
                      currentStep === step.key ? 'text-[#c9a962]' : 'text-[#f5f5f0]/25'
                    }`}
                  >
                    {step.label}
                  </span>
                  {steps.indexOf(step) < steps.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-[#2a2a2a]/50 ml-2" />
                  )}
                </div>
              ))}
            </div>

            {currentStep === 'info' && (
              <div className="border border-[#2a2a2a]/30 p-10">
                <h2 className="font-serif text-3xl text-[#f5f5f0] mb-10">{t('edit.title')}</h2>
                
                <div className="space-y-8">
                  <div>
                    <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.name')} <span className="text-red-400">*</span></label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700 text-lg"
                      placeholder={t('create.namePlaceholder')}
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.relationship')}</label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700"
                      placeholder={t('create.relationshipPlaceholder')}
                      value={formData.relationship || ''}
                      onChange={(e) => handleInputChange('relationship', e.target.value)}
                    />
                  </div>

                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full flex items-center justify-between py-4 border border-[#2a2a2a]/30 hover:border-[#c9a962]/30 transition-all duration-700"
                  >
                    <span className="text-[#f5f5f0]/50 text-sm tracking-wider">{t('create.moreInfo')}</span>
                    <ChevronDown className={`w-5 h-5 text-[#f5f5f0]/30 transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>

                  {isExpanded && (
                    <div className="space-y-8 animate-fade-in">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.profession')}</label>
                          <input
                            type="text"
                            className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700"
                            placeholder={t('create.professionPlaceholder')}
                            value={formData.profession || ''}
                            onChange={(e) => handleInputChange('profession', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.personality')}</label>
                          <input
                            type="text"
                            className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700"
                            placeholder={t('create.personalityPlaceholder')}
                            value={formData.personality || ''}
                            onChange={(e) => handleInputChange('personality', e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.birthDate')}</label>
                          <input
                            type="date"
                            className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700"
                            value={formData.birthDate || ''}
                            onChange={(e) => handleInputChange('birthDate', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.deathDate')}</label>
                          <input
                            type="date"
                            className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700"
                            value={formData.deathDate || ''}
                            onChange={(e) => handleInputChange('deathDate', e.target.value)}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.basicInfo')}</label>
                        <textarea
                          className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700 resize-none h-28"
                          placeholder={t('create.basicInfoPlaceholder')}
                          value={formData.basicInfo}
                          onChange={(e) => handleInputChange('basicInfo', e.target.value)}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.emotionProfile')}</label>
                        <textarea
                          className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700 resize-none h-28"
                          placeholder={t('create.emotionProfilePlaceholder')}
                          value={formData.emotionProfile}
                          onChange={(e) => handleInputChange('emotionProfile', e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end mt-14">
                  <button
                    onClick={() => setCurrentStep('upload')}
                    disabled={!formData.name}
                    className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
                  >
                    {t('create.next')}
                  </button>
                </div>
              </div>
            )}

            {currentStep === 'upload' && (
              <div className="border border-[#2a2a2a]/30 p-10">
                <h2 className="font-serif text-3xl text-[#f5f5f0] mb-10">{t('create.step2')}</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  <div
                    className="border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 transition-all duration-700 cursor-pointer"
                    onClick={() => fileInputRefs.chatRecords.current?.click()}
                  >
                    <MessageSquare className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">{t('create.fileType.chatRecords')}</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">{t('create.fileHint.chatRecords')}</p>
                    <input
                      ref={fileInputRefs.chatRecords}
                      type="file"
                      accept=".txt,.json,.html"
                      className="hidden"
                      onChange={(e) => handleFileSelect('chatRecords', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); openTextInputModal('chatRecords'); }} className="mt-5 text-[#c9a962] text-xs tracking-wider hover:text-[#d4b87a] transition-colors flex items-center gap-2 mx-auto">
                      <Plus className="w-3 h-3" />
                      {t('create.orInput')}
                    </button>
                  </div>
                  
                  <div
                    className="border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 transition-all duration-700 cursor-pointer"
                    onClick={() => fileInputRefs.letters.current?.click()}
                  >
                    <FileText className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">{t('create.fileType.letters')}</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">{t('create.fileHint.letters')}</p>
                    <input
                      ref={fileInputRefs.letters}
                      type="file"
                      accept=".txt,.doc,.docx,.pdf"
                      className="hidden"
                      onChange={(e) => handleFileSelect('letters', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); openTextInputModal('letters'); }} className="mt-5 text-[#c9a962] text-xs tracking-wider hover:text-[#d4b87a] transition-colors flex items-center gap-2 mx-auto">
                      <Plus className="w-3 h-3" />
                      {t('create.orInput')}
                    </button>
                  </div>
                  
                  <div
                    className="border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 transition-all duration-700 cursor-pointer"
                    onClick={() => fileInputRefs.photos.current?.click()}
                  >
                    <Image className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">{t('create.fileType.photos')}</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">{t('create.fileHint.photos')}</p>
                    <input
                      ref={fileInputRefs.photos}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileSelect('photos', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); openTextInputModal('photos'); }} className="mt-5 text-[#c9a962] text-xs tracking-wider hover:text-[#d4b87a] transition-colors flex items-center gap-2 mx-auto">
                      <Plus className="w-3 h-3" />
                      {t('create.orDescribe')}
                    </button>
                  </div>
                  
                  <div
                    className="border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 transition-all duration-700 cursor-pointer"
                    onClick={() => fileInputRefs.memories.current?.click()}
                  >
                    <Upload className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">{t('create.fileType.memories')}</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">{t('create.fileHint.memories')}</p>
                    <input
                      ref={fileInputRefs.memories}
                      type="file"
                      accept=".txt,.mp3,.wav"
                      className="hidden"
                      onChange={(e) => handleFileSelect('memories', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); openTextInputModal('memories'); }} className="mt-5 text-[#c9a962] text-xs tracking-wider hover:text-[#d4b87a] transition-colors flex items-center gap-2 mx-auto">
                      <Plus className="w-3 h-3" />
                      {t('create.orInput')}
                    </button>
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mb-12">
                    <h3 className="text-[#f5f5f0]/30 text-sm mb-6 tracking-wider">{t('create.imported', { count: uploadedFiles.length })}</h3>
                    <div className="space-y-4">
                      {uploadedFiles.map((file) => (
                        <div key={file.id} className="flex items-center justify-between bg-[#1a1a1a]/20 px-6 py-5 border border-[#2a2a2a]/20">
                          <div className="flex items-center gap-4">
                            <span className="text-[#c9a962]/60 text-xs bg-[#2a2a2a]/30 px-4 py-2 tracking-wider">
                              {getFileTypeName(file.type)}
                            </span>
                            <span className="text-[#f5f5f0]/50 text-sm">
                              {file.name}
                            </span>
                          </div>
                          <button
                            onClick={() => removeFile(file.id)}
                            className="text-[#f5f5f0]/15 hover:text-red-400 text-sm transition-colors"
                          >
                            {t('create.delete')}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <button onClick={() => setCurrentStep('info')} className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                    {t('create.back')}
                  </button>
                  <div className="flex gap-4">
                    <button onClick={() => generatePreview()} className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                      {t('create.skipToPreview')}
                    </button>
                    <button onClick={() => setCurrentStep('recall')} className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700">
                      {t('create.aiQuestions')}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 'recall' && (
              <div className="border border-[#2a2a2a]/30 p-10">
                <div className="flex items-center justify-between mb-12">
                  <h2 className="font-serif text-3xl text-[#f5f5f0]">{t('create.aiQuestions')}</h2>
                  <span className="text-[#f5f5f0]/25 text-sm tracking-wider">
                    {t('create.recallTip')}
                  </span>
                </div>
                
                <div className="space-y-8">
                  {recallQuestions.map((item, index) => (
                    <div key={index} className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20">
                      <div className="flex items-start gap-6">
                        <div className="w-12 h-12 rounded-full bg-[#2a2a2a]/30 border border-[#c9a962]/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-[#c9a962]/60 text-sm font-medium">{index + 1}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-[#f5f5f0]/70 text-sm mb-3 leading-relaxed">{item.question}</p>
                          {item.hint && (
                            <div className="flex items-start gap-2 mb-5 pl-3 border-l-2 border-[#c9a962]/[0.08]">
                              <Sparkles className="w-3.5 h-3.5 text-[#c9a962]/35 shrink-0 mt-0.5" />
                              <p className="text-[#f5f5f0]/28 text-xs md:text-sm italic leading-relaxed">
                                {item.hint}
                              </p>
                            </div>
                          )}
                          <textarea
                            className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-3 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700 resize-none h-24"
                            placeholder={t('create.answerPlaceholder')}
                            value={recallAnswers[index]?.answer || ''}
                            onChange={(e) => handleRecallAnswerChange(index, e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between mt-14">
                  <button onClick={() => setCurrentStep('upload')} className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                    {t('create.back')}
                  </button>
                  <button
                    onClick={generatePreview}
                    className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700"
                  >
                    {t('edit.preview')}
                  </button>
                </div>
              </div>
            )}

            {currentStep === 'preview' && previewData && (
              <div className="border border-[#2a2a2a]/30 p-10">
                <h2 className="font-serif text-3xl text-[#f5f5f0] mb-10">{t('edit.preview')}</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20">
                    <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-6">
                      {t('create.memoryFragments')}
                    </h3>
                    <p className="text-[#f5f5f0]/60 text-sm leading-relaxed whitespace-pre-line">
                      {previewData.memory}
                    </p>
                  </div>
                  
                  <div className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20">
                    <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-6">
                      {t('create.languageFeatures')}
                    </h3>
                    <p className="text-[#f5f5f0]/60 text-sm leading-relaxed whitespace-pre-line">
                      {previewData.language}
                    </p>
                  </div>
                </div>

                <div className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20 mb-10">
                  <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-6">
                    {t('create.step1')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <p className="text-[#f5f5f0]/50">
                      <span className="text-[#f5f5f0]/70">{t('create.name')}：</span>
                      {formData.name}
                    </p>
                    {formData.relationship && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">{t('create.relationship')}：</span>
                        {formData.relationship}
                      </p>
                    )}
                    {formData.profession && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">{t('create.profession')}：</span>
                        {formData.profession}
                      </p>
                    )}
                    {formData.personality && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">{t('create.personality')}：</span>
                        {formData.personality}
                      </p>
                    )}
                    {formData.birthDate && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">{t('create.birthDate')}：</span>
                        {formData.birthDate}
                      </p>
                    )}
                    {formData.deathDate && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">{t('create.deathDate')}：</span>
                        {formData.deathDate}
                      </p>
                    )}
                    {formData.basicInfo && (
                      <p className="text-[#f5f5f0]/50 col-span-2">
                        <span className="text-[#f5f5f0]/70">{t('create.basicInfo')}：</span>
                        {formData.basicInfo}
                      </p>
                    )}
                    {formData.emotionProfile && (
                      <p className="text-[#f5f5f0]/50 col-span-2">
                        <span className="text-[#f5f5f0]/70">{t('create.emotionProfile')}：</span>
                        {formData.emotionProfile}
                      </p>
                    )}
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20 mb-10">
                    <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-6">
                      {t('create.uploadFiles')}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {uploadedFiles.map((file) => (
                        <span key={file.id} className="text-[#f5f5f0]/40 text-xs bg-[#2a2a2a]/30 px-4 py-2 tracking-wider">
                          {getFileTypeName(file.type)} - {file.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <button onClick={() => setCurrentStep('upload')} className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                    {t('create.back')}
                  </button>
                  <button onClick={handleSubmit} disabled={isLoading} className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700 disabled:opacity-40 disabled:cursor-not-allowed">
                    {isLoading ? t('edit.saving') : t('edit.save')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />

      {showModal && (
        <div className="fixed inset-0 bg-[#0d0d0d]/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a]/50 rounded-xl w-full max-w-lg p-8 animate-fade-in">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-serif text-2xl text-[#f5f5f0]">{t('create.fileType.' + modalType)}</h3>
              <button onClick={() => setShowModal(false)} className="text-[#f5f5f0]/30 hover:text-[#f5f5f0] transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <textarea
              className="w-full bg-[#0d0d0d] border border-[#2a2a2a]/50 rounded-lg text-[#f5f5f0] p-4 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700 resize-none h-48 mb-6"
              placeholder={t('create.answerPlaceholder')}
              value={modalContent}
              onChange={(e) => setModalContent(e.target.value)}
            />
            
            <div className="flex justify-end gap-4">
              <button onClick={() => setShowModal(false)} className="px-8 py-3 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                {t('create.cancel')}
              </button>
              <button onClick={handleModalSubmit} className="px-8 py-3 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700">
                {t('create.add')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
