## 1. Architecture Design
```mermaid
flowchart LR
    Frontend --> Backend
    Backend --> Database
    
    subgraph Frontend
        React[React Components]
        Router[React Router]
        State[Zustand State]
        UI[Tailwind CSS]
    end
    
    subgraph Backend
        Express[Express API]
    end
    
    subgraph Database
        SQLite[SQLite]
    end
```

## 2. Technology Description
- Frontend: React@18 + TailwindCSS@3 + Vite
- Initialization Tool: vite-init
- Backend: Express@4
- Database: SQLite (本地文件存储)
- State Management: Zustand

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，展示Hero和核心功能 |
| /create | 创建流程页，收集信息和导入材料 |
| /skills | Skill列表页，展示已生成的Skill |
| /skills/:id | Skill详情页，查看单个Skill |

## 4. API Definitions

### 4.1 Skill相关API

#### GET /api/skills
获取所有Skill列表

**Response:**
```typescript
interface Skill {
  id: string;
  name: string;
  slug: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}
```

#### POST /api/skills
创建新的Skill

**Request:**
```typescript
interface CreateSkillRequest {
  name: string;
  basicInfo: string;
  emotionProfile: string;
  chatRecords?: string;
  letters?: string;
  photos?: string;
  memories?: string;
}
```

**Response:**
```typescript
interface CreateSkillResponse {
  id: string;
  name: string;
  slug: string;
}
```

#### GET /api/skills/:id
获取单个Skill详情

**Response:**
```typescript
interface SkillDetail {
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
}
```

#### PUT /api/skills/:id
更新Skill

**Request:**
```typescript
interface UpdateSkillRequest {
  name?: string;
  memoryFragments?: string;
  languageDNA?: string;
}
```

#### DELETE /api/skills/:id
删除Skill

**Response:**
```typescript
interface DeleteSkillResponse {
  success: boolean;
}
```

## 5. Server Architecture Diagram
```mermaid
flowchart TD
    Controller[SkillController] --> Service[SkillService]
    Service --> Repository[SkillRepository]
    Repository --> Database[(SQLite)]
```

## 6. Data Model

### 6.1 Data Model Definition
```mermaid
erDiagram
    SKILL {
        string id PK
        string name
        string slug
        string description
        string basic_info
        string emotion_profile
        string memory_fragments
        string language_dna
        datetime created_at
        datetime updated_at
    }
```

### 6.2 Data Definition Language
```sql
CREATE TABLE skills (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    basic_info TEXT,
    emotion_profile TEXT,
    memory_fragments TEXT,
    language_dna TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_skills_slug ON skills(slug);
CREATE INDEX idx_skills_created_at ON skills(created_at);
```