# COMPONENTS SPECIFICATION
# Newhomes Ocean Park Dashboard

> **Version:** 2.0
> **Updated:** 17/01/2026

---

# MỤC LỤC

1. [Layout Components](#1-layout-components)
2. [Dashboard Components](#2-dashboard-components)
3. [Task Components](#3-task-components)
4. [Section Components](#4-section-components)
5. [Form Components](#5-form-components)
6. [Feedback Components](#6-feedback-components)
7. [Common UI Components](#7-common-ui-components)

---

# 1. LAYOUT COMPONENTS

## 1.1 Sidebar

### Mô tả
Navigation sidebar chính của ứng dụng, chứa logo, menu items, và user info.

### Props
```typescript
interface SidebarProps {
  currentPath: string;          // Current route path
  isCollapsed?: boolean;        // Collapsed state (icons only)
  onToggle?: () => void;        // Toggle collapse callback
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
}
```

### Dependencies
- `lucide-react`: Home, BarChart3, ShoppingBag, Settings, FolderOpen, CheckSquare, ChevronLeft
- `next/link`
- `next/image`

### File Path
`components/layout/sidebar.tsx`

### Code Example
```tsx
import { Sidebar } from '@/components/layout/sidebar';

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex">
      <Sidebar
        currentPath={pathname}
        isCollapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        user={{ name: 'Huanglu', email: 'huanglu@newhomes.vn' }}
      />
      <main className={cn(
        'main-content',
        collapsed && 'main-content-sidebar-collapsed'
      )}>
        {children}
      </main>
    </div>
  );
}
```

### Variants
| Variant | Class | Mô tả |
|---------|-------|-------|
| Default | `.sidebar` | Full width (240px) |
| Collapsed | `.sidebar-collapsed` | Icons only (64px) |
| Mobile | `.sidebar.open` | Full screen overlay |

### Navigation Items
```typescript
const navItems: NavItem[] = [
  { slug: 'dashboard', title: 'Dashboard', icon: 'Home', href: '/' },
  { slug: 'marketing', title: 'Marketing', icon: 'Megaphone', href: '/marketing' },
  { slug: 'sales', title: 'Sales', icon: 'Briefcase', href: '/sales' },
  { slug: 'operations', title: 'Operations', icon: 'Settings', href: '/operations' },
  { slug: 'management', title: 'Management', icon: 'ClipboardList', href: '/management' },
  { slug: 'resources', title: 'Resources', icon: 'FolderOpen', href: '/resources' },
  { slug: 'tracking', title: 'Tracking', icon: 'CheckSquare', href: '/tracking' },
];
```

---

## 1.2 Header

### Mô tả
Top header với title, search trigger, và user menu.

### Props
```typescript
interface HeaderProps {
  title?: string;               // Page title
  showSearch?: boolean;         // Show search button
  showUser?: boolean;           // Show user avatar
  onMenuClick?: () => void;     // Mobile menu toggle
  onSearchClick?: () => void;   // Open search modal
  breadcrumbs?: BreadcrumbItem[];
}

interface BreadcrumbItem {
  label: string;
  href?: string;
}
```

### Dependencies
- `lucide-react`: Menu, Search, Bell, User
- `@/components/ui/button`
- `@/components/ui/avatar`
- `@/components/ui/dropdown-menu`

### File Path
`components/layout/header.tsx`

### Code Example
```tsx
<Header
  title="Marketing"
  showSearch
  showUser
  breadcrumbs={[
    { label: 'Dashboard', href: '/' },
    { label: 'Marketing' }
  ]}
  onSearchClick={() => setSearchOpen(true)}
/>
```

---

## 1.3 PageWrapper

### Mô tả
Wrapper component cho page content với consistent padding và max-width.

### Props
```typescript
interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}
```

### File Path
`components/layout/page-wrapper.tsx`

### Code Example
```tsx
<PageWrapper maxWidth="lg">
  <PageHeader title="Marketing" />
  <div className="grid gap-6">
    {/* Content */}
  </div>
</PageWrapper>
```

---

## 1.4 PageHeader

### Mô tả
Header của mỗi page với title, description, và actions.

### Props
```typescript
interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: string;                // Emoji or Lucide icon name
  actions?: React.ReactNode;    // Action buttons
  badge?: {
    label: string;
    variant: 'success' | 'warning' | 'danger' | 'info';
  };
}
```

### File Path
`components/layout/page-header.tsx`

### Code Example
```tsx
<PageHeader
  icon="📣"
  title="Marketing"
  description="Tìm khách: Ads, SEO, Content, Zalo OA"
  actions={
    <Button onClick={() => setShowAddTask(true)}>
      <Plus className="w-4 h-4 mr-2" />
      Thêm Task
    </Button>
  }
/>
```

---

## 1.5 MobileNav

### Mô tả
Bottom navigation bar cho mobile.

### Props
```typescript
interface MobileNavProps {
  currentPath: string;
  items?: NavItem[];
}
```

### File Path
`components/layout/mobile-nav.tsx`

### Code Example
```tsx
// Hiển thị ở mobile (<768px)
<MobileNav currentPath={pathname} />
```

---

# 2. DASHBOARD COMPONENTS

## 2.1 StatsCard

### Mô tả
Card hiển thị một metric với icon, value, label, và optional trend.

### Props
```typescript
interface StatsCardProps {
  title: string;                // Label (e.g., "Tiến độ tổng")
  value: string | number;       // Main value (e.g., "43%")
  subtitle?: string;            // Additional info
  icon?: React.ReactNode;       // Icon component
  iconBg?: string;              // Icon background color class
  trend?: {
    value: number;              // +5 or -3
    label: string;              // "so với tuần trước"
    isPositive: boolean;
  };
  onClick?: () => void;
  className?: string;
}
```

### Dependencies
- `lucide-react`: TrendingUp, TrendingDown
- `@/lib/utils`: cn

### File Path
`components/dashboard/stats-card.tsx`

### Code Example
```tsx
<StatsCard
  icon={<Percent className="w-5 h-5" />}
  iconBg="bg-primary/10 text-primary"
  title="Tiến độ tổng"
  value="43%"
  trend={{
    value: 5,
    label: "so với tuần trước",
    isPositive: true
  }}
/>
```

### Variants
| Variant | Icon BG | Use Case |
|---------|---------|----------|
| Progress | `bg-primary/10` | Tiến độ |
| Days | `bg-status-warning/10` | Countdown |
| Priority | `bg-status-danger/10` | High priority count |
| Files | `bg-status-info/10` | Completed sections |

---

## 2.2 StatsGrid

### Mô tả
Grid container cho nhiều StatsCard.

### Props
```typescript
interface StatsGridProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;          // Grid columns
  className?: string;
}
```

### File Path
`components/dashboard/stats-grid.tsx`

### Code Example
```tsx
<StatsGrid columns={4}>
  <StatsCard title="Tiến độ" value="43%" />
  <StatsCard title="Còn lại" value="24 ngày" />
  <StatsCard title="Ưu tiên cao" value="5" />
  <StatsCard title="Hoàn thành" value="8/25" />
</StatsGrid>
```

---

## 2.3 SectionProgressRow

### Mô tả
Một row hiển thị progress của một section với icon, title, progress bar, và percentage.

### Props
```typescript
interface SectionProgressRowProps {
  section: {
    slug: SectionSlug;
    title: string;
    icon: string;
    progress: number;           // 0-100
    totalTasks: number;
    completedTasks: number;
  };
  onClick?: () => void;
  showDetails?: boolean;        // Show task counts
}
```

### Dependencies
- `@/components/ui/progress`
- `next/link`

### File Path
`components/dashboard/section-progress-row.tsx`

### Code Example
```tsx
<SectionProgressRow
  section={{
    slug: 'marketing',
    title: 'Marketing',
    icon: '📣',
    progress: 30,
    totalTasks: 23,
    completedTasks: 7
  }}
  onClick={() => router.push('/marketing')}
  showDetails
/>

// Renders:
// 📣 Marketing     ████████░░░░░░░░░░  30%  (7/23)
```

---

## 2.4 SectionProgressList

### Mô tả
List container cho nhiều SectionProgressRow.

### Props
```typescript
interface SectionProgressListProps {
  sections: SectionProgress[];
  onSectionClick?: (slug: SectionSlug) => void;
  showDetails?: boolean;
  title?: string;
}
```

### File Path
`components/dashboard/section-progress-list.tsx`

### Code Example
```tsx
<SectionProgressList
  title="Tiến độ theo mảng"
  sections={sectionProgress}
  onSectionClick={(slug) => router.push(`/${slug}`)}
  showDetails
/>
```

---

## 2.5 PriorityTaskList

### Mô tả
List các task ưu tiên cao hoặc sắp đến hạn trên dashboard.

### Props
```typescript
interface PriorityTaskListProps {
  tasks: TaskWithSection[];
  title?: string;
  maxItems?: number;            // Limit số task hiển thị
  onTaskToggle?: (task: Task) => void;
  onViewAll?: () => void;
  emptyMessage?: string;
}
```

### File Path
`components/dashboard/priority-task-list.tsx`

### Code Example
```tsx
<PriorityTaskList
  title="Việc cần làm ưu tiên"
  tasks={priorityTasks}
  maxItems={5}
  onTaskToggle={handleToggle}
  onViewAll={() => router.push('/tracking')}
/>
```

---

## 2.6 Countdown

### Mô tả
Countdown hiển thị số ngày còn lại đến deadline.

### Props
```typescript
interface CountdownProps {
  targetDate: string | Date;    // Deadline date
  label?: string;
  showDays?: boolean;
  showHours?: boolean;
  variant?: 'default' | 'compact' | 'large';
  className?: string;
}
```

### File Path
`components/dashboard/countdown.tsx`

### Code Example
```tsx
<Countdown
  targetDate="2026-02-10"
  label="Deadline"
  variant="large"
/>

// Renders: 24 ngày còn lại
```

---

# 3. TASK COMPONENTS

## 3.1 TaskItem

### Mô tả
Single task item với checkbox, title, metadata (priority, due date, section).

### Props
```typescript
interface TaskItemProps {
  task: Task | TaskWithSection;
  showSection?: boolean;        // Show section badge
  showGroup?: boolean;          // Show group name
  showDueDate?: boolean;
  showPriority?: boolean;
  showDescription?: boolean;
  onToggle?: (task: Task) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  isLoading?: boolean;          // Loading state for toggle
  className?: string;
}
```

### Dependencies
- `@/components/ui/checkbox`
- `@/components/task/priority-badge`
- `@/components/task/due-date-badge`
- `lucide-react`: MoreHorizontal, Edit, Trash2

### File Path
`components/task/task-item.tsx`

### Code Example
```tsx
<TaskItem
  task={task}
  showSection
  showPriority
  showDueDate
  onToggle={handleToggle}
  onEdit={() => openEditModal(task)}
  onDelete={() => openDeleteConfirm(task)}
/>
```

### States
| State | Class | Visual |
|-------|-------|--------|
| Default | `.task-item` | Normal |
| Completed | `.task-item-completed` | Opacity 60%, strikethrough |
| Overdue | `.task-item-overdue` | Red left border |
| Due Soon | `.task-item-due-soon` | Yellow left border |
| Loading | - | Checkbox disabled, spinner |

---

## 3.2 TaskList

### Mô tả
List container cho nhiều TaskItem.

### Props
```typescript
interface TaskListProps {
  tasks: Task[] | TaskWithSection[];
  showSection?: boolean;
  showGroup?: boolean;
  groupBy?: 'none' | 'group' | 'priority' | 'status';
  sortBy?: 'due_date' | 'priority' | 'created_at';
  emptyMessage?: string;
  emptyAction?: {
    label: string;
    onClick: () => void;
  };
  onToggle?: (task: Task) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  isLoading?: boolean;
  className?: string;
}
```

### File Path
`components/task/task-list.tsx`

### Code Example
```tsx
<TaskList
  tasks={tasks}
  groupBy="group"
  sortBy="due_date"
  showPriority
  showDueDate
  onToggle={handleToggle}
  emptyMessage="Không có task nào"
  emptyAction={{
    label: "Thêm task đầu tiên",
    onClick: () => setShowAddTask(true)
  }}
/>
```

---

## 3.3 TaskGroup

### Mô tả
Group container cho các tasks cùng group (e.g., "Website", "Zalo OA").

### Props
```typescript
interface TaskGroupProps {
  group: {
    name: string;
    dateRange?: string;         // "19-21/01"
    tasks: Task[];
  };
  onToggle?: (task: Task) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  isCollapsible?: boolean;
  defaultExpanded?: boolean;
}
```

### Dependencies
- `@/components/ui/collapsible`
- `lucide-react`: ChevronDown

### File Path
`components/task/task-group.tsx`

### Code Example
```tsx
<TaskGroup
  group={{
    name: "Website",
    dateRange: "19-21/01",
    tasks: websiteTasks
  }}
  isCollapsible
  defaultExpanded
  onToggle={handleToggle}
/>

// Renders:
// ┌─────────────────────────────────────┐
// │ WEBSITE          19-21/01    3/4 ✓ │
// ├─────────────────────────────────────┤
// │ ☑ Audit website                    │
// │ ☑ Fix mobile responsive            │
// │ ○ Chuẩn hóa CTA                    │
// └─────────────────────────────────────┘
```

---

## 3.4 TaskFilters

### Mô tả
Filter controls cho task list (section, status, priority, search).

### Props
```typescript
interface TaskFiltersProps {
  filters: {
    section?: SectionSlug;
    status?: 'all' | 'pending' | 'completed' | 'overdue';
    priority?: TaskPriority | 'all';
    search?: string;
  };
  onChange: (filters: TaskFiltersProps['filters']) => void;
  sections?: Section[];         // Available sections for filter
  showSectionFilter?: boolean;
  showStatusFilter?: boolean;
  showPriorityFilter?: boolean;
  showSearch?: boolean;
}
```

### Dependencies
- `@/components/ui/select`
- `@/components/ui/input`
- `lucide-react`: Search, Filter, X

### File Path
`components/task/task-filters.tsx`

### Code Example
```tsx
<TaskFilters
  filters={filters}
  onChange={setFilters}
  sections={sections}
  showSectionFilter
  showStatusFilter
  showPriorityFilter
  showSearch
/>
```

---

## 3.5 PriorityBadge

### Mô tả
Badge hiển thị priority level của task.

### Props
```typescript
interface PriorityBadgeProps {
  priority: TaskPriority;       // 'high' | 'medium' | 'low'
  size?: 'sm' | 'md';
  showLabel?: boolean;          // Show text label
  showDot?: boolean;            // Show colored dot only
}
```

### File Path
`components/task/priority-badge.tsx`

### Code Example
```tsx
// Full badge
<PriorityBadge priority="high" showLabel />
// Renders: 🔴 Cao

// Dot only
<PriorityBadge priority="high" showDot />
// Renders: 🔴

// Compact
<PriorityBadge priority="high" size="sm" />
```

### Variants
| Priority | Color | Label |
|----------|-------|-------|
| high | `bg-priority-high-bg text-priority-high-text` | Cao |
| medium | `bg-priority-medium-bg text-priority-medium-text` | TB |
| low | `bg-priority-low-bg text-priority-low-text` | Thấp |

---

## 3.6 DueDateBadge

### Mô tả
Badge hiển thị due date với relative time và status color.

### Props
```typescript
interface DueDateBadgeProps {
  dueDate: string | null;       // ISO date string
  isCompleted?: boolean;
  showIcon?: boolean;
  showRelative?: boolean;       // "2 ngày nữa" vs "Jan 20"
  format?: 'short' | 'long';    // "20/01" vs "20 tháng 1"
}
```

### Dependencies
- `date-fns`: format, formatDistanceToNow, isPast, differenceInDays
- `lucide-react`: Calendar, AlertCircle

### File Path
`components/task/due-date-badge.tsx`

### Code Example
```tsx
<DueDateBadge dueDate="2026-01-20" showRelative />
// Renders: 📅 3 ngày nữa

<DueDateBadge dueDate="2026-01-15" />
// Renders: ⚠️ Quá hạn (red)
```

### States
| State | Color | Icon |
|-------|-------|------|
| Normal | `text-muted-foreground` | Calendar |
| Due Soon (≤3 days) | `text-status-warning` | Calendar |
| Overdue | `text-status-danger` | AlertCircle |
| Completed | `text-muted-foreground` (dim) | Check |

---

## 3.7 TaskCheckbox

### Mô tả
Custom checkbox cho task với animation.

### Props
```typescript
interface TaskCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  isLoading?: boolean;
  size?: 'sm' | 'md' | 'lg';
}
```

### File Path
`components/task/task-checkbox.tsx`

### Code Example
```tsx
<TaskCheckbox
  checked={task.is_completed}
  onChange={(checked) => handleToggle(task, checked)}
  isLoading={isToggling}
/>
```

---

# 4. SECTION COMPONENTS

## 4.1 SectionHeader

### Mô tả
Header cho section page với icon, title, progress, và actions.

### Props
```typescript
interface SectionHeaderProps {
  section: SectionWithStats;
  onAddTask?: () => void;
  className?: string;
}
```

### File Path
`components/section/section-header.tsx`

### Code Example
```tsx
<SectionHeader
  section={section}
  onAddTask={() => setShowAddTask(true)}
/>

// Renders:
// 📣 Marketing                              [+ Task]
// Tìm khách: Ads, SEO, Content, Zalo OA
// 
// Tiến độ: 30%  ████████░░░░░░░░░░  7/23 tasks
```

---

## 4.2 SectionTabs

### Mô tả
Tab navigation cho section page (Tasks, Overview, KPIs, Tài liệu).

### Props
```typescript
interface SectionTabsProps {
  activeTab: SectionTab;        // 'tasks' | 'overview' | 'kpis' | 'documents'
  onChange: (tab: SectionTab) => void;
  counts?: {
    tasks?: number;
    documents?: number;
  };
}
```

### Dependencies
- `@/components/ui/tabs`

### File Path
`components/section/section-tabs.tsx`

### Code Example
```tsx
<SectionTabs
  activeTab={activeTab}
  onChange={setActiveTab}
  counts={{ tasks: 23, documents: 5 }}
/>

// Renders:
// [Tasks (23)] [Overview] [KPIs] [Tài liệu (5)]
```

---

## 4.3 SectionOverview

### Mô tả
Render markdown content cho section overview.

### Props
```typescript
interface SectionOverviewProps {
  content: string;              // Markdown content
  className?: string;
}
```

### Dependencies
- `react-markdown`
- `remark-gfm`

### File Path
`components/section/section-overview.tsx`

### Code Example
```tsx
<SectionOverview content={section.overview_content} />
```

---

## 4.4 KpiTable

### Mô tả
Table hiển thị KPIs của section.

### Props
```typescript
interface KpiTableProps {
  kpis: Kpi[];
  editable?: boolean;
  onUpdate?: (kpi: Kpi, value: string) => void;
}

// Kpi type
interface Kpi {
  metric: string;               // "Reach/tuần"
  target: string;               // "500-1000"
  current: string | null;       // Actual value
  status: KpiStatus;            // 'good' | 'warning' | 'bad' | 'pending'
}
```

### File Path
`components/section/kpi-table.tsx`

### Code Example
```tsx
<KpiTable
  kpis={[
    { metric: "Reach/tuần", target: "500-1000", current: null, status: "pending" },
    { metric: "CPL", target: "< 500k", current: "450k", status: "good" },
  ]}
  editable
  onUpdate={handleUpdateKpi}
/>

// Renders:
// | Metric      | Target    | Actual | Status  |
// |-------------|-----------|--------|---------|
// | Reach/tuần  | 500-1000  | -      | Pending |
// | CPL         | < 500k    | 450k   | ✓ Good  |
```

---

## 4.5 DocumentList

### Mô tả
List các tài liệu/links của section.

### Props
```typescript
interface DocumentListProps {
  documents: DocumentLink[];
  onAdd?: () => void;
  onEdit?: (doc: DocumentLink) => void;
  onDelete?: (doc: DocumentLink) => void;
}

interface DocumentLink {
  id: string;
  title: string;
  url: string | null;
  status: 'done' | 'in_progress' | 'not_started';
}
```

### File Path
`components/section/document-list.tsx`

### Code Example
```tsx
<DocumentList
  documents={[
    { id: '1', title: 'Kế hoạch bán hàng A-Z', url: '/docs/...', status: 'done' },
    { id: '2', title: 'SaleKit 21 trang', url: null, status: 'in_progress' },
  ]}
  onAdd={() => setShowAddDoc(true)}
/>
```

---

# 5. FORM COMPONENTS

## 5.1 TaskForm

### Mô tả
Form để create/edit task.

### Props
```typescript
interface TaskFormProps {
  mode: 'create' | 'edit';
  initialData?: Partial<Task>;
  sectionId?: string;           // Pre-selected section
  sections?: Section[];
  groups?: TaskGroup[];         // Available groups for dropdown
  onSubmit: (data: CreateTaskRequest | UpdateTaskRequest) => void;
  onCancel: () => void;
  isLoading?: boolean;
}
```

### Dependencies
- `@/components/ui/input`
- `@/components/ui/textarea`
- `@/components/ui/select`
- `@/components/ui/button`
- `@/components/ui/calendar`
- `react-hook-form`
- `zod`

### File Path
`components/form/task-form.tsx`

### Fields
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| title | Input | Yes | Min 3 chars |
| description | Textarea | No | Max 500 chars |
| section_id | Select | Yes | Must be valid section |
| group | Select/Input | No | - |
| priority | Radio | No | Default: medium |
| due_date | DatePicker | No | Must be future date |

### Code Example
```tsx
<TaskForm
  mode="create"
  sectionId="sec_001"
  sections={sections}
  groups={marketingGroups}
  onSubmit={handleCreateTask}
  onCancel={() => setShowForm(false)}
  isLoading={isCreating}
/>
```

---

## 5.2 TaskFormDialog

### Mô tả
Dialog wrapper cho TaskForm.

### Props
```typescript
interface TaskFormDialogProps extends Omit<TaskFormProps, 'onCancel'> {
  isOpen: boolean;
  onClose: () => void;
  title?: string;               // Dialog title
}
```

### Dependencies
- `@/components/ui/dialog`
- `@/components/form/task-form`

### File Path
`components/form/task-form-dialog.tsx`

### Code Example
```tsx
<TaskFormDialog
  isOpen={showAddTask}
  onClose={() => setShowAddTask(false)}
  title="Thêm Task Mới"
  mode="create"
  sectionId={currentSection}
  onSubmit={handleCreateTask}
/>
```

---

## 5.3 SearchDialog

### Mô tả
Global search dialog (Cmd+K).

### Props
```typescript
interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect?: (result: SearchResultItem) => void;
}
```

### Dependencies
- `@/components/ui/dialog`
- `@/components/ui/input`
- `cmdk` (Command Menu)
- `fuse.js` (Client-side search)

### File Path
`components/form/search-dialog.tsx`

### Code Example
```tsx
// Triggered by Cmd+K
<SearchDialog
  isOpen={searchOpen}
  onClose={() => setSearchOpen(false)}
  onSelect={(result) => {
    router.push(result.url);
    setSearchOpen(false);
  }}
/>
```

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Cmd/Ctrl + K` | Open search |
| `Escape` | Close |
| `↑ / ↓` | Navigate results |
| `Enter` | Select result |

---

## 5.4 ConfirmDialog

### Mô tả
Confirmation dialog cho destructive actions.

### Props
```typescript
interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;        // Default: "Xác nhận"
  cancelLabel?: string;         // Default: "Hủy"
  variant?: 'danger' | 'warning' | 'info';
  isLoading?: boolean;
}
```

### File Path
`components/form/confirm-dialog.tsx`

### Code Example
```tsx
<ConfirmDialog
  isOpen={showDeleteConfirm}
  onClose={() => setShowDeleteConfirm(false)}
  onConfirm={handleDeleteTask}
  title="Xóa Task?"
  description="Bạn có chắc muốn xóa task này? Hành động này không thể hoàn tác."
  confirmLabel="Xóa"
  variant="danger"
  isLoading={isDeleting}
/>
```

---

# 6. FEEDBACK COMPONENTS

## 6.1 Toast

### Mô tả
Toast notification cho feedback.

### Props
```typescript
interface ToastProps {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  description?: string;
  duration?: number;            // ms, default 5000
  onDismiss?: () => void;
}
```

### Dependencies
- `@/components/ui/toast` (shadcn)
- `sonner` (alternative)

### File Path
`components/feedback/toast.tsx`

### Usage
```tsx
// Using toast hook
const { toast } = useToast();

// Success
toast({
  type: 'success',
  title: 'Task đã tạo',
  description: 'Task mới đã được thêm vào danh sách'
});

// Error
toast({
  type: 'error',
  title: 'Lỗi',
  description: 'Không thể tạo task. Vui lòng thử lại.'
});
```

---

## 6.2 EmptyState

### Mô tả
Placeholder khi không có data.

### Props
```typescript
interface EmptyStateProps {
  icon?: React.ReactNode;       // Lucide icon or emoji
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}
```

### File Path
`components/feedback/empty-state.tsx`

### Code Example
```tsx
<EmptyState
  icon={<ClipboardList className="w-12 h-12" />}
  title="Chưa có task nào"
  description="Bắt đầu bằng cách thêm task đầu tiên"
  action={{
    label: "Thêm Task",
    onClick: () => setShowAddTask(true)
  }}
/>
```

---

## 6.3 LoadingState

### Mô tả
Loading indicator/skeleton.

### Props
```typescript
interface LoadingStateProps {
  variant?: 'spinner' | 'skeleton' | 'dots';
  text?: string;
  className?: string;
}
```

### File Path
`components/feedback/loading-state.tsx`

### Code Example
```tsx
// Spinner
<LoadingState variant="spinner" text="Đang tải..." />

// Skeleton (for lists)
<LoadingState variant="skeleton" />
```

---

## 6.4 ErrorState

### Mô tả
Error display với retry option.

### Props
```typescript
interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}
```

### File Path
`components/feedback/error-state.tsx`

### Code Example
```tsx
<ErrorState
  title="Đã xảy ra lỗi"
  message="Không thể tải dữ liệu. Vui lòng thử lại."
  onRetry={() => refetch()}
/>
```

---

# 7. COMMON UI COMPONENTS

## 7.1 ProgressBar

### Mô tả
Reusable progress bar component.

### Props
```typescript
interface ProgressBarProps {
  value: number;                // 0-100
  max?: number;                 // Default 100
  color?: string;               // Tailwind color class
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}
```

### File Path
`components/ui/progress-bar.tsx`

### Code Example
```tsx
<ProgressBar value={30} color="bg-section-marketing" showLabel />
// Renders: [████████░░░░░░░░░░░░] 30%
```

---

## 7.2 Avatar

### Mô tả
User avatar với fallback.

### Props
```typescript
interface AvatarProps {
  src?: string | null;
  alt?: string;
  fallback?: string;            // Initials
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}
```

### File Path
`components/ui/avatar.tsx` (shadcn)

### Code Example
```tsx
<Avatar
  src={user.avatar_url}
  alt={user.name}
  fallback={getInitials(user.name)}
  size="md"
/>
```

---

## 7.3 Badge

### Mô tả
Generic badge component.

### Props
```typescript
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md';
  className?: string;
}
```

### File Path
`components/ui/badge.tsx` (shadcn)

### Code Example
```tsx
<Badge variant="success">Hoàn thành</Badge>
<Badge variant="warning">Đang xử lý</Badge>
<Badge variant="danger">Quá hạn</Badge>
```

---

## 7.4 Skeleton

### Mô tả
Loading skeleton placeholders.

### Props
```typescript
interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  className?: string;
}
```

### File Path
`components/ui/skeleton.tsx`

### Preset Skeletons
```tsx
// Task item skeleton
<TaskItemSkeleton />

// Stats card skeleton
<StatsCardSkeleton />

// Section progress skeleton
<SectionProgressSkeleton />
```

---

## 7.5 Tooltip

### Mô tả
Hover tooltip.

### Props
```typescript
interface TooltipProps {
  content: string | React.ReactNode;
  children: React.ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  delayDuration?: number;
}
```

### File Path
`components/ui/tooltip.tsx` (shadcn)

### Code Example
```tsx
<Tooltip content="Đánh dấu hoàn thành">
  <TaskCheckbox checked={false} onChange={...} />
</Tooltip>
```

---

# COMPONENT HIERARCHY

```
app/
├── layout.tsx
│   ├── Sidebar
│   ├── Header
│   └── main
│       └── {children}
│
├── page.tsx (Dashboard)
│   ├── PageWrapper
│   │   ├── PageHeader
│   │   ├── StatsGrid
│   │   │   └── StatsCard (x4)
│   │   ├── SectionProgressList
│   │   │   └── SectionProgressRow (x6)
│   │   └── PriorityTaskList
│   │       └── TaskItem (x5)
│
├── [section]/page.tsx
│   ├── PageWrapper
│   │   ├── SectionHeader
│   │   ├── SectionTabs
│   │   └── {tab content}
│   │       ├── (tasks) TaskList
│   │       │   └── TaskGroup
│   │       │       └── TaskItem
│   │       ├── (overview) SectionOverview
│   │       ├── (kpis) KpiTable
│   │       └── (documents) DocumentList
│
└── tracking/page.tsx
    ├── PageWrapper
    │   ├── PageHeader
    │   ├── TaskFilters
    │   └── TaskList (all tasks)
```

---

# SHADCN/UI COMPONENTS TO INSTALL

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add popover
npx shadcn-ui@latest add progress
npx shadcn-ui@latest add select
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add skeleton
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add tooltip
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add collapsible
npx shadcn-ui@latest add calendar
```

---

*End of Components Specification*
