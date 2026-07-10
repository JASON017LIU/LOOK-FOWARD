import { MessageSquare, Clock, Lock, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: '对话分析',
    description: '深入分析聊天记录、信件和日记，提取真实的语言特征和情感表达。',
  },
  {
    icon: Clock,
    title: '记忆重现',
    description: '梳理时间线，重现重要回忆，让每一次对话都穿越时空。',
  },
  {
    icon: Lock,
    title: '隐私保护',
    description: '所有数据仅本地存储，不上传任何服务器，守护您的珍贵记忆。',
  },
  {
    icon: HeartHandshake,
    title: '情感陪伴',
    description: '以真实的语气和方式回应，提供温暖而克制的情感陪伴。',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-40 bg-[#0d0d0d]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-[#c9a962] text-xs tracking-[0.4em] uppercase mb-6 block">
            Core Features
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-[#f5f5f0] mb-8 tracking-tight">核心功能</h2>
          <p className="text-[#f5f5f0]/30 max-w-xl mx-auto text-sm leading-relaxed tracking-wide">
            重逢蒸馏器致力于以最尊重的方式，帮助您与逝去的亲友重新建立连接
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-10 border border-[#2a2a2a]/30 hover:border-[#c9a962]/20 transition-all duration-700"
            >
              <div className="w-16 h-16 border border-[#2a2a2a]/50 flex items-center justify-center mb-8 group-hover:border-[#c9a962]/30 group-hover:bg-[#c9a962]/5 transition-all duration-700">
                <feature.icon className="w-7 h-7 text-[#f5f5f0]/30 group-hover:text-[#c9a962] transition-all duration-700" />
              </div>
              <h3 className="font-serif text-2xl text-[#f5f5f0] mb-4 tracking-wide">
                {feature.title}
              </h3>
              <p className="text-[#f5f5f0]/30 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
