# ARCHITECTURE SPECIFICATION
# Newhomes Ocean Park Dashboard

> **Version:** 2.0
> **Updated:** 17/01/2026

---

# 1. TECH STACK

## 1.1 Overview
```
┌─────────────────────────────────────────────────────────┐
│                      FRONTEND                           │
│  Next.js 14 + Tailwind CSS + shadcn/ui + Lucide Icons  │
├─────────────────────────────────────────────────────────┤
│                      BACKEND                            │
│  Next.js API Routes + Prisma ORM                        │
├─────────────────────────────────────────────────────────┤
│                      DATABASE                           │
│  Supabase (PostgreSQL + Auth + Realtime)               │
├─────────────────────────────────────────────────────────┤
│                      HOSTING                            │
│  Vercel (Auto-deploy from GitHub)                       │
└─────────────────────────────────────────────────────────┘
```

## 1.2 Dependencies

### Core
```json
{
  "next": "^14.0.0",
  "react": "^18.2.0",
  "typescript": "^5.0.0"
}
```

### UI
```json
{
  "tailwindcss": "^3.4.0",
  "@radix-ui/react-*": "latest",
  "lucide-react": "latest",
  "class-variance-authority": "latest",
  "clsx": "^2.0.0",
  "tailwind-merge": "^2.0.0"
}
```

### Data
```json
{
  "@supabase/supabase-js": "^2.0.0",
  "@supabase/auth-helpers-nextjs": "latest",
  "prisma": "^5.0.0",
  "@prisma/client": "^5.0.0"
}
```

### Utilities
```json
{
  "date-fns": "^3.0.0",
  "react-markdown": "^9.0.0",
  "fuse.js": "^7.0.0",
  "zod": "^3.0.0"
}
```

---

# 2. DATABASE SCHEMA

## 2.1 ERD
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   users     │     │  sections   │     │   tasks     │
├─────────────┤     ├─────────────┤     ├─────────────┤
│ id (PK)     │     │ id (PK)     │◄────│ section_id  │
│ email       │     │ slug        │     │ id (PK)     │
│ name        │     │ title       │     │ title       │
│ role        │     │ icon        │     │ description │
│ avatar_url  │     │ description │     │ group       │
│ created_at  │     │ order       │     │ phase       │
└─────────────┘     │ overview    │     │ is_completed│
      │             └─────────────┘     │ priority    │
      │                                 │ due_date    │
      │                                 │ created_by  │
      ▼                                 └─────────────┘
┌─────────────┐                               │
│  settings   │                               │
├─────────────┤     ┌─────────────┐           │
│ key (PK)    │     │ task_groups │◄──────────┘
│ value (JSON)│     ├─────────────┤
└─────────────┘     │ section_id  │
                    │ name        │
                    │ date_range  │
                    │ order       │
                    └─────────────┘
```

## 2.2 Tables SQL

### users
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  role VARCHAR(50) DEFAULT 'viewer',  -- 'admin', 'viewer'
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### sections
```sql
CREATE TABLE sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(100) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  icon VARCHAR(50),
  description TEXT,
  overview_content TEXT,  -- Markdown
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### tasks
```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(500) NOT NULL,
  description TEXT,
  section_id UUID REFERENCES sections(id) ON DELETE CASCADE,
  
  "group" VARCHAR(100),
  phase VARCHAR(50),
  
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  
  priority VARCHAR(20) DEFAULT 'medium',  -- 'high', 'medium', 'low'
  due_date DATE,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES users(id)
);
```

### task_groups
```sql
CREATE TABLE task_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id UUID REFERENCES sections(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  date_range VARCHAR(50),
  "order" INTEGER DEFAULT 0,
  UNIQUE(section_id, name)
);
```

### settings
```sql
CREATE TABLE settings (
  key VARCHAR(100) PRIMARY KEY,
  value JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Initial data
INSERT INTO settings (key, value) VALUES
('project', '{
  "name": "Newhomes Ocean Park",
  "deadline": "2026-02-10",
  "timezone": "Asia/Ho_Chi_Minh"
}');
```

## 2.3 Database Views
```sql
-- Section with computed stats
CREATE VIEW section_stats AS
SELECT 
  s.*,
  COUNT(t.id) AS total_tasks,
  COUNT(t.id) FILTER (WHERE t.is_completed) AS completed_tasks,
  CASE 
    WHEN COUNT(t.id) = 0 THEN 0
    ELSE ROUND(COUNT(t.id) FILTER (WHERE t.is_completed)::NUMERIC / COUNT(t.id) * 100)
  END AS progress
FROM sections s
LEFT JOIN tasks t ON t.section_id = s.id
GROUP BY s.id;

-- Dashboard stats
CREATE VIEW dashboard_stats AS
SELECT 
  COUNT(*) AS total_tasks,
  COUNT(*) FILTER (WHERE is_completed) AS completed_tasks,
  ROUND(COUNT(*) FILTER (WHERE is_completed)::NUMERIC / NULLIF(COUNT(*), 0) * 100) AS overall_progress,
  COUNT(*) FILTER (WHERE priority = 'high' AND NOT is_completed) AS high_priority_pending
FROM tasks;
```

## 2.4 Row Level Security (RLS)
```sql
-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Public sections are viewable by everyone"
  ON sections FOR SELECT
  USING (true);

CREATE POLICY "Tasks viewable by authenticated users"
  ON tasks FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admins can do everything"
  ON tasks FOR ALL
  USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
  );
```

---

# 3. FOLDER STRUCTURE

```
newhomes-dashboard/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Dashboard (/)
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx            # Dashboard layout với sidebar
│   │   ├── [section]/page.tsx    # Dynamic section pages
│   │   └── tracking/page.tsx
│   ├── public/
│   │   └── [slug]/page.tsx       # Public pages
│   └── api/
│       ├── tasks/
│       │   ├── route.ts          # GET all, POST new
│       │   └── [id]/
│       │       ├── route.ts      # GET, PUT, DELETE
│       │       └── toggle/route.ts
│       ├── sections/
│       │   └── route.ts
│       ├── stats/
│       │   └── route.ts
│       └── search/
│           └── route.ts
│
├── components/
│   ├── ui/                       # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── checkbox.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── progress.tsx
│   │   └── ...
│   ├── layout/
│   │   ├── sidebar.tsx
│   │   ├── header.tsx
│   │   ├── mobile-nav.tsx
│   │   └── footer.tsx
│   ├── dashboard/
│   │   ├── stats-card.tsx
│   │   ├── progress-bar.tsx
│   │   ├── priority-tasks.tsx
│   │   └── countdown.tsx
│   ├── tasks/
│   │   ├── task-list.tsx
│   │   ├── task-item.tsx
│   │   ├── task-form.tsx
│   │   ├── task-group.tsx
│   │   └── task-filters.tsx
│   └── sections/
│       ├── section-header.tsx
│       ├── section-tabs.tsx
│       └── section-overview.tsx
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Browser client
│   │   ├── server.ts             # Server client
│   │   └── middleware.ts
│   ├── utils.ts                  # cn(), formatDate(), etc.
│   ├── constants.ts              # Colors, routes
│   └── validations.ts            # Zod schemas
│
├── hooks/
│   ├── use-tasks.ts
│   ├── use-sections.ts
│   ├── use-stats.ts
│   └── use-search.ts
│
├── types/
│   └── index.ts                  # TypeScript interfaces
│
├── styles/
│   └── globals.css               # Tailwind + custom CSS
│
├── public/
│   ├── favicon.ico
│   └── logo.svg
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── .env.local
├── .env.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

# 4. API ENDPOINTS

## 4.1 Tasks

### GET /api/tasks
```typescript
// Query params
?section=marketing
?status=completed|pending
?priority=high|medium|low
?phase=Phase 1

// Response
{
  tasks: Task[],
  total: number
}
```

### POST /api/tasks
```typescript
// Body
{
  title: string,
  section_id: string,
  group?: string,
  phase?: string,
  priority?: 'high' | 'medium' | 'low',
  due_date?: string,
  description?: string
}

// Response
{ task: Task }
```

### PUT /api/tasks/[id]
```typescript
// Body (partial update)
{
  title?: string,
  priority?: string,
  due_date?: string,
  ...
}

// Response
{ task: Task }
```

### PUT /api/tasks/[id]/toggle
```typescript
// Response
{
  task: {
    id: string,
    is_completed: boolean,
    completed_at: string | null
  }
}
```

### DELETE /api/tasks/[id]
```typescript
// Response
{ success: true, deleted_id: string }
```

## 4.2 Sections

### GET /api/sections
```typescript
// Response
{
  sections: (Section & {
    total_tasks: number,
    completed_tasks: number,
    progress: number
  })[]
}
```

### GET /api/sections/[slug]
```typescript
// Response
{
  section: Section,
  tasks: Task[],
  groups: TaskGroup[]
}
```

## 4.3 Stats

### GET /api/stats
```typescript
// Response
{
  overall_progress: number,
  total_tasks: number,
  completed_tasks: number,
  high_priority_pending: number,
  days_until_deadline: number,
  section_progress: {
    slug: string,
    title: string,
    progress: number
  }[]
}
```

## 4.4 Search

### GET /api/search
```typescript
// Query params
?q=zalo
?section=marketing

// Response
{
  results: {
    type: 'task' | 'content',
    id: string,
    title: string,
    section: { slug: string, title: string },
    highlight: string
  }[],
  total: number
}
```

---

# 5. AUTHENTICATION

## 5.1 Supabase Auth Setup
```typescript
// lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr'

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

## 5.2 Middleware
```typescript
// middleware.ts
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname
  
  // Public routes
  if (path.startsWith('/public') || path.startsWith('/auth')) {
    return NextResponse.next()
  }
  
  // Check auth
  const supabase = createServerClient(...)
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)']
}
```

---

# 6. ENVIRONMENT VARIABLES

```bash
# .env.local

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx

# App
NEXT_PUBLIC_APP_URL=https://newhomes-dashboard.vercel.app
NEXT_PUBLIC_APP_NAME="Newhomes Ocean Park"
NEXT_PUBLIC_DEADLINE=2026-02-10

# Optional: Google OAuth
GOOGLE_CLIENT_ID=xxx
GOOGLE_CLIENT_SECRET=xxx
```

---

# 7. DEPLOYMENT

## 7.1 Vercel Setup
```bash
# 1. Push to GitHub
git push origin main

# 2. Connect Vercel
# - Import project from GitHub
# - Add environment variables
# - Deploy

# 3. Custom domain (optional)
# - Add in Vercel dashboard
# - Update DNS records
```

## 7.2 Supabase Setup
```bash
# 1. Create project at supabase.com
# 2. Run migrations (SQL from Section 2)
# 3. Setup Auth (Email + Google)
# 4. Enable RLS
# 5. Copy API keys
```

## 7.3 CI/CD
- Auto deploy on push to `main`
- Preview deployments cho PRs
- Vercel handles build + CDN

---

# 8. SETUP COMMANDS

```bash
# 1. Create project
npx create-next-app@latest newhomes-dashboard \
  --typescript --tailwind --eslint --app

# 2. Install dependencies
cd newhomes-dashboard
npm install @supabase/supabase-js @supabase/ssr
npm install lucide-react date-fns fuse.js zod
npm install react-markdown remark-gfm

# 3. Setup shadcn/ui
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card checkbox dialog \
  input progress toast dropdown-menu tabs

# 4. Setup Prisma (optional)
npm install prisma @prisma/client
npx prisma init

# 5. Run dev server
npm run dev
```

---

*End of Architecture Specification*
