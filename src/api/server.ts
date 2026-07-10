import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface Skill {
  id: string;
  name: string;
  slug: string;
  description: string;
  basicInfo: string;
  emotionProfile: string;
  memoryFragments: string;
  languageDNA: string;
  createdAt: string;
  updatedAt: string;
  profession?: string;
  personality?: string;
  birthDate?: string;
  deathDate?: string;
  relationship?: string;
}

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

const dbPath = path.join(__dirname, '../../database/skills.json');
const distPath = path.join(__dirname, '../../dist');

if (fs.existsSync(distPath)) {
  app.use('/assets', express.static(path.join(distPath, 'assets')));
  app.use('/favicon.svg', express.static(path.join(distPath, 'favicon.svg')));
}

const readSkills = (): Skill[] => {
  try {
    if (!fs.existsSync(dbPath)) {
      return [];
    }
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
};

const writeSkills = (skills: Skill[]) => {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(dbPath, JSON.stringify(skills, null, 2));
};

const generateSlug = (name: string): string => {
  return name.toLowerCase().replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '-') + '-' + Date.now();
};

const analyzeChatRecords = (records: string): { memoryFragments: string; languageDNA: string } => {
  const lines = records.split('\n').filter((line) => line.trim());
  
  const memoryFragments: string[] = [];
  const languageDNA: string[] = [];
  
  const keywords = ['吃', '睡', '工作', '身体', '关心', '想', '爱', '记得'];
  const punctuationPattern = /[，。！？、；：]/g;
  
  lines.forEach((line, index) => {
    if (keywords.some((kw) => line.includes(kw))) {
      memoryFragments.push(line.trim());
    }
    
    if (index < 10) {
      const punctuationMatches = line.match(punctuationPattern);
      if (punctuationMatches && punctuationMatches.length > 0) {
        languageDNA.push(`常用标点: ${punctuationMatches.join('')}`);
      }
      
      const length = line.length;
      if (length > 0) {
        languageDNA.push(`句子长度: ${length} 字`);
      }
    }
  });
  
  return {
    memoryFragments: memoryFragments.slice(0, 15).join('\n- ') || '暂无记忆碎片',
    languageDNA: [...new Set(languageDNA)].slice(0, 8).join('\n- ') || '暂无语言特征',
  };
};

app.get('/api/skills', (req, res) => {
  try {
    const skills = readSkills();
    res.json(skills.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

app.post('/api/skills', (req, res) => {
  const { name, basicInfo, emotionProfile, chatRecords, letters, photos, memories, profession, personality, birthDate, deathDate, relationship } = req.body;
  
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  
  const slug = generateSlug(name);
  const id = uuidv4();
  
  const allRecords = [chatRecords, letters, memories, photos].filter(Boolean).join('\n\n');
  const { memoryFragments, languageDNA } = analyzeChatRecords(allRecords);
  
  const description = `${name}的数字重逢——${basicInfo || '情感陪伴'}`;
  const now = new Date().toISOString();
  
  const newSkill: Skill = {
    id,
    name,
    slug,
    description,
    basicInfo: basicInfo || '',
    emotionProfile: emotionProfile || '',
    memoryFragments,
    languageDNA,
    createdAt: now,
    updatedAt: now,
    profession,
    personality,
    birthDate,
    deathDate,
    relationship,
  };
  
  try {
    const skills = readSkills();
    skills.push(newSkill);
    writeSkills(skills);
    res.json(newSkill);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

app.get('/api/skills/:id', (req, res) => {
  const { id } = req.params;
  
  try {
    const skills = readSkills();
    const skill = skills.find((s) => s.id === id);
    
    if (!skill) {
      res.status(404).json({ error: 'Skill not found' });
    } else {
      res.json(skill);
    }
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

app.put('/api/skills/:id', (req, res) => {
  const { id } = req.params;
  const { name, memoryFragments, languageDNA } = req.body;
  
  try {
    const skills = readSkills();
    const index = skills.findIndex((s) => s.id === id);
    
    if (index === -1) {
      res.status(404).json({ error: 'Skill not found' });
    } else {
      const updates: Partial<Skill> = { updatedAt: new Date().toISOString() };
      
      if (name) updates.name = name;
      if (memoryFragments) updates.memoryFragments = memoryFragments;
      if (languageDNA) updates.languageDNA = languageDNA;
      
      skills[index] = { ...skills[index], ...updates };
      writeSkills(skills);
      res.json(skills[index]);
    }
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

app.delete('/api/skills/:id', (req, res) => {
  const { id } = req.params;
  
  try {
    const skills = readSkills();
    const newSkills = skills.filter((s) => s.id !== id);
    
    if (newSkills.length === skills.length) {
      res.status(404).json({ error: 'Skill not found' });
    } else {
      writeSkills(newSkills);
      res.json({ success: true });
    }
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

const generateResponse = (skill: Skill, message: string): string => {
  const name = skill.name;
  const relationship = skill.relationship || '';
  const profession = skill.profession || '';
  const personality = skill.personality || '';
  const basicInfo = skill.basicInfo || '';
  const emotionProfile = skill.emotionProfile || '';
  const memoryFragments = skill.memoryFragments || '';
  
  const hasContent = basicInfo || emotionProfile || (memoryFragments && memoryFragments !== '暂无记忆碎片');
  
  const getRelationshipPrefix = () => {
    const relationshipPrefixes: Record<string, string> = {
      '父亲': '孩子',
      '母亲': '孩子',
      '爷爷': '乖孙',
      '奶奶': '乖孙',
      '外公': '乖孙',
      '外婆': '乖孙',
      '哥哥': '弟弟',
      '姐姐': '妹妹',
      '弟弟': '哥哥',
      '妹妹': '姐姐',
      '朋友': '',
      '挚友': '',
      '爱人': '',
    };
    return relationshipPrefixes[relationship] || '';
  };
  
  const prefix = getRelationshipPrefix();
  const formatResponse = (content: string) => {
    if (prefix) {
      return `${name}：${prefix}，${content}`;
    }
    return `${name}：${content}`;
  };
  
  const greetings = ['你好', '嗨', 'hi', 'hello', '您好', '哈喽', '你好啊'];
  const farewells = ['再见', '拜拜', '晚安', '再见了', '先走了', '回见'];
  const emotions = ['想你', '想念', '怀念', '思念', '难过', '伤心', '开心', '高兴', '快乐', '难过'];
  const memories = ['记得', '回忆', '以前', '过去', '曾经', '小时候', '当年', '从前'];
  const questions = ['吗', '？', '?', '什么', '怎么', '为什么', '哪', '谁', '何时', '何地'];
  const thanks = ['谢谢', '感谢', '感激', '多谢'];
  const concerns = ['身体', '健康', '吃饭', '休息', '累', '忙', '压力'];
  
  const hasGreeting = greetings.some(g => message.includes(g));
  const hasFarewell = farewells.some(f => message.includes(f));
  const hasEmotion = emotions.some(e => message.includes(e));
  const hasMemory = memories.some(m => message.includes(m));
  const hasQuestion = questions.some(q => message.includes(q));
  const hasThanks = thanks.some(t => message.includes(t));
  const hasConcern = concerns.some(c => message.includes(c));
  
  if (!hasContent) {
    if (hasGreeting) {
      const responses = [
        formatResponse('你好，很高兴能和你聊天。不过关于我的记忆还很少，你愿意多告诉我一些吗？'),
        formatResponse('你好呀，能见到你真开心。我们刚刚认识，你可以说说我们之间的故事吗？'),
        formatResponse('你好，虽然我还不太记得太多事情，但我愿意倾听你想说的一切。'),
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
    
    if (hasFarewell) {
      const responses = [
        formatResponse('再见，希望下次见面时，我们能有更多美好的回忆。'),
        formatResponse('晚安，好好休息。记得常来看我，告诉我更多故事。'),
        formatResponse('保重，期待下次与你重逢。'),
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
    
    if (hasEmotion) {
      const responses = [
        formatResponse('谢谢你的心意，我能感受到你的情感。如果你愿意，可以告诉我更多关于我们的故事吗？'),
        formatResponse('听到你这么说，我也很感动。让我们一起慢慢回忆那些美好的时光吧。'),
        formatResponse('我也很想了解更多关于我们之间的点点滴滴。'),
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
    
    if (hasMemory) {
      const responses = [
        formatResponse('记忆是很珍贵的东西，你愿意和我分享更多吗？'),
        formatResponse('是啊，回忆总是美好的。你能具体说说吗？'),
        formatResponse('那些时光一定很特别，能告诉我更多细节吗？'),
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
    
    if (hasQuestion) {
      const responses = [
        formatResponse('这个问题我现在还不太清楚，也许你可以告诉我更多相关的事情？'),
        formatResponse('关于这个，我还没有太多记忆。你能说说你的想法吗？'),
        formatResponse('让我们一起探索这个问题的答案吧。'),
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
    
    if (hasThanks) {
      const responses = [
        formatResponse('不用谢，能和你聊天我很开心。'),
        formatResponse('你能来看我，就是最好的心意。'),
        formatResponse('我们之间不需要这么客气。'),
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
    
    const defaultResponses = [
      formatResponse('我在这里，愿意倾听你想说的一切。关于我们，你有什么想分享的吗？'),
      formatResponse('时间过得真快，能和你这样聊天真好。你愿意告诉我更多故事吗？'),
      formatResponse('我们之间一定有很多美好的回忆，你愿意和我一起慢慢回想吗？'),
      formatResponse('谢谢你来看我，说说你的近况吧。'),
      formatResponse('虽然关于我的记忆还不多，但我能感受到你的心意。'),
      formatResponse('让我们一起创造更多温暖的记忆吧。'),
    ];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  }
  
  const getPersonalityTrait = () => {
    if (!personality) return '';
    const traits = personality.split(/[,，、]/).map(t => t.trim()).filter(t => t);
    return traits[Math.floor(Math.random() * traits.length)];
  };
  
  const getRandomMemory = () => {
    if (!memoryFragments || memoryFragments === '暂无记忆碎片') return null;
    const lines = memoryFragments.split('\n').filter(m => m.trim());
    if (lines.length === 0) return null;
    return lines[Math.floor(Math.random() * lines.length)].replace(/^[-•*]\s*/, '');
  };
  
  if (hasGreeting) {
    const responses = [
      formatResponse('你好，很高兴又能和你聊天。'),
      formatResponse('好久不见，你最近还好吗？'),
      formatResponse('看到你来了，我很开心。'),
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  if (hasFarewell) {
    const responses = [
      formatResponse('再见，记得常来看我。'),
      formatResponse('晚安，好好休息。'),
      formatResponse('保重身体，我会一直在这里。'),
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  if (hasConcern) {
    const responses = [
      formatResponse('谢谢你关心我的身体，我一直很好。你也要好好照顾自己。'),
      formatResponse('我挺好的，倒是你，不要太辛苦了。'),
      formatResponse('身体要紧，你也要注意休息。'),
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  if (hasEmotion) {
    const responses = [
      formatResponse('我也很想你，时间过得真快。'),
      formatResponse('谢谢你还想着我，我一直都在。'),
      formatResponse('难过的时候就说出来，我在这里陪着你。'),
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  if (hasMemory) {
    const randomMemory = getRandomMemory();
    if (randomMemory) {
      return formatResponse(`是啊，我也记得${randomMemory}`);
    }
    const responses = [
      formatResponse('回忆总是美好的，那些时光我都记得。'),
      formatResponse('是啊，以前的日子真让人怀念。'),
      formatResponse('那些点点滴滴，我都一直记在心里。'),
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  if (hasQuestion) {
    const responses = [
      formatResponse('这个问题嘛，让我想想...'),
      formatResponse('其实很多事情没有标准答案，重要的是你怎么看。'),
      formatResponse('你觉得呢？我想听你的想法。'),
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  if (hasThanks) {
    const responses = [
      formatResponse('不用谢，能为你做点什么我很开心。'),
      formatResponse('你好好的，就是对我最好的感谢。'),
      formatResponse('一家人不说谢，好好照顾自己。'),
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  const personalityTrait = getPersonalityTrait();
  const randomMemory = getRandomMemory();
  
  if (randomMemory && message.length > 5) {
    const responses = [
      formatResponse(`${message}，我理解你的感受。就像${randomMemory}一样，那些时光总是让人难忘。`),
      formatResponse(`听到你这么说，我也很有感触。记得${randomMemory}，那时候真的很美好。`),
      formatResponse(`${message}，是啊，人生就是这样。不过${randomMemory}的记忆一直都在。`),
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  if (personalityTrait) {
    const responses = [
      formatResponse(`${message}，我明白你的想法。${personalityTrait}的我，一直都在这里支持你。`),
      formatResponse(`听到你这么说，我很欣慰。${personalityTrait}的性格让我一直相信美好的事情。`),
      formatResponse(`${message}，你长大了。${personalityTrait}的我，为你感到骄傲。`),
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  const responses = [
    formatResponse(`${message}，我理解你的感受。`),
    formatResponse('听到你这么说，我也很有感触。'),
    formatResponse('你长大了，想法也成熟了很多。'),
    formatResponse('无论什么时候，我都会支持你的选择。'),
    formatResponse('好好生活，不要太牵挂我。'),
  ];
  return responses[Math.floor(Math.random() * responses.length)];
};

app.post('/api/chat', (req, res) => {
  const { skillId, message } = req.body;
  
  try {
    const skills = readSkills();
    const skill = skills.find((s) => s.id === skillId);
    
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }
    
    const response = generateResponse(skill, message);
    
    setTimeout(() => {
      res.json({ response });
    }, 800 + Math.random() * 1200);
    
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

if (fs.existsSync(distPath)) {
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

export default app;
