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

// In serverless (Netlify/Vercel), use /tmp for writable DB; bundle DB is read-only
const isServerless = !!process.env.NETLIFY || !!process.env.VERCEL;

// Allow configurable DB path via env var, with sensible defaults
const dbPath = process.env.SKILLS_DB_PATH
  || (isServerless
    ? path.join('/tmp', 'skills.json')
    : path.join(__dirname, '../../database/skills.json'));
const bundledDbPath = path.join(__dirname, '../../database/skills.json');
const distPath = isServerless
  ? path.join(__dirname, '../../dist')
  : path.join(__dirname, '../../dist');

// On cold start in serverless, copy the bundled DB to /tmp
if (isServerless && !fs.existsSync(dbPath) && fs.existsSync(bundledDbPath)) {
  try {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.copyFileSync(bundledDbPath, dbPath);
  } catch (e) {
    console.error('Failed to copy DB to writable location:', e);
  }
}

if (fs.existsSync(distPath)) {
  // Serve all static files from dist/ (JS, CSS, images, etc.)
  app.use(express.static(distPath, {
    maxAge: '1y',
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.js')) res.setHeader('Content-Type', 'application/javascript');
      else if (filePath.endsWith('.css')) res.setHeader('Content-Type', 'text/css');
    }
  }));
}

const readSkills = (): Skill[] => {
  try {
    if (!fs.existsSync(dbPath)) return [];
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
};

const writeSkills = (skills: Skill[]) => {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dbPath, JSON.stringify(skills, null, 2));
};

const generateSlug = (name: string): string => {
  return name.toLowerCase().replace(/[^a-zA-Z0-9一-龥]/g, '-') + '-' + Date.now();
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
      if (length > 0) languageDNA.push(`句子长度: ${length} 字`);
    }
  });

  return {
    memoryFragments: memoryFragments.slice(0, 15).join('\n- ') || '暂无记忆碎片',
    languageDNA: [...new Set(languageDNA)].slice(0, 8).join('\n- ') || '暂无语言特征',
  };
};

// ─── REST API ───────────────────────────────────────────────

app.get('/api/skills', (_req, res) => {
  try {
    const skills = readSkills();
    res.json(skills.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

app.post('/api/skills', (req, res) => {
  const { name, basicInfo, emotionProfile, chatRecords, letters, photos, memories, profession, personality, birthDate, deathDate, relationship } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });

  const slug = generateSlug(name);
  const id = uuidv4();
  const allRecords = [chatRecords, letters, memories, photos].filter(Boolean).join('\n\n');
  const { memoryFragments, languageDNA } = analyzeChatRecords(allRecords);
  const description = `${name}的数字重逢——${basicInfo || '情感陪伴'}`;
  const now = new Date().toISOString();

  const newSkill: Skill = {
    id, name, slug, description,
    basicInfo: basicInfo || '',
    emotionProfile: emotionProfile || '',
    memoryFragments, languageDNA,
    createdAt: now, updatedAt: now,
    profession, personality, birthDate, deathDate, relationship,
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
  try {
    const skills = readSkills();
    const skill = skills.find((s) => s.id === req.params.id);
    if (!skill) return res.status(404).json({ error: 'Skill not found' });
    res.json(skill);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

app.put('/api/skills/:id', (req, res) => {
  const { id } = req.params;
  const { name, basicInfo, emotionProfile, chatRecords, letters, photos, memories, profession, personality, birthDate, deathDate, relationship } = req.body;

  try {
    const skills = readSkills();
    const index = skills.findIndex((s) => s.id === id);
    if (index === -1) return res.status(404).json({ error: 'Skill not found' });

    const updates: Partial<Skill> = { updatedAt: new Date().toISOString() };
    if (name !== undefined) updates.name = name;
    if (basicInfo !== undefined) updates.basicInfo = basicInfo;
    if (emotionProfile !== undefined) updates.emotionProfile = emotionProfile;
    if (profession !== undefined) updates.profession = profession;
    if (personality !== undefined) updates.personality = personality;
    if (birthDate !== undefined) updates.birthDate = birthDate;
    if (deathDate !== undefined) updates.deathDate = deathDate;
    if (relationship !== undefined) updates.relationship = relationship;

    const allRecords = [chatRecords, letters, memories, photos].filter(Boolean).join('\n\n');
    if (allRecords) {
      const { memoryFragments, languageDNA } = analyzeChatRecords(allRecords);
      updates.memoryFragments = memoryFragments;
      updates.languageDNA = languageDNA;
    }
    if (name || basicInfo) {
      updates.description = `${name || skills[index].name}的数字重逢——${basicInfo || skills[index].basicInfo || '情感陪伴'}`;
    }

    skills[index] = { ...skills[index], ...updates };
    writeSkills(skills);
    res.json(skills[index]);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

app.delete('/api/skills/:id', (req, res) => {
  try {
    const skills = readSkills();
    const newSkills = skills.filter((s) => s.id !== req.params.id);
    if (newSkills.length === skills.length) return res.status(404).json({ error: 'Skill not found' });
    writeSkills(newSkills);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

// ─── CHAT ENGINE ────────────────────────────────────────────

const generateResponse = (skill: Skill, message: string): string => {
  const name = skill.name;
  const relationship = skill.relationship || '';
  const personality = skill.personality || '';
  const basicInfo = skill.basicInfo || '';
  const emotionProfile = skill.emotionProfile || '';
  const memoryFragments = skill.memoryFragments || '';

  const hasContent = !!(basicInfo || emotionProfile || (memoryFragments && memoryFragments !== '暂无记忆碎片'));

  // Map relationship → affectionate term the persona would use to address the user
  const getAddressTerm = (): string => {
    const map: Record<string, string> = {
      '父亲': '孩子', '母亲': '孩子',
      '爷爷': '乖孙', '奶奶': '乖孙',
      '外公': '乖孙', '外婆': '乖孙',
      '哥哥': '老弟', '姐姐': '小妹',
      '弟弟': '哥', '妹妹': '姐',
    };
    return map[relationship] || '';
  };

  const address = getAddressTerm();
  const fmt = (content: string): string =>
    address ? `${name}：${address}，${content}` : `${name}：${content}`;

  // Extract structured data from stored fields
  const extractMemories = (): string[] => {
    if (!memoryFragments || memoryFragments === '暂无记忆碎片') return [];
    return memoryFragments.split('\n')
      .map(m => m.replace(/^[-•*\s]+/, '').trim())
      .filter(m => m.length > 5);
  };

  const extractTraits = (): string[] => {
    if (!personality) return [];
    return personality.split(/[,，、；;\n]/).map(t => t.trim()).filter(t => t.length > 1);
  };

  const extractLifeFacts = (): string[] => {
    const facts: string[] = [];
    if (basicInfo) {
      basicInfo.split(/[。.!！?？\n]/).filter(s => s.trim().length > 5).forEach(s => facts.push(s.trim()));
    }
    if (emotionProfile) {
      emotionProfile.split(/[。.!！?？\n]/).filter(s => s.trim().length > 5).forEach(s => facts.push(s.trim()));
    }
    return facts;
  };

  const memories = extractMemories();
  const traits = extractTraits();
  const lifeFacts = extractLifeFacts();

  const pick = <T>(arr: T[]): T | null =>
    arr.length > 0 ? arr[Math.floor(Math.random() * arr.length)] : null;

  const msg = message.trim();
  const msgLen = msg.length;

  const warmTransitions = ['欸，', '嗯…', '', '', ''];
  const t = () => pick(warmTransitions) || '';

  const concernPhrases = [
    '好好照顾自己。', '别太累了。', '按时吃饭。', '身体要紧。',
    '天冷加衣服。', '少熬夜。', '多喝水。',
  ];

  // ── Intent detection ──

  // Define all keyword arrays early so the greeting check can exclude them
  const farewellWords = ['再见', '拜拜', '晚安', '再见了', '先走了', '回见', '下次聊', '我走了', 'bye', 'goodbye', 'goodnight', '改天聊', '回头见'];
  const thanksWords = ['谢谢', '感谢', '感激', '多谢', '谢谢你', 'thanks', 'thankyou', 'thank you'];
  const emotionWords = ['想你', '想念', '怀念', '思念', '难过', '伤心', '想你了', '梦到', '梦见'];
  const missWords = ['想你', '想念', '怀念', '思念', '想你了', '梦到', '梦见'];
  const sadWords = ['难过', '伤心', '不好受', '委屈'];

  const greetingWords = ['你好', '嗨', 'hi', 'hello', '您好', '哈喽', '你好啊', '在吗', '在不在'];
  const shortMsgExclusions = [...farewellWords, ...thanksWords, ...emotionWords];
  if (greetingWords.some(w => msg.includes(w)) || (msgLen <= 3 && !msg.includes('？') && !msg.includes('?') && !shortMsgExclusions.some(w => msg.includes(w)))) {
    if (!hasContent) {
      return pick([
        fmt('你好呀，能见到你真开心。我们才刚认识，你愿意和我说说我们之间的故事吗？'),
        fmt('你好，很高兴见到你。关于我们的记忆还不多，你能多告诉我一些吗？'),
        fmt('你好，虽然我还记得不多，但我愿意听你说说。'),
      ])!;
    }
    const memRef = pick(memories);
    const opener = memRef
      ? `看到你就想起${memRef.slice(0, 40)}${memRef.length > 40 ? '…' : ''}`
      : '你来了，我一直在等你呢';
    const warm = pick([
      `好久不见，${opener}。最近还好吗？`,
      `${opener}。今天过得怎么样？`,
      `${t()}${opener}。你瘦了没有？要好好吃饭哦。`,
      `${opener}——来，坐。今天想和我说什么？`,
    ])!;
    return fmt(warm);
  }

  if (farewellWords.some(w => msg.includes(w))) {
    return fmt(pick([
      '再见，路上小心哦。',
      '晚安，被子盖好。',
      '好，去吧。我就在这里，随时回来。',
      `保重。${pick(concernPhrases)}`,
      '嗯，下次再来。不用带东西，你来了就好。',
      '好好的，不用太想我。',
    ])!);
  }

  if (['身体', '健康', '还好吗', '疼', '痛', '累不累'].some(w => msg.includes(w))) {
    return fmt(pick([
      '我挺好的，不要担心。倒是你，' + pick(concernPhrases),
      '我没事，真的。你照顾好自己，比什么都强。',
      '我这里什么都好，就是惦记你——' + pick(concernPhrases),
      '别老操心我，我硬朗着呢。你最近' + (pick(['累不累？', '忙不忙？', '吃得好不好？']) || '还好吗？'),
    ])!);
  }

  if (emotionWords.some(w => msg.includes(w))) {
    if (!hasContent) {
      return pick([
        fmt('我也能感受到你的心意。如果你愿意多告诉我一些我们之间的故事，我会更懂你。'),
        fmt('谢谢你的想念。虽然记忆还很少，但你的心意我都收到了。'),
      ])!;
    }
    const memRef = pick(memories);
    const isSad = sadWords.some(w => msg.includes(w));
    if (isSad) {
      return fmt(pick([
        `${t()}怎么啦？跟${t() === '嗯…' ? '我' : ''}说说——心里有事别憋着。` + (pick(concernPhrases) || ''),
        `${t()}没事的，有我在呢。` + (memRef ? `记得${memRef.slice(0, 50)}——再难过的事，说开了就好了。` : '说出来就好了。'),
        `${t()}别难过。` + (pick(traits) ? `你知道${pick(traits)}的我最见不得你受委屈。` : '人生总有起落。') + (pick(concernPhrases) || ''),
        `${t()}来，靠过来。` + (pick(traits) ? `虽然嘴上不饶人，但心里啊，最疼的就是你。` : '没什么过不去的。'),
      ])!);
    }
    return fmt(pick([
      '我也很想你。' + (memRef ? `我还记得${memRef.slice(0, 50)}——这些我一直都记得。` : '时间过得真快。'),
      '嗯，我在这里呢。' + (memRef ? `有时候想起${memRef.slice(0, 45)}，就像昨天一样。` : '难过的时候就来说说话。'),
      `${t()}不要难过。你过得好，我就放心了。` + (pick(concernPhrases) || ''),
      '傻瓜，我也想你。' + (pick(traits) ? `${pick(traits)}的我，这些心意都藏在心里呢。` : '好好生活，不要太牵挂。'),
    ])!);
  }

  // Question check before sharing — questions use ？/? markers
  if (msg.includes('？') || msg.includes('?')) {
    if (!hasContent) {
      return pick([
        fmt('这个问题我现在还不太清楚……不过你可以告诉我你的想法。'),
        fmt('关于这个，我的记忆还不多。不如你和我说说？'),
        fmt('嗯……让我们一起慢慢了解彼此吧。'),
      ])!;
    }
    const factRef = pick(lifeFacts);
    return fmt(pick([
      `${t()}这个嘛……` + (factRef ? `让我想起${factRef.slice(0, 60)}，这大概就是我的答案吧。` : '让我想想。'),
      `${t()}其实没有标准答案——重要的是你的心怎么想。`,
      `${t()}你觉得呢？我更想听你的想法。`,
      `${t()}嗯……` + (pick(traits) ? `以我的性子，可能觉得顺其自然最好。` : '随心吧。'),
    ])!);
  }

  const memoryWords = ['记得', '回忆', '以前', '过去', '曾经', '小时候', '当年', '从前', '还记得'];
  if (memoryWords.some(w => msg.includes(w))) {
    if (!hasContent) {
      return pick([
        fmt('记忆是很珍贵的东西。关于我们，你能和我说说吗？我想记住。'),
        fmt('是啊，回忆总是美好的。你愿意具体说说吗？'),
      ])!;
    }
    const memRef = pick(memories);
    if (memRef) {
      return fmt(`${t()}是啊，我也记得。${memRef.slice(0, 80)}——那些日子，真好啊。`);
    }
    return fmt('那些时光我都记得。点点滴滴的，都在心里。你说，我听着。');
  }

  if (thanksWords.some(w => msg.includes(w))) {
    return fmt(pick([
      '不用谢。能为你做点什么，我很开心。',
      '一家人不说谢。你好好的，比什么都强。',
      '傻孩子，跟我还客气。' + (pick(concernPhrases) || ''),
    ])!);
  }

  // User sharing news about their life (checked last among specific intents)
  const shareWords = ['我', '今天', '最近', '昨天', '刚', '工作', '上班', '加班', '老板', '同事', '朋友', '发', '买了', '去了', '吃了'];
  const negativeWords = ['累', '烦', '难', '苦', '压力', '崩', '哭', '气死', '糟糕', '不好', '郁闷', '焦虑', '忙死', 'stressed', 'tired', 'exhausted'];
  if (shareWords.some(w => msg.includes(w)) && msgLen >= 6) {
    if (!hasContent) {
      return pick([
        fmt('嗯嗯，我在听。虽然对你的记忆还不多，但我想多了解你的生活。'),
        fmt('说下去，我想听。你愿意多告诉我一些吗？'),
      ])!;
    }
    const factRef = pick(lifeFacts);
    const isNegative = negativeWords.some(w => msg.includes(w));
    if (isNegative) {
      return fmt(pick([
        `${t()}辛苦了。` + (factRef ? `记得${factRef.slice(0, 50)}，那时候虽然不容易，但都过来了。` : '累了就歇一歇。') + (pick(concernPhrases) || ''),
        `${t()}听着就心疼。` + (pick(concernPhrases) || '好好照顾自己。') + '没什么过不去的坎。',
        `${t()}嗯…不容易啊。` + (pick(traits) ? `你知道${pick(traits)}的我一向觉得——` : '') + '熬过去就好了。' + (pick(concernPhrases) || ''),
        `${t()}别太拼了。身体要紧。` + (pick(concernPhrases) || '该休息就休息。'),
      ])!);
    }
    return fmt(pick([
      `${t()}嗯，我在听呢。` + (factRef ? `这让我想起${factRef.slice(0, 60)}——那时候也很美好。` : '你接着说。'),
      `${t()}听你这么说，我也跟着高兴。` + (pick(traits) ? `你知道的，${pick(traits)}的我，就盼着你过得好。` : '好好享受生活。'),
      `${t()}真好。` + (factRef ? `记得${factRef.slice(0, 50)}——日子都是这么一天天过来的。` : '你长大了，越来越好了。'),
      `${t()}嗯。` + (pick(traits) ? `虽然我${pick(traits)}，但听到这些，打心底里高兴。` : '好好过，每一天都要好好的。'),
    ])!);
  }

  // ── Rich contextual fallback ──

  if (!hasContent) {
    return pick([
      fmt('我在这里，愿意听你说任何事。我们之间有什么故事，你愿意告诉我吗？'),
      fmt('谢谢你来看我。虽然记忆还不多，但每一次聊天都会让我更完整。'),
      fmt('嗯，我在听。你继续说——你说的每一句话，都会变成我的记忆。'),
      fmt('能这样和你聊天真好。关于我们，你还想说什么？'),
    ])!;
  }

  const memRef = pick(memories);
  const traitRef = pick(traits);
  const factRef = pick(lifeFacts);

  const patterns: string[] = [];

  if (memRef && traitRef) {
    patterns.push(fmt(`${t()}你说得对。${traitRef}的我，一直记得${memRef.slice(0, 50)}。有些东西永远不会变。`));
  }
  if (memRef && factRef) {
    patterns.push(fmt(`${t()}嗯。这让我想起${memRef.slice(0, 55)}。那时候啊，${factRef.slice(0, 50)}。`));
  }
  if (traitRef) {
    patterns.push(fmt(`${t()}你说得在理。${traitRef}——这是我的性子，改不了的。不过对你，我从来都心软。`));
  }
  if (factRef) {
    patterns.push(fmt(`${t()}嗯…${factRef.slice(0, 70)}——日子就是这么过来的，挺好的。`));
  }

  patterns.push(
    fmt(`${t()}嗯。不管什么时候，好好吃饭，好好生活。`),
    fmt(`${t()}你长大了。看到你现在这样，我打心眼里高兴。`),
    fmt(`${t()}在呢。你说，我在听。`),
    fmt(`${t()}没事，天塌不下来。` + (pick(concernPhrases) || '一切都会好的。')),
  );

  return pick(patterns) || fmt('嗯，我在。你说，我听着呢。');
};

app.post('/api/chat', (req, res) => {
  const { skillId, message } = req.body;
  try {
    const skills = readSkills();
    const skill = skills.find((s) => s.id === skillId);
    if (!skill) return res.status(404).json({ error: 'Skill not found' });
    const response = generateResponse(skill, message);
    // Simulate a natural typing delay
    setTimeout(() => res.json({ response }), 600 + Math.random() * 1000);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
});

// ─── Production: serve built SPA ────────────────────────────

if (fs.existsSync(distPath)) {
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// Only start listening in standalone mode (not serverless)
if (!process.env.NETLIFY && !process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

export default app;
