import { User, Upload, Layers, Eye } from 'lucide-react';

const steps = [
  {
    icon: User,
    step: '01',
    title: '录入信息',
    description: '提供逝者的基本信息和情感画像，建立初步连接',
  },
  {
    icon: Upload,
    step: '02',
    title: '导入材料',
    description: '上传聊天记录、信件、照片或口述回忆，越多越真实',
  },
  {
    icon: Layers,
    step: '03',
    title: '智能分析',
    description: '提取记忆碎片和语言DNA，构建独特的数字人格',
  },
  {
    icon: Eye,
    step: '04',
    title: '预览确认',
    description: '查看生成结果，确认后开启与逝去亲友的对话',
  },
];

export default function ProcessSection() {
  return (
    <section className="py-40 bg-[#0d0d0d]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-[#c9a962] text-xs tracking-[0.4em] uppercase mb-6 block">
            Process
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-[#f5f5f0] mb-8 tracking-tight">创建流程</h2>
          <p className="text-[#f5f5f0]/30 max-w-xl mx-auto text-sm leading-relaxed tracking-wide">
            四步完成，让思念化为可对话的数字记忆
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2a2a2a]/50 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className="relative text-center"
              >
                <div className="relative inline-flex flex-col items-center">
                  <div className="w-24 h-24 rounded-full bg-[#1a1a1a]/20 border border-[#2a2a2a]/50 flex items-center justify-center mb-10 hover:border-[#c9a962]/30 hover:bg-[#c9a962]/5 transition-all duration-700">
                    <step.icon className="w-10 h-10 text-[#f5f5f0]/30 hover:text-[#c9a962] transition-all duration-700" />
                  </div>
                  <span className="font-serif text-7xl text-[#c9a962]/5 absolute -top-6 -right-10">
                    {step.step}
                  </span>
                  <h3 className="font-serif text-2xl text-[#f5f5f0] mb-4 tracking-wide">
                    {step.title}
                  </h3>
                  <p className="text-[#f5f5f0]/30 text-sm leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
