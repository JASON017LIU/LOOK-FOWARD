// Client-side localStorage database — mirrors the Express API
// Data persists in the browser's localStorage

import { v4 as uuidv4 } from 'uuid';
import type { Skill, CreateSkillData } from '@/store/skillStore';

const DB_KEY = 'reunion_skills';

function readSkills(): Skill[] {
  try {
    const raw = localStorage.getItem(DB_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeSkills(skills: Skill[]): void {
  localStorage.setItem(DB_KEY, JSON.stringify(skills));
}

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

// Simulate network delay for realistic UX
const delay = () => new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 200));

export const localDb = {
  async getSkills(): Promise<Skill[]> {
    await delay();
    return readSkills().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async getSkillById(id: string): Promise<Skill | null> {
    await delay();
    const skills = readSkills();
    return skills.find(s => s.id === id) || null;
  },

  async createSkill(data: CreateSkillData): Promise<Skill> {
    await delay();
    const skills = readSkills();
    const now = new Date().toISOString();
    const allRecords = [data.chatRecords, data.letters, data.photos, data.memories].filter(Boolean).join('\n\n');
    const { memoryFragments, languageDNA } = analyzeChatRecords(allRecords);

    const newSkill: Skill = {
      id: uuidv4(),
      name: data.name,
      slug: generateSlug(data.name),
      description: `${data.name}的数字重逢——${data.basicInfo || '情感陪伴'}`,
      basicInfo: data.basicInfo || '',
      emotionProfile: data.emotionProfile || '',
      memoryFragments,
      languageDNA,
      profession: data.profession,
      personality: data.personality,
      birthDate: data.birthDate,
      deathDate: data.deathDate,
      relationship: data.relationship,
      createdAt: now,
      updatedAt: now,
    };

    skills.push(newSkill);
    writeSkills(skills);
    return newSkill;
  },

  async updateSkill(id: string, data: Partial<Skill>): Promise<Skill> {
    await delay();
    const skills = readSkills();
    const idx = skills.findIndex(s => s.id === id);
    if (idx === -1) throw new Error('Skill not found');

    // If chat records are updated, re-analyze
    const allRecords = [data.chatRecords, data.letters, data.photos, data.memories].filter(Boolean).join('\n\n');
    if (allRecords) {
      const { memoryFragments, languageDNA } = analyzeChatRecords(allRecords);
      data.memoryFragments = memoryFragments;
      data.languageDNA = languageDNA;
    }

    // Clean up non-skill fields
    delete (data as any).chatRecords;
    delete (data as any).letters;
    delete (data as any).photos;
    delete (data as any).memories;

    const updated = { ...skills[idx], ...data, updatedAt: new Date().toISOString(), id: skills[idx].id };
    skills[idx] = updated;
    writeSkills(skills);
    return updated;
  },

  async deleteSkill(id: string): Promise<void> {
    await delay();
    const skills = readSkills().filter(s => s.id !== id);
    writeSkills(skills);
  },
};
