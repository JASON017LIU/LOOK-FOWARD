import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, MessageSquare, Image, FileText, ChevronRight, Heart } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSkillStore, CreateSkillData } from '@/store/skillStore';

type Step = 'info' | 'upload' | 'recall' | 'preview';

export default function CreatePage() {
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
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const { createSkill, isLoading } = useSkillStore();
  
  const recallQuestions = [
    { question: '印象最深的一件事是什么？', category: 'deepest_memory' },
    { question: '小时候最喜欢做什么？', category: 'childhood' },
    { question: '最常说的一句话是什么？', category: 'language_habit' },
    { question: '最大的梦想或遗憾是什么？', category: 'dream_regret' },
    { question: '你们之间最温暖的一个瞬间是？', category: 'warm_moment' },
    { question: '有什么特别的爱好或习惯？', category: 'hobby_habit' },
    { question: '您最想对TA说但还没来得及说的话是？', category: 'unspoken_words' },
  ];
  const navigate = useNavigate();
  
  const fileInputRefs = {
    chatRecords: useRef<HTMLInputElement>(null),
    letters: useRef<HTMLInputElement>(null),
    photos: useRef<HTMLInputElement>(null),
    memories: useRef<HTMLInputElement>(null),
  };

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

  const handleTextInput = (type: string) => {
    const content = prompt('请输入内容：');
    if (content) {
      const newFile = {
        id: Date.now().toString(),
        type,
        name: '手动输入',
        content,
      };
      setUploadedFiles((prev) => [...prev, newFile]);
      
      if (type === 'chatRecords') {
        handleInputChange('chatRecords', (formData.chatRecords || '') + '\n\n' + content);
      } else if (type === 'letters') {
        handleInputChange('letters', (formData.letters || '') + '\n\n' + content);
      } else if (type === 'photos') {
        handleInputChange('photos', (formData.photos || '') + '\n\n' + content);
      } else if (type === 'memories') {
        handleInputChange('memories', (formData.memories || '') + '\n\n' + content);
      }
    }
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const generatePreview = () => {
    const allContent = [formData.chatRecords, formData.letters, formData.memories, formData.photos].filter(Boolean).join('\n\n');
    
    const recallContent = recallAnswers.map((item) => `${item.question} ${item.answer}`).join('\n\n');
    
    const combinedContent = [allContent, recallContent].filter(Boolean).join('\n\n');
    
    const memoryLines = combinedContent.split('\n').filter((line) => line.length > 10).slice(0, 12);
    const languageLines = combinedContent.split('\n').filter((line) => line.length > 0).slice(0, 8);
    
    setPreviewData({
      memory: memoryLines.length > 0 ? memoryLines.join('\n- ') : '暂无足够的记忆内容',
      language: languageLines.length > 0 ? languageLines.join('\n- ') : '暂无语言特征',
    });
    setCurrentStep('preview');
  };

  const handleSubmit = async () => {
    if (!formData.name) return;
    
    const memoriesContent = recallAnswers.map((item) => `${item.question}：${item.answer}`).join('\n\n');
    
    const submitData = {
      ...formData,
      memories: (formData.memories || '') + '\n\n' + memoriesContent,
    };
    
    try {
      const result = await createSkill(submitData);
      navigate(`/skills/${result.id}`);
    } catch (err) {
      console.error('Failed to create skill:', err);
    }
  };

  const steps = [
    { key: 'info', label: '基本信息' },
    { key: 'upload', label: '导入材料' },
    { key: 'recall', label: '回忆引导' },
    { key: 'preview', label: '预览确认' },
  ];

  const getFileTypeName = (type: string) => {
    const map: Record<string, string> = {
      chatRecords: '聊天记录',
      letters: '信件/日记',
      photos: '照片',
      memories: '口述回忆',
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
                <h2 className="font-serif text-3xl text-[#f5f5f0] mb-10">基本信息</h2>
                
                <div className="space-y-8">
                  <div>
                    <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">称呼/代号 <span className="text-red-400">*</span></label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700 text-lg"
                      placeholder="例如：爷爷、妈妈、老李"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">与您的关系</label>
                      <input
                        type="text"
                        className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700"
                        placeholder="例如：爷爷、父亲、挚友"
                        value={formData.relationship || ''}
                        onChange={(e) => handleInputChange('relationship', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">职业</label>
                      <input
                        type="text"
                        className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700"
                        placeholder="例如：教师、医生、工程师"
                        value={formData.profession || ''}
                        onChange={(e) => handleInputChange('profession', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">性格特点</label>
                      <input
                        type="text"
                        className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700"
                        placeholder="例如：慈祥温和、坚强乐观"
                        value={formData.personality || ''}
                        onChange={(e) => handleInputChange('personality', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">生辰</label>
                      <input
                        type="date"
                        className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700"
                        value={formData.birthDate || ''}
                        onChange={(e) => handleInputChange('birthDate', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">忌日</label>
                    <input
                      type="date"
                      className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700"
                      value={formData.deathDate || ''}
                      onChange={(e) => handleInputChange('deathDate', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">其他基本信息</label>
                    <textarea
                      className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700 resize-none h-28"
                      placeholder="例如：1935-2020，退休教师，喜欢养花"
                      value={formData.basicInfo}
                      onChange={(e) => handleInputChange('basicInfo', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">情感画像</label>
                    <textarea
                      className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700 resize-none h-28"
                      placeholder="例如：总是默默做我喜欢吃的菜，不善言辞但行动温暖，关心我的生活和工作，说话轻柔"
                      value={formData.emotionProfile}
                      onChange={(e) => handleInputChange('emotionProfile', e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-14">
                  <button
                    onClick={() => setCurrentStep('upload')}
                    disabled={!formData.name}
                    className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
                  >
                    下一步
                  </button>
                </div>
              </div>
            )}

            {currentStep === 'upload' && (
              <div className="border border-[#2a2a2a]/30 p-10">
                <h2 className="font-serif text-3xl text-[#f5f5f0] mb-10">导入材料</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  <div
                    className="border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 transition-all duration-700 cursor-pointer"
                    onClick={() => fileInputRefs.chatRecords.current?.click()}
                  >
                    <MessageSquare className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">聊天记录</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">微信/QQ/短信等</p>
                    <input
                      ref={fileInputRefs.chatRecords}
                      type="file"
                      accept=".txt,.json,.html"
                      className="hidden"
                      onChange={(e) => handleFileSelect('chatRecords', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); handleTextInput('chatRecords'); }} className="mt-5 text-[#c9a962] text-xs tracking-wider hover:text-[#d4b87a] transition-colors">
                      或手动输入
                    </button>
                  </div>
                  
                  <div
                    className="border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 transition-all duration-700 cursor-pointer"
                    onClick={() => fileInputRefs.letters.current?.click()}
                  >
                    <FileText className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">信件/日记</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">手写或电子版</p>
                    <input
                      ref={fileInputRefs.letters}
                      type="file"
                      accept=".txt,.doc,.docx,.pdf"
                      className="hidden"
                      onChange={(e) => handleFileSelect('letters', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); handleTextInput('letters'); }} className="mt-5 text-[#c9a962] text-xs tracking-wider hover:text-[#d4b87a] transition-colors">
                      或手动输入
                    </button>
                  </div>
                  
                  <div
                    className="border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 transition-all duration-700 cursor-pointer"
                    onClick={() => fileInputRefs.photos.current?.click()}
                  >
                    <Image className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">照片</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">支持 JPG/PNG</p>
                    <input
                      ref={fileInputRefs.photos}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileSelect('photos', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); handleTextInput('photos'); }} className="mt-5 text-[#c9a962] text-xs tracking-wider hover:text-[#d4b87a] transition-colors">
                      或描述内容
                    </button>
                  </div>
                  
                  <div
                    className="border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 transition-all duration-700 cursor-pointer"
                    onClick={() => fileInputRefs.memories.current?.click()}
                  >
                    <Upload className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">口述回忆</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">想到什么说什么</p>
                    <input
                      ref={fileInputRefs.memories}
                      type="file"
                      accept=".txt,.mp3,.wav"
                      className="hidden"
                      onChange={(e) => handleFileSelect('memories', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); handleTextInput('memories'); }} className="mt-5 text-[#c9a962] text-xs tracking-wider hover:text-[#d4b87a] transition-colors">
                      或手动输入
                    </button>
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mb-12">
                    <h3 className="text-[#f5f5f0]/30 text-sm mb-6 tracking-wider">已导入 ({uploadedFiles.length})</h3>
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
                            删除
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <button onClick={() => setCurrentStep('info')} className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                    返回
                  </button>
                  <button onClick={() => setCurrentStep('recall')} className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700">
                    回忆引导
                  </button>
                </div>
              </div>
            )}

            {currentStep === 'recall' && (
              <div className="border border-[#2a2a2a]/30 p-10">
                <div className="flex items-center justify-between mb-12">
                  <h2 className="font-serif text-3xl text-[#f5f5f0]">回忆引导</h2>
                  <span className="text-[#f5f5f0]/25 text-sm tracking-wider">
                    {currentQuestionIndex + 1} / {recallQuestions.length}
                  </span>
                </div>
                
                <div className="bg-[#1a1a1a]/20 p-10 mb-10 border border-[#2a2a2a]/20">
                  <div className="flex items-start gap-8">
                    <div className="w-14 h-14 rounded-full bg-[#2a2a2a]/30 border border-[#c9a962]/20 flex items-center justify-center flex-shrink-0">
                      <Heart className="w-7 h-7 text-[#c9a962]/80" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[#f5f5f0] text-xl leading-relaxed mb-4">
                        {formData.name}，{recallQuestions[currentQuestionIndex].question}
                      </p>
                      <p className="text-[#f5f5f0]/25 text-sm tracking-wider">
                        慢慢回忆，用心回答，让这份记忆更加鲜活
                      </p>
                    </div>
                  </div>
                </div>

                {isThinking && (
                  <div className="bg-[#1a1a1a]/20 p-6 mb-10 border border-[#2a2a2a]/20">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#2a2a2a]/30 border border-[#c9a962]/20 flex items-center justify-center">
                        <Heart className="w-5 h-5 text-[#c9a962]/80" />
                      </div>
                      <div className="flex gap-2">
                        <span className="w-2 h-2 bg-[#c9a962]/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-[#c9a962]/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-[#c9a962]/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                      <span className="text-[#f5f5f0]/30 text-sm tracking-wider">正在整理记忆...</span>
                    </div>
                  </div>
                )}

                <div className="mb-10">
                    <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">您的回答</label>
                    <textarea
                      className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/50 transition-all duration-700 resize-none h-48 text-lg"
                      placeholder="请输入您的回忆..."
                      value={currentAnswer}
                      onChange={(e) => setCurrentAnswer(e.target.value)}
                    />
                  </div>

                {recallAnswers.length > 0 && (
                  <div className="mb-10">
                    <h3 className="text-[#f5f5f0]/30 text-sm mb-6 tracking-wider">已收集的回忆 ({recallAnswers.length})</h3>
                    <div className="space-y-4">
                      {recallAnswers.map((item, index) => (
                        <div key={index} className="bg-[#1a1a1a]/20 p-6 border border-[#2a2a2a]/20">
                          <p className="text-[#c9a962]/60 text-xs tracking-wider mb-3">{item.question}</p>
                          <p className="text-[#f5f5f0]/50 text-sm leading-relaxed">{item.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <button onClick={() => setCurrentStep('upload')} className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                    返回材料
                  </button>
                  <div className="flex gap-4">
                    {currentQuestionIndex > 0 && (
                      <button
                        onClick={() => {
                          setCurrentQuestionIndex(currentQuestionIndex - 1);
                          const prevAnswer = recallAnswers.find((_, idx) => idx === currentQuestionIndex - 1);
                          setCurrentAnswer(prevAnswer?.answer || '');
                        }}
                        className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider"
                      >
                        上一题
                      </button>
                    )}
                    {currentQuestionIndex < recallQuestions.length - 1 ? (
                      <button
                        onClick={() => {
                          if (currentAnswer.trim()) {
                            setRecallAnswers((prev) => {
                              const existing = prev.findIndex((_, idx) => idx === currentQuestionIndex);
                              if (existing >= 0) {
                                const updated = [...prev];
                                updated[existing] = {
                                  question: recallQuestions[currentQuestionIndex].question,
                                  answer: currentAnswer,
                                };
                                return updated;
                              }
                              return [...prev, {
                                question: recallQuestions[currentQuestionIndex].question,
                                answer: currentAnswer,
                              }];
                            });
                          }
                          setIsThinking(true);
                          setTimeout(() => {
                            setIsThinking(false);
                            setCurrentQuestionIndex(currentQuestionIndex + 1);
                            const nextAnswer = recallAnswers.find((_, idx) => idx === currentQuestionIndex + 1);
                            setCurrentAnswer(nextAnswer?.answer || '');
                          }, 800);
                        }}
                        className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700"
                      >
                        下一题
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          if (currentAnswer.trim()) {
                            setRecallAnswers((prev) => {
                              const existing = prev.findIndex((_, idx) => idx === currentQuestionIndex);
                              if (existing >= 0) {
                                const updated = [...prev];
                                updated[existing] = {
                                  question: recallQuestions[currentQuestionIndex].question,
                                  answer: currentAnswer,
                                };
                                return updated;
                              }
                              return [...prev, {
                                question: recallQuestions[currentQuestionIndex].question,
                                answer: currentAnswer,
                              }];
                            });
                          }
                          generatePreview();
                        }}
                        className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700"
                      >
                        生成预览
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 'preview' && previewData && (
              <div className="border border-[#2a2a2a]/30 p-10">
                <h2 className="font-serif text-3xl text-[#f5f5f0] mb-10">预览确认</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20">
                    <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-6">
                      记忆碎片
                    </h3>
                    <p className="text-[#f5f5f0]/60 text-sm leading-relaxed whitespace-pre-line">
                      {previewData.memory}
                    </p>
                  </div>
                  
                  <div className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20">
                    <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-6">
                      语言特征
                    </h3>
                    <p className="text-[#f5f5f0]/60 text-sm leading-relaxed whitespace-pre-line">
                      {previewData.language}
                    </p>
                  </div>
                </div>

                <div className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20 mb-10">
                  <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-6">
                    基本信息
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <p className="text-[#f5f5f0]/50">
                      <span className="text-[#f5f5f0]/70">称呼：</span>
                      {formData.name}
                    </p>
                    {formData.relationship && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">关系：</span>
                        {formData.relationship}
                      </p>
                    )}
                    {formData.profession && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">职业：</span>
                        {formData.profession}
                      </p>
                    )}
                    {formData.personality && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">性格：</span>
                        {formData.personality}
                      </p>
                    )}
                    {formData.birthDate && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">生辰：</span>
                        {formData.birthDate}
                      </p>
                    )}
                    {formData.deathDate && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">忌日：</span>
                        {formData.deathDate}
                      </p>
                    )}
                    {formData.basicInfo && (
                      <p className="text-[#f5f5f0]/50 col-span-2">
                        <span className="text-[#f5f5f0]/70">其他：</span>
                        {formData.basicInfo}
                      </p>
                    )}
                    {formData.emotionProfile && (
                      <p className="text-[#f5f5f0]/50 col-span-2">
                        <span className="text-[#f5f5f0]/70">情感画像：</span>
                        {formData.emotionProfile}
                      </p>
                    )}
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20 mb-10">
                    <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-6">
                      已导入材料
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
                    返回修改
                  </button>
                  <button onClick={handleSubmit} disabled={isLoading} className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700 disabled:opacity-40 disabled:cursor-not-allowed">
                    {isLoading ? '创建中...' : '开始重逢对话'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
