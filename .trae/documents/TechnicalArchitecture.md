## 1. 架构设计
```mermaid
graph TD
    A[前端] --> B[Supabase Auth]
    A --> C[Supabase Database]
    A --> D[Supabase Storage]
    A --> E[API Routes]
    B --> F[用户认证]
    C --> G[课程数据]
    C --> H[学习进度]
    C --> I[练习数据]
    C --> J[测评数据]
    C --> K[成就数据]
    D --> L[课程资源]
    D --> M[用户上传]
    E --> N[后端逻辑]
```

## 2. 技术描述
- 前端：React@18 + TypeScript + Tailwind CSS@3 + Vite
- 初始化工具：vite-init
- 后端：Supabase (认证、数据库、存储)
- 数据库：Supabase (PostgreSQL)
- 状态管理：Zustand
- 路由：React Router DOM
- UI组件：自定义组件 + Lucide React图标
- 代码编辑器：Monaco Editor
- 图表库：Recharts

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 首页 |
| /courses | 课程中心 |
| /courses/:id | 课程详情 |
| /learn/:courseId/:chapterId | 学习页面 |
| /practice | 练习中心 |
| /practice/:id | 练习详情 |
| /assessment | 测评中心 |
| /assessment/:id | 测评详情 |
| /achievements | 成就系统 |
| /profile | 个人中心 |
| /login | 登录页面 |
| /register | 注册页面 |

## 4. API定义
### 4.1 认证API
- 注册：`POST /api/auth/register`
- 登录：`POST /api/auth/login`
- 登出：`POST /api/auth/logout`
- 获取用户信息：`GET /api/auth/user`

### 4.2 课程API
- 获取课程列表：`GET /api/courses`
- 获取课程详情：`GET /api/courses/:id`
- 获取课程章节：`GET /api/courses/:id/chapters`

### 4.3 学习API
- 更新学习进度：`POST /api/learning/progress`
- 获取学习历史：`GET /api/learning/history`

### 4.4 练习API
- 获取练习列表：`GET /api/practice`
- 提交练习答案：`POST /api/practice/submit`
- 获取练习结果：`GET /api/practice/result/:id`

### 4.5 测评API
- 获取测评列表：`GET /api/assessment`
- 提交测评答案：`POST /api/assessment/submit`
- 获取测评结果：`GET /api/assessment/result/:id`

### 4.6 成就API
- 获取用户成就：`GET /api/achievements`
- 获取排行榜：`GET /api/achievements/ranking`

## 5. 数据模型
### 5.1 数据模型定义
```mermaid
erDiagram
    USERS ||--o{ COURSES : enrolls
    USERS ||--o{ LEARNING_PROGRESS : tracks
    USERS ||--o{ PRACTICE_SUBMISSIONS : submits
    USERS ||--o{ ASSESSMENT_SUBMISSIONS : takes
    USERS ||--o{ ACHIEVEMENTS : earns
    COURSES ||--o{ CHAPTERS : contains
    CHAPTERS ||--o{ LESSONS : includes
    PRACTICE ||--o{ PRACTICE_SUBMISSIONS : receives
    ASSESSMENT ||--o{ ASSESSMENT_SUBMISSIONS : receives
    ACHIEVEMENT_TYPES ||--o{ ACHIEVEMENTS : awards
```

### 5.2 数据定义语言
#### 用户表
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'student',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 课程表
```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  cover_image TEXT,
  difficulty TEXT,
  duration INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 章节表
```sql
CREATE TABLE chapters (
  id UUID PRIMARY KEY,
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  order_index INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 课时表
```sql
CREATE TABLE lessons (
  id UUID PRIMARY KEY,
  chapter_id UUID REFERENCES chapters(id),
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  content TEXT,
  video_url TEXT,
  order_index INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 学习进度表
```sql
CREATE TABLE learning_progress (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  lesson_id UUID REFERENCES lessons(id),
  completed BOOLEAN DEFAULT FALSE,
  progress INTEGER DEFAULT 0,
  last_accessed TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 练习表
```sql
CREATE TABLE practice (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT,
  course_id UUID REFERENCES courses(id),
  type TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 练习提交表
```sql
CREATE TABLE practice_submissions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  practice_id UUID REFERENCES practice(id),
  answer TEXT,
  score INTEGER,
  feedback TEXT,
  submitted_at TIMESTAMP DEFAULT NOW()
);
```

#### 测评表
```sql
CREATE TABLE assessment (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  course_id UUID REFERENCES courses(id),
  duration INTEGER,
  passing_score INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 测评提交表
```sql
CREATE TABLE assessment_submissions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  assessment_id UUID REFERENCES assessment(id),
  score INTEGER,
  passed BOOLEAN,
  submitted_at TIMESTAMP DEFAULT NOW()
);
```

#### 成就类型表
```sql
CREATE TABLE achievement_types (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 成就表
```sql
CREATE TABLE achievements (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  achievement_type_id UUID REFERENCES achievement_types(id),
  earned_at TIMESTAMP DEFAULT NOW()
);
```

## 6. 部署方案
- 前端：Cloudflare Pages
- 后端：Supabase (Serverless)
- 数据库：Supabase PostgreSQL
- 存储：Supabase Storage

## 7. 性能优化
- 前端：代码分割、懒加载、缓存策略
- 后端：数据库索引、查询优化、缓存
- 媒体：视频压缩、图片优化

## 8. 安全措施
- 认证：JWT令牌、密码哈希
- 授权：基于角色的权限控制
- 数据：HTTPS、数据加密
- 输入验证：前端和后端验证
- CORS：适当的跨域设置