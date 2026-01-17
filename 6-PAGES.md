# PAGES SPECIFICATION
# Newhomes Ocean Park Dashboard

> **Version:** 2.0
> **Updated:** 17/01/2026

---

# MỤC LỤC

1. [Route Overview](#1-route-overview)
2. [Dashboard (Home)](#2-dashboard-home)
3. [Section Pages](#3-section-pages)
4. [Tracking Page](#4-tracking-page)
5. [Auth Pages](#5-auth-pages)
6. [Public Pages](#6-public-pages)
7. [Error Pages](#7-error-pages)

---

# 1. ROUTE OVERVIEW

## 1.1 Route Structure

```
app/
├── layout.tsx                    # Root layout
├── page.tsx                      # Dashboard (/)
├── (auth)/
│   ├── layout.tsx               # Auth layout (no sidebar)
│   ├── login/page.tsx           # /auth/login
│   └── logout/page.tsx          # /auth/logout
├── (dashboard)/
│   ├── layout.tsx               # Dashboard layout (with sidebar)
│   ├── marketing/page.tsx       # /marketing
│   ├── sales/page.tsx           # /sales
│   ├── operations/page.tsx      # /operations
│   ├── management/page.tsx      # /management
│   ├── resources/page.tsx       # /resources
│   └── tracking/page.tsx        # /tracking
├── public/
│   └── [slug]/page.tsx          # /public/:slug
├── not-found.tsx                # 404 page
└── error.tsx                    # Error boundary
```

## 1.2 Route Table

| Route | Page | Auth | Layout |
|-------|------|------|--------|
| `/` | Dashboard | Required | Dashboard |
| `/marketing` | Marketing Section | Required | Dashboard |
| `/sales` | Sales Section | Required | Dashboard |
| `/operations` | Operations Section | Required | Dashboard |
| `/management` | Management Section | Required | Dashboard |
| `/resources` | Resources Section | Required | Dashboard |
| `/tracking` | Tracking (Master Checklist) | Required | Dashboard |
| `/auth/login` | Login | Public | Auth |
| `/auth/logout` | Logout | Required | None |
| `/public/:slug` | Public Page | Public | Public |

## 1.3 Middleware

```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Public routes - no auth required
  const publicRoutes = ['/auth/login', '/public'];
  if (publicRoutes.some(route => path.startsWith(route))) {
    return NextResponse.next();
  }
  
  // Check auth for protected routes
  const session = await getSession(request);
  if (!session) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }
  
  return NextResponse.next();
}
```

---

# 2. DASHBOARD (HOME)

## 2.1 Overview

| Property | Value |
|----------|-------|
| Route | `/` |
| File | `app/page.tsx` |
| Auth | Required |
| Layout | Dashboard (with Sidebar) |

## 2.2 Page Purpose

Trang tổng quan dự án với:
- 4 stats cards (tiến độ, countdown, priority tasks, sections hoàn thành)
- Progress bars cho 6 sections
- List priority tasks
- Quick actions

## 2.3 Data Requirements

### API Calls
```typescript
// Single call to get all dashboard data
GET /api/stats

// Response includes:
// - stats (overall_progress, total_tasks, completed_tasks, high_priority_pending, days_until_deadline)
// - section_progress (array of 6 sections with progress)
// - priority_tasks (top 5 high priority/due soon tasks)
// - recent_completed (optional)
```

### Server-side Data Fetching
```typescript
// app/page.tsx
export default async function DashboardPage() {
  const stats = await api.stats.get();
  
  return (
    <PageWrapper>
      <PageHeader title="Dashboard" />
      <DashboardContent stats={stats} />
    </PageWrapper>
  );
}
```

## 2.4 Components Used

```
DashboardPage
├── PageWrapper
├── PageHeader
│   └── title: "Dashboard"
│   └── description: "Tổng quan dự án Newhomes Ocean Park"
├── StatsGrid (columns=4)
│   ├── StatsCard (Tiến độ tổng)
│   ├── StatsCard (Ngày còn lại)
│   ├── StatsCard (Ưu tiên cao)
│   └── StatsCard (Sections hoàn thành)
├── SectionProgressList
│   └── SectionProgressRow (x6)
├── PriorityTaskList
│   ├── TaskItem (x5)
│   └── "Xem tất cả" link
└── TaskFormDialog (for Add Task)
```

## 2.5 User Interactions

| Action | Trigger | Result |
|--------|---------|--------|
| Click stats card | Click on card | Navigate to relevant page |
| Click section progress | Click row | Navigate to `/[section]` |
| Toggle task | Click checkbox | Toggle completion, update progress |
| Add task | Click "+" button | Open TaskFormDialog |
| View all | Click "Xem tất cả" | Navigate to `/tracking` |

## 2.6 States

### Loading State
```tsx
<PageWrapper>
  <PageHeader.Skeleton />
  <StatsGrid>
    <StatsCard.Skeleton count={4} />
  </StatsGrid>
  <SectionProgressList.Skeleton count={6} />
  <PriorityTaskList.Skeleton count={5} />
</PageWrapper>
```

### Empty State
Không có empty state cho dashboard vì luôn có sections.

### Error State
```tsx
<ErrorState
  title="Không thể tải dữ liệu"
  message="Đã xảy ra lỗi khi tải dashboard. Vui lòng thử lại."
  onRetry={() => refetch()}
/>
```

## 2.7 Page Code Example

```tsx
// app/page.tsx
import { Suspense } from 'react';
import { PageWrapper } from '@/components/layout/page-wrapper';
import { PageHeader } from '@/components/layout/page-header';
import { StatsGrid, StatsCard } from '@/components/dashboard/stats';
import { SectionProgressList } from '@/components/dashboard/section-progress';
import { PriorityTaskList } from '@/components/dashboard/priority-tasks';
import { api } from '@/lib/api/client';
import { calculateDaysUntil } from '@/lib/utils';
import { PROJECT_DEADLINE } from '@/types';

export default async function DashboardPage() {
  const { data } = await api.stats.get();
  const { stats, section_progress, priority_tasks } = data;
  
  return (
    <PageWrapper>
      <PageHeader
        title="Dashboard"
        description="Tổng quan dự án Newhomes Ocean Park"
      />
      
      {/* Stats Cards */}
      <StatsGrid columns={4}>
        <StatsCard
          icon="📊"
          title="Tiến độ tổng"
          value={`${stats.overall_progress}%`}
        />
        <StatsCard
          icon="📅"
          title="Còn lại"
          value={`${stats.days_until_deadline} ngày`}
        />
        <StatsCard
          icon="🔴"
          title="Ưu tiên cao"
          value={stats.high_priority_pending}
        />
        <StatsCard
          icon="✅"
          title="Hoàn thành"
          value={`${stats.completed_tasks}/${stats.total_tasks}`}
        />
      </StatsGrid>
      
      {/* Section Progress */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold mb-4">Tiến độ theo mảng</h2>
        <SectionProgressList sections={section_progress} />
      </section>
      
      {/* Priority Tasks */}
      <section className="mt-8">
        <PriorityTaskList
          title="Việc cần làm ưu tiên"
          tasks={priority_tasks}
          maxItems={5}
        />
      </section>
    </PageWrapper>
  );
}
```

---

# 3. SECTION PAGES

## 3.1 Overview

Tất cả 6 section pages có cùng layout và behavior, chỉ khác data.

| Section | Route | Slug |
|---------|-------|------|
| Marketing | `/marketing` | `marketing` |
| Sales | `/sales` | `sales` |
| Operations | `/operations` | `operations` |
| Management | `/management` | `management` |
| Resources | `/resources` | `resources` |
| Tracking | `/tracking` | `tracking` |

## 3.2 Page Structure

| Property | Value |
|----------|-------|
| Route | `/[section]` |
| File | `app/(dashboard)/[section]/page.tsx` |
| Auth | Required |
| Layout | Dashboard |

## 3.3 Data Requirements

### API Call
```typescript
GET /api/sections/:slug

// Response includes:
// - section (info + stats)
// - groups (task groups with tasks)
// - kpis (section KPIs)
// - documents (related docs)
```

### Dynamic Route
```typescript
// app/(dashboard)/[section]/page.tsx
interface PageProps {
  params: { section: string };
  searchParams: { tab?: string };
}

export default async function SectionPage({ params, searchParams }: PageProps) {
  const { section: slug } = params;
  const activeTab = searchParams.tab || 'tasks';
  
  const { data } = await api.sections.get(slug);
  
  return (
    <PageWrapper>
      <SectionHeader section={data.section} />
      <SectionTabs activeTab={activeTab} />
      <TabContent tab={activeTab} data={data} />
    </PageWrapper>
  );
}
```

## 3.4 Components Used

```
SectionPage
├── PageWrapper
├── SectionHeader
│   ├── Icon + Title
│   ├── Description
│   ├── Progress bar
│   └── Add Task button
├── SectionTabs
│   ├── Tasks (default)
│   ├── Overview
│   ├── KPIs
│   └── Tài liệu
└── TabContent
    ├── (tab=tasks) TaskList grouped by TaskGroup
    ├── (tab=overview) SectionOverview (markdown)
    ├── (tab=kpis) KpiTable
    └── (tab=documents) DocumentList
```

## 3.5 Tab: Tasks

### Data
```typescript
interface TasksTabProps {
  groups: TaskGroupWithTasks[];
}
```

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│ SETUP                              17-18/01       2/2 ✓    │
├─────────────────────────────────────────────────────────────┤
│ ☑ Setup GitHub repo structure                              │
│ ☑ Chốt design tokens & UI specs                            │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ WEBSITE                            19-21/01       0/4      │
├─────────────────────────────────────────────────────────────┤
│ ○ Audit website hiện tại                        📅 19/01   │
│ ○ Fix mobile responsive               🔴 HIGH   📅 20/01   │
│ ○ Chuẩn hóa CTA → Zalo OA            🔴 HIGH   📅 21/01   │
│ ○ Thêm Trust signals                            📅 21/01   │
└─────────────────────────────────────────────────────────────┘
```

### Component
```tsx
<div className="space-y-6">
  {groups.map((group) => (
    <TaskGroup
      key={group.id}
      group={group}
      onToggle={handleToggle}
      isCollapsible
      defaultExpanded
    />
  ))}
</div>
```

## 3.6 Tab: Overview

### Data
```typescript
interface OverviewTabProps {
  content: string; // Markdown
}
```

### Component
```tsx
<SectionOverview content={section.overview_content} />
```

### Markdown Rendering
```tsx
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

<ReactMarkdown
  remarkPlugins={[remarkGfm]}
  className="prose prose-sm max-w-none"
>
  {content}
</ReactMarkdown>
```

## 3.7 Tab: KPIs

### Data
```typescript
interface KpisTabProps {
  kpis: Kpi[];
}
```

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│ Metric          │ Target        │ Actual    │ Status       │
├─────────────────────────────────────────────────────────────┤
│ Reach/tuần      │ 500-1000      │ -         │ ⏳ Pending   │
│ Leads/tuần      │ 50-100        │ -         │ ⏳ Pending   │
│ CPL             │ < 500k VND    │ -         │ ⏳ Pending   │
│ Response time   │ < 15 phút     │ -         │ ⏳ Pending   │
└─────────────────────────────────────────────────────────────┘
```

### Component
```tsx
<KpiTable kpis={kpis} editable={isAdmin} onUpdate={handleUpdateKpi} />
```

## 3.8 Tab: Tài liệu

### Data
```typescript
interface DocumentsTabProps {
  documents: DocumentLink[];
}
```

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│ ✅ Kế hoạch bán hàng A-Z                           [View]  │
│ 🔄 SaleKit 21 trang (đang update)                  [View]  │
│ ⏳ Bảng báo giá interactive                        [View]  │
└─────────────────────────────────────────────────────────────┘

[+ Thêm tài liệu]
```

### Component
```tsx
<DocumentList
  documents={documents}
  onAdd={() => setShowAddDoc(true)}
  onEdit={handleEditDoc}
/>
```

## 3.9 User Interactions

| Action | Trigger | Result |
|--------|---------|--------|
| Switch tab | Click tab | Update URL `?tab=...`, show tab content |
| Toggle task | Click checkbox | Toggle, update group progress |
| Add task | Click "+" | Open TaskFormDialog with section pre-selected |
| Edit task | Click task menu > Edit | Open TaskFormDialog in edit mode |
| Delete task | Click task menu > Delete | Confirm dialog, then delete |
| Update KPI | Click KPI value (editable) | Inline edit, save |

## 3.10 URL State

```
/marketing                 → Tasks tab (default)
/marketing?tab=tasks       → Tasks tab
/marketing?tab=overview    → Overview tab
/marketing?tab=kpis        → KPIs tab
/marketing?tab=documents   → Documents tab
```

---

# 4. TRACKING PAGE

## 4.1 Overview

| Property | Value |
|----------|-------|
| Route | `/tracking` |
| File | `app/(dashboard)/tracking/page.tsx` |
| Auth | Required |
| Layout | Dashboard |

## 4.2 Page Purpose

Master checklist với tất cả tasks từ mọi sections, grouped by Phase.

## 4.3 Data Requirements

### API Call
```typescript
GET /api/tasks?sort_by=due_date&sort_order=asc

// OR
GET /api/sections/tracking
// Returns all tasks grouped by phase
```

## 4.4 Components Used

```
TrackingPage
├── PageWrapper
├── PageHeader
│   ├── Title: "Tracking"
│   ├── Description: "Master checklist, timeline, milestones"
│   └── Countdown badge (24 ngày)
├── TaskFilters
│   ├── Section filter (All, Marketing, Sales...)
│   ├── Status filter (All, Pending, Completed, Overdue)
│   ├── Priority filter (All, High, Medium, Low)
│   └── Search input
├── TimelineView (optional)
│   ├── Phase 1 marker
│   ├── Phase 2 marker
│   └── ...
└── TaskList (grouped by Phase)
    ├── TaskGroup "Phase 1: Setup"
    │   └── TaskItem (x tasks)
    ├── TaskGroup "Phase 2: Marketing"
    │   └── TaskItem (x tasks)
    └── ...
```

## 4.5 Layout

```
┌─────────────────────────────────────────────────────────────┐
│ ✅ Tracking                                                 │
│ Master checklist, timeline, milestones                      │
│ 🎯 Deadline: 10/02/2026 (24 ngày còn lại)                  │
├─────────────────────────────────────────────────────────────┤
│ [All] [Marketing] [Sales] [Ops] [Mgmt]  🔍 Search...       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ TIMELINE                                                    │
│ ● Phase 1: Setup         17-18/01 ────────────── 100%      │
│ ○ Phase 2: Marketing     19-26/01 ────────────── 30%       │
│ ○ Phase 3: Sales         27/01-03/02 ─────────── 0%        │
│ ○ Phase 4: Operations    04-07/02 ───────────── 0%         │
│ ○ Phase 5: Final         08-10/02 ───────────── 0%         │
│ ◎ 🚀 Restart Ads         21/02                              │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ ALL TASKS (52)                             Sort: Due date ▼ │
│─────────────────────────────────────────────────────────────│
│                                                             │
│ ── PHASE 1: SETUP (17-18/01) ── 4/4 ✓                      │
│                                                             │
│ ☑ Setup GitHub repo              📣 Marketing    17/01     │
│ ☑ Chốt design tokens             📣 Marketing    17/01     │
│ ☑ Setup Supabase project         ⚙️ Operations   18/01     │
│ ☑ Deploy dashboard to Vercel     ⚙️ Operations   18/01     │
│                                                             │
│ ── PHASE 2: MARKETING (19-26/01) ── 0/12                   │
│                                                             │
│ ○ Audit website hiện tại         📣 Marketing    19/01     │
│ ○ Fix mobile responsive    🔴    📣 Marketing    20/01     │
│ ○ Chuẩn hóa CTA → Zalo OA  🔴    📣 Marketing    21/01     │
│ ...                                                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 4.6 Filters

### Filter State
```typescript
interface TrackingFilters {
  section: SectionSlug | 'all';
  status: 'all' | 'pending' | 'completed' | 'overdue';
  priority: TaskPriority | 'all';
  phase: ProjectPhase | 'all';
  search: string;
}
```

### URL State
```
/tracking                                    → All tasks
/tracking?section=marketing                  → Marketing only
/tracking?status=pending&priority=high       → Pending + High priority
/tracking?search=zalo                        → Search "zalo"
```

## 4.7 User Interactions

| Action | Trigger | Result |
|--------|---------|--------|
| Filter by section | Click section tab | Filter tasks, update URL |
| Filter by status | Select status | Filter tasks |
| Filter by priority | Select priority | Filter tasks |
| Search | Type in search | Filter tasks (debounced) |
| Toggle task | Click checkbox | Toggle, update progress |
| Clear filters | Click "Clear" | Reset all filters |

---

# 5. AUTH PAGES

## 5.1 Login Page

### Overview

| Property | Value |
|----------|-------|
| Route | `/auth/login` |
| File | `app/(auth)/login/page.tsx` |
| Auth | Public |
| Layout | Auth (centered, no sidebar) |

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    🏠 NEWHOMES                              │
│                    Ocean Park                               │
│                                                             │
│              ┌─────────────────────────┐                   │
│              │                         │                   │
│              │  Email                  │                   │
│              │  ┌───────────────────┐  │                   │
│              │  │                   │  │                   │
│              │  └───────────────────┘  │                   │
│              │                         │                   │
│              │  Password               │                   │
│              │  ┌───────────────────┐  │                   │
│              │  │                   │  │                   │
│              │  └───────────────────┘  │                   │
│              │                         │                   │
│              │  ☐ Ghi nhớ đăng nhập    │                   │
│              │                         │                   │
│              │  [    Đăng nhập     ]   │                   │
│              │                         │                   │
│              │  ─── hoặc ───           │                   │
│              │                         │                   │
│              │  [G] Đăng nhập Google   │                   │
│              │                         │                   │
│              └─────────────────────────┘                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Components
```
LoginPage
├── Logo
├── Card
│   ├── Title: "Đăng nhập"
│   ├── LoginForm
│   │   ├── Input (email)
│   │   ├── Input (password)
│   │   ├── Checkbox (remember me)
│   │   └── Button (submit)
│   ├── Divider
│   └── GoogleLoginButton
└── Footer link (forgot password)
```

### Form Validation
```typescript
const loginSchema = z.object({
  email: z.string().email('Email không hợp lệ'),
  password: z.string().min(6, 'Mật khẩu tối thiểu 6 ký tự'),
  remember_me: z.boolean().optional(),
});
```

### Auth Flow
```
1. User enters email/password
2. Submit → POST /api/auth/login
3. Success → Set cookies, redirect to /
4. Error → Show error message
```

## 5.2 Logout

### Overview

| Property | Value |
|----------|-------|
| Route | `/auth/logout` |
| Action | POST /api/auth/logout, clear cookies, redirect to /auth/login |

---

# 6. PUBLIC PAGES

## 6.1 Overview

Public pages cho phép share một số nội dung cho khách hàng xem mà không cần login.

| Property | Value |
|----------|-------|
| Route | `/public/:slug` |
| File | `app/public/[slug]/page.tsx` |
| Auth | Public |
| Layout | Public (minimal, no sidebar) |

## 6.2 Available Public Pages

| Slug | Content |
|------|---------|
| `process` | Quy trình thi công 8 bước |
| `timeline` | Timeline mẫu |
| `portfolio` | Case studies |

## 6.3 Layout
```
┌─────────────────────────────────────────────────────────────┐
│  🏠 NEWHOMES Ocean Park                                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Content here...                                            │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  © 2026 Newhomes. Liên hệ: 0xxx.xxx.xxx                    │
└─────────────────────────────────────────────────────────────┘
```

---

# 7. ERROR PAGES

## 7.1 404 Not Found

### File
`app/not-found.tsx`

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         404                                 │
│                                                             │
│              Trang bạn tìm không tồn tại                   │
│                                                             │
│              [Về trang chủ]                                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 7.2 Error Boundary

### File
`app/error.tsx`

### Code
```tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex-center min-h-screen">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Đã xảy ra lỗi</h2>
        <p className="text-muted-foreground mb-6">
          {error.message || 'Vui lòng thử lại sau'}
        </p>
        <Button onClick={() => reset()}>Thử lại</Button>
      </div>
    </div>
  );
}
```

---

# APPENDIX

## A. Page Metadata

```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: {
    template: '%s | Newhomes Ocean Park',
    default: 'Dashboard | Newhomes Ocean Park',
  },
  description: 'Quản lý dự án Newhomes Ocean Park',
};

// app/page.tsx
export const metadata: Metadata = {
  title: 'Dashboard',
};

// app/(dashboard)/[section]/page.tsx
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const section = SECTION_CONFIG[params.section as SectionSlug];
  return {
    title: section?.title || 'Section',
  };
}
```

## B. Loading States

```typescript
// app/loading.tsx (global)
export default function Loading() {
  return (
    <div className="flex-center min-h-screen">
      <Spinner />
    </div>
  );
}

// app/(dashboard)/[section]/loading.tsx
export default function SectionLoading() {
  return (
    <PageWrapper>
      <SectionHeader.Skeleton />
      <SectionTabs.Skeleton />
      <TaskList.Skeleton count={5} />
    </PageWrapper>
  );
}
```

## C. Suspense Boundaries

```tsx
// Dashboard page with suspense
export default function DashboardPage() {
  return (
    <PageWrapper>
      <PageHeader title="Dashboard" />
      
      <Suspense fallback={<StatsGrid.Skeleton />}>
        <StatsSection />
      </Suspense>
      
      <Suspense fallback={<SectionProgressList.Skeleton />}>
        <ProgressSection />
      </Suspense>
      
      <Suspense fallback={<PriorityTaskList.Skeleton />}>
        <PrioritySection />
      </Suspense>
    </PageWrapper>
  );
}
```

---

*End of Pages Specification*
