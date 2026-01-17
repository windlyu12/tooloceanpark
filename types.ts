/**
 * ============================================================================
 * NEWHOMES OCEAN PARK DASHBOARD - TYPE DEFINITIONS
 * ============================================================================
 * 
 * File này chứa tất cả TypeScript types cho project.
 * Được tổ chức theo các section:
 * 
 * 1. ENUMS & CONSTANTS
 * 2. DATABASE ENTITIES
 * 3. API TYPES
 * 4. COMPONENT PROPS
 * 5. FORM TYPES
 * 6. UTILITY TYPES
 * 
 * @version 2.0
 * @updated 2026-01-17
 */

// ============================================================================
// 1. ENUMS & CONSTANTS
// ============================================================================

/**
 * User roles trong hệ thống
 */
export type UserRole = 'admin' | 'viewer';

export const USER_ROLES = {
  ADMIN: 'admin' as const,
  VIEWER: 'viewer' as const,
} as const;

/**
 * Task priority levels
 */
export type TaskPriority = 'high' | 'medium' | 'low';

export const TASK_PRIORITIES = {
  HIGH: 'high' as const,
  MEDIUM: 'medium' as const,
  LOW: 'low' as const,
} as const;

/**
 * Task priority với metadata
 */
export const PRIORITY_CONFIG: Record<TaskPriority, {
  label: string;
  color: string;
  bgColor: string;
  order: number;
}> = {
  high: {
    label: 'Cao',
    color: '#DC2626',
    bgColor: '#FEE2E2',
    order: 1,
  },
  medium: {
    label: 'Trung bình',
    color: '#D97706',
    bgColor: '#FEF3C7',
    order: 2,
  },
  low: {
    label: 'Thấp',
    color: '#6B7280',
    bgColor: '#F3F4F6',
    order: 3,
  },
};

/**
 * KPI status
 */
export type KpiStatus = 'good' | 'warning' | 'bad' | 'pending';

export const KPI_STATUSES = {
  GOOD: 'good' as const,
  WARNING: 'warning' as const,
  BAD: 'bad' as const,
  PENDING: 'pending' as const,
} as const;

/**
 * Section slugs - fixed set of sections
 */
export type SectionSlug = 
  | 'marketing' 
  | 'sales' 
  | 'operations' 
  | 'management' 
  | 'resources' 
  | 'tracking';

export const SECTION_SLUGS = {
  MARKETING: 'marketing' as const,
  SALES: 'sales' as const,
  OPERATIONS: 'operations' as const,
  MANAGEMENT: 'management' as const,
  RESOURCES: 'resources' as const,
  TRACKING: 'tracking' as const,
} as const;

/**
 * Section config với metadata
 */
export const SECTION_CONFIG: Record<SectionSlug, {
  title: string;
  icon: string;
  color: string;
  bgColor: string;
  description: string;
}> = {
  marketing: {
    title: 'Marketing',
    icon: '📣',
    color: '#3B82F6',
    bgColor: '#EFF6FF',
    description: 'Tìm khách: Ads, SEO, Content, Zalo OA',
  },
  sales: {
    title: 'Sales',
    icon: '💼',
    color: '#22C55E',
    bgColor: '#F0FDF4',
    description: 'Quy trình bán hàng, SaleKit, Scripts',
  },
  operations: {
    title: 'Operations',
    icon: '⚙️',
    color: '#F97316',
    bgColor: '#FFF7ED',
    description: 'Quy trình thi công, timeline, handover',
  },
  management: {
    title: 'Management',
    icon: '📋',
    color: '#A855F7',
    bgColor: '#FAF5FF',
    description: 'Nhân sự, tổ chức, recruitment',
  },
  resources: {
    title: 'Resources',
    icon: '📚',
    color: '#06B6D4',
    bgColor: '#ECFEFF',
    description: 'Tài liệu, research, references',
  },
  tracking: {
    title: 'Tracking',
    icon: '✅',
    color: '#EC4899',
    bgColor: '#FDF2F8',
    description: 'Master checklist, timeline, milestones',
  },
};

/**
 * Project phases
 */
export type ProjectPhase = 
  | 'Phase 1' 
  | 'Phase 2' 
  | 'Phase 3' 
  | 'Phase 4' 
  | 'Phase 5'
  | 'Done'
  | 'Ongoing';

export const PROJECT_PHASES: Record<ProjectPhase, {
  label: string;
  dateRange: string;
  description: string;
}> = {
  'Phase 1': {
    label: 'Phase 1: Setup',
    dateRange: '17-18/01',
    description: 'GitHub, Design, Supabase',
  },
  'Phase 2': {
    label: 'Phase 2: Marketing',
    dateRange: '19-26/01',
    description: 'Website, Zalo, SEO',
  },
  'Phase 3': {
    label: 'Phase 3: Sales',
    dateRange: '27/01-03/02',
    description: 'SaleKit, Scripts, Training',
  },
  'Phase 4': {
    label: 'Phase 4: Operations',
    dateRange: '04-07/02',
    description: 'Operations & Management',
  },
  'Phase 5': {
    label: 'Phase 5: Final',
    dateRange: '08-10/02',
    description: 'Final check & Polish',
  },
  'Done': {
    label: 'Done',
    dateRange: 'Completed',
    description: 'Đã hoàn thành',
  },
  'Ongoing': {
    label: 'Ongoing',
    dateRange: 'Đang thực hiện',
    description: 'Đang tiến hành',
  },
};

/**
 * Section tabs
 */
export type SectionTab = 'tasks' | 'overview' | 'kpis' | 'documents';

export const SECTION_TABS: Record<SectionTab, {
  label: string;
  icon: string;
}> = {
  tasks: { label: 'Tasks', icon: 'CheckSquare' },
  overview: { label: 'Overview', icon: 'FileText' },
  kpis: { label: 'KPIs', icon: 'BarChart3' },
  documents: { label: 'Tài liệu', icon: 'FolderOpen' },
};


// ============================================================================
// 2. DATABASE ENTITIES
// ============================================================================

/**
 * Base entity với common fields
 */
export interface BaseEntity {
  id: string;
  created_at: string;  // ISO 8601 datetime
  updated_at: string;  // ISO 8601 datetime
}

/**
 * User entity
 */
export interface User extends BaseEntity {
  email: string;
  name: string | null;
  role: UserRole;
  avatar_url: string | null;
}

/**
 * Section entity
 */
export interface Section extends BaseEntity {
  slug: SectionSlug;
  title: string;
  icon: string;
  description: string | null;
  overview_content: string | null;  // Markdown content
  order: number;
}

/**
 * Section với computed stats
 */
export interface SectionWithStats extends Section {
  total_tasks: number;
  completed_tasks: number;
  progress: number;  // 0-100
}

/**
 * Task entity
 */
export interface Task extends BaseEntity {
  title: string;
  description: string | null;
  section_id: string;
  
  // Grouping
  group: string | null;       // "Website", "Zalo OA", "SEO", etc.
  phase: ProjectPhase | null; // "Phase 1", "Phase 2", etc.
  
  // Status
  is_completed: boolean;
  completed_at: string | null;  // ISO 8601 datetime
  
  // Priority & Timeline
  priority: TaskPriority;
  due_date: string | null;  // ISO 8601 date (YYYY-MM-DD)
  
  // Relations
  created_by: string | null;  // User ID
}

/**
 * Task với section info
 */
export interface TaskWithSection extends Task {
  section: Pick<Section, 'slug' | 'title' | 'icon'>;
}

/**
 * Task Group entity
 */
export interface TaskGroup extends BaseEntity {
  section_id: string;
  name: string;
  date_range: string | null;  // "17-18/01", "Sau Tết", etc.
  order: number;
}

/**
 * Task Group với tasks
 */
export interface TaskGroupWithTasks extends TaskGroup {
  tasks: Task[];
  total_tasks: number;
  completed_tasks: number;
}

/**
 * KPI entity
 */
export interface Kpi extends BaseEntity {
  section_id: string;
  metric: string;
  target: string;
  current_value: string | null;
  status: KpiStatus;
  order: number;
}

/**
 * Project Settings
 */
export interface ProjectSettings {
  name: string;
  deadline: string;  // ISO 8601 date
  timezone: string;
}

/**
 * Document/Resource link
 */
export interface DocumentLink {
  id: string;
  section_id: string;
  title: string;
  url: string | null;
  status: 'done' | 'in_progress' | 'not_started';
  order: number;
}


// ============================================================================
// 3. API TYPES
// ============================================================================

// ---------------------------------------------------------------------------
// 3.1 Common API Types
// ---------------------------------------------------------------------------

/**
 * API Error response
 */
export interface ApiError {
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

/**
 * API Success response wrapper
 */
export interface ApiResponse<T> {
  data: T;
  meta?: {
    total?: number;
    page?: number;
    per_page?: number;
    has_more?: boolean;
  };
}

/**
 * Pagination params
 */
export interface PaginationParams {
  page?: number;
  per_page?: number;
  cursor?: string;
}

/**
 * Sort params
 */
export interface SortParams {
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

// ---------------------------------------------------------------------------
// 3.2 Tasks API
// ---------------------------------------------------------------------------

/**
 * GET /api/tasks - Query params
 */
export interface GetTasksParams extends PaginationParams, SortParams {
  section_id?: string;
  section_slug?: SectionSlug;
  group?: string;
  phase?: ProjectPhase;
  priority?: TaskPriority;
  status?: 'completed' | 'pending' | 'overdue';
  search?: string;
  due_before?: string;  // ISO date
  due_after?: string;   // ISO date
}

/**
 * GET /api/tasks - Response
 */
export interface GetTasksResponse {
  tasks: TaskWithSection[];
  total: number;
  has_more: boolean;
}

/**
 * GET /api/tasks/:id - Response
 */
export interface GetTaskResponse {
  task: TaskWithSection;
}

/**
 * POST /api/tasks - Request body
 */
export interface CreateTaskRequest {
  title: string;
  section_id: string;
  description?: string | null;
  group?: string | null;
  phase?: ProjectPhase | null;
  priority?: TaskPriority;
  due_date?: string | null;
}

/**
 * POST /api/tasks - Response
 */
export interface CreateTaskResponse {
  task: Task;
}

/**
 * PUT /api/tasks/:id - Request body (partial update)
 */
export interface UpdateTaskRequest {
  title?: string;
  description?: string | null;
  group?: string | null;
  phase?: ProjectPhase | null;
  priority?: TaskPriority;
  due_date?: string | null;
}

/**
 * PUT /api/tasks/:id - Response
 */
export interface UpdateTaskResponse {
  task: Task;
}

/**
 * PUT /api/tasks/:id/toggle - Response
 */
export interface ToggleTaskResponse {
  task: Pick<Task, 'id' | 'is_completed' | 'completed_at' | 'updated_at'>;
}

/**
 * DELETE /api/tasks/:id - Response
 */
export interface DeleteTaskResponse {
  success: boolean;
  deleted_id: string;
}

// ---------------------------------------------------------------------------
// 3.3 Sections API
// ---------------------------------------------------------------------------

/**
 * GET /api/sections - Response
 */
export interface GetSectionsResponse {
  sections: SectionWithStats[];
}

/**
 * GET /api/sections/:slug - Response
 */
export interface GetSectionResponse {
  section: SectionWithStats;
  groups: TaskGroupWithTasks[];
  kpis: Kpi[];
  documents: DocumentLink[];
}

// ---------------------------------------------------------------------------
// 3.4 Stats API
// ---------------------------------------------------------------------------

/**
 * Dashboard stats
 */
export interface DashboardStats {
  overall_progress: number;           // 0-100
  total_tasks: number;
  completed_tasks: number;
  high_priority_pending: number;
  days_until_deadline: number;
  overdue_tasks: number;
}

/**
 * Section progress item
 */
export interface SectionProgress {
  slug: SectionSlug;
  title: string;
  icon: string;
  color: string;
  total_tasks: number;
  completed_tasks: number;
  progress: number;  // 0-100
}

/**
 * GET /api/stats - Response
 */
export interface GetStatsResponse {
  stats: DashboardStats;
  section_progress: SectionProgress[];
  priority_tasks: TaskWithSection[];
  recent_completed: TaskWithSection[];
}

// ---------------------------------------------------------------------------
// 3.5 Search API
// ---------------------------------------------------------------------------

/**
 * Search result item
 */
export interface SearchResultItem {
  type: 'task' | 'content';
  id: string;
  title: string;
  description?: string;
  section: Pick<Section, 'slug' | 'title' | 'icon'>;
  highlight: string;  // Text with <mark> tags
  url: string;
}

/**
 * GET /api/search - Query params
 */
export interface SearchParams {
  q: string;
  section?: SectionSlug;
  type?: 'task' | 'content' | 'all';
  limit?: number;
}

/**
 * GET /api/search - Response
 */
export interface SearchResponse {
  query: string;
  results: SearchResultItem[];
  total: number;
}

// ---------------------------------------------------------------------------
// 3.6 Auth API
// ---------------------------------------------------------------------------

/**
 * POST /api/auth/login - Request
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Login/Auth response
 */
export interface AuthResponse {
  user: User;
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

/**
 * GET /api/auth/me - Response
 */
export interface GetCurrentUserResponse {
  user: User;
}


// ============================================================================
// 4. COMPONENT PROPS
// ============================================================================

// ---------------------------------------------------------------------------
// 4.1 Layout Components
// ---------------------------------------------------------------------------

/**
 * Sidebar navigation item
 */
export interface NavItem {
  slug: SectionSlug | 'dashboard';
  title: string;
  icon: string;
  href: string;
  badge?: number;
}

/**
 * Sidebar props
 */
export interface SidebarProps {
  currentPath: string;
  isCollapsed?: boolean;
  onToggle?: () => void;
}

/**
 * Header props
 */
export interface HeaderProps {
  title?: string;
  showSearch?: boolean;
  showUser?: boolean;
  onMenuClick?: () => void;
}

/**
 * Breadcrumb item
 */
export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/**
 * Breadcrumb props
 */
export interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

// ---------------------------------------------------------------------------
// 4.2 Dashboard Components
// ---------------------------------------------------------------------------

/**
 * Stats Card props
 */
export interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: string;
  iconColor?: string;
  trend?: {
    value: number;
    label: string;
    isPositive: boolean;
  };
  onClick?: () => void;
  className?: string;
}

/**
 * Progress Bar props
 */
export interface ProgressBarProps {
  value: number;        // 0-100
  max?: number;
  color?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

/**
 * Section Progress Row props
 */
export interface SectionProgressRowProps {
  section: SectionProgress;
  onClick?: () => void;
  showDetails?: boolean;
}

/**
 * Countdown props
 */
export interface CountdownProps {
  targetDate: string | Date;
  label?: string;
  showDays?: boolean;
  showHours?: boolean;
  className?: string;
}

// ---------------------------------------------------------------------------
// 4.3 Task Components
// ---------------------------------------------------------------------------

/**
 * Task Item props
 */
export interface TaskItemProps {
  task: Task | TaskWithSection;
  showSection?: boolean;
  showGroup?: boolean;
  showDueDate?: boolean;
  showPriority?: boolean;
  showDescription?: boolean;
  onToggle?: (task: Task) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  isLoading?: boolean;
  className?: string;
}

/**
 * Task List props
 */
export interface TaskListProps {
  tasks: Task[] | TaskWithSection[];
  showSection?: boolean;
  showGroup?: boolean;
  emptyMessage?: string;
  onToggle?: (task: Task) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  isLoading?: boolean;
  className?: string;
}

/**
 * Task Group props
 */
export interface TaskGroupProps {
  group: TaskGroupWithTasks;
  onToggle?: (task: Task) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  isCollapsible?: boolean;
  defaultExpanded?: boolean;
}

/**
 * Task Filters props
 */
export interface TaskFiltersProps {
  filters: GetTasksParams;
  onChange: (filters: GetTasksParams) => void;
  sections?: SectionWithStats[];
  showSectionFilter?: boolean;
  showStatusFilter?: boolean;
  showPriorityFilter?: boolean;
  showPhaseFilter?: boolean;
}

/**
 * Priority Badge props
 */
export interface PriorityBadgeProps {
  priority: TaskPriority;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

/**
 * Due Date Badge props
 */
export interface DueDateBadgeProps {
  dueDate: string | null;
  isCompleted?: boolean;
  showRelative?: boolean;
}

// ---------------------------------------------------------------------------
// 4.4 Section Components
// ---------------------------------------------------------------------------

/**
 * Section Header props
 */
export interface SectionHeaderProps {
  section: SectionWithStats;
  onAddTask?: () => void;
  className?: string;
}

/**
 * Section Tabs props
 */
export interface SectionTabsProps {
  activeTab: SectionTab;
  onChange: (tab: SectionTab) => void;
  counts?: {
    tasks?: number;
    documents?: number;
  };
}

/**
 * Section Overview props
 */
export interface SectionOverviewProps {
  content: string;  // Markdown
  className?: string;
}

/**
 * KPI Table props
 */
export interface KpiTableProps {
  kpis: Kpi[];
  editable?: boolean;
  onUpdate?: (kpi: Kpi) => void;
}

/**
 * KPI Card props
 */
export interface KpiCardProps {
  kpi: Kpi;
  editable?: boolean;
  onUpdate?: (value: string) => void;
}

// ---------------------------------------------------------------------------
// 4.5 Search Components
// ---------------------------------------------------------------------------

/**
 * Search Dialog props
 */
export interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect?: (result: SearchResultItem) => void;
}

/**
 * Search Input props
 */
export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
  className?: string;
}

/**
 * Search Results props
 */
export interface SearchResultsProps {
  results: SearchResultItem[];
  isLoading?: boolean;
  query: string;
  onSelect?: (result: SearchResultItem) => void;
}

// ---------------------------------------------------------------------------
// 4.6 Form Components
// ---------------------------------------------------------------------------

/**
 * Task Form props
 */
export interface TaskFormProps {
  mode: 'create' | 'edit';
  initialData?: Partial<Task>;
  sectionId?: string;
  sections?: Section[];
  groups?: TaskGroup[];
  onSubmit: (data: CreateTaskRequest | UpdateTaskRequest) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

/**
 * Task Form Dialog props
 */
export interface TaskFormDialogProps extends Omit<TaskFormProps, 'onCancel'> {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

// ---------------------------------------------------------------------------
// 4.7 Common UI Components
// ---------------------------------------------------------------------------

/**
 * Empty State props
 */
export interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

/**
 * Loading Skeleton props
 */
export interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  className?: string;
}

/**
 * Confirm Dialog props
 */
export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'info';
  isLoading?: boolean;
}

/**
 * Toast notification
 */
export interface ToastProps {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  description?: string;
  duration?: number;
  onDismiss?: () => void;
}


// ============================================================================
// 5. FORM TYPES
// ============================================================================

/**
 * Task form values
 */
export interface TaskFormValues {
  title: string;
  description: string;
  section_id: string;
  group: string;
  phase: ProjectPhase | '';
  priority: TaskPriority;
  due_date: string;  // YYYY-MM-DD or empty
}

/**
 * Task form validation errors
 */
export interface TaskFormErrors {
  title?: string;
  description?: string;
  section_id?: string;
  group?: string;
  phase?: string;
  priority?: string;
  due_date?: string;
}

/**
 * Login form values
 */
export interface LoginFormValues {
  email: string;
  password: string;
  remember_me: boolean;
}

/**
 * Login form errors
 */
export interface LoginFormErrors {
  email?: string;
  password?: string;
  general?: string;
}

/**
 * KPI update form values
 */
export interface KpiFormValues {
  current_value: string;
  status: KpiStatus;
}


// ============================================================================
// 6. UTILITY TYPES
// ============================================================================

/**
 * Make all properties optional recursively
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Make specific properties required
 */
export type RequireFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Omit properties from type
 */
export type OmitFields<T, K extends keyof T> = Omit<T, K>;

/**
 * Pick specific properties
 */
export type PickFields<T, K extends keyof T> = Pick<T, K>;

/**
 * Task create input (without auto-generated fields)
 */
export type TaskInput = OmitFields<Task, 'id' | 'created_at' | 'updated_at' | 'completed_at'>;

/**
 * Task update input (partial, without id)
 */
export type TaskUpdateInput = Partial<OmitFields<Task, 'id' | 'created_at' | 'updated_at' | 'section_id'>>;

/**
 * Date string in ISO format (YYYY-MM-DD)
 */
export type DateString = string;

/**
 * DateTime string in ISO format
 */
export type DateTimeString = string;

/**
 * UUID string
 */
export type UUID = string;

/**
 * Async function return type
 */
export type AsyncReturnType<T extends (...args: unknown[]) => Promise<unknown>> = 
  T extends (...args: unknown[]) => Promise<infer R> ? R : never;

/**
 * API handler function type
 */
export type ApiHandler<TParams = unknown, TResponse = unknown> = 
  (params: TParams) => Promise<TResponse>;

/**
 * Filter object type - removes null/undefined
 */
export type NonNullableFields<T> = {
  [P in keyof T]: NonNullable<T[P]>;
};

/**
 * Task status derived from task data
 */
export type TaskStatus = 'completed' | 'overdue' | 'due_soon' | 'pending';

/**
 * Get task status from task
 */
export function getTaskStatus(task: Pick<Task, 'is_completed' | 'due_date'>): TaskStatus {
  if (task.is_completed) return 'completed';
  
  if (!task.due_date) return 'pending';
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const dueDate = new Date(task.due_date);
  dueDate.setHours(0, 0, 0, 0);
  
  const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 'overdue';
  if (diffDays <= 3) return 'due_soon';
  
  return 'pending';
}


// ============================================================================
// 7. CONSTANTS & DEFAULTS
// ============================================================================

/**
 * Default task values
 */
export const DEFAULT_TASK: Partial<TaskFormValues> = {
  title: '',
  description: '',
  section_id: '',
  group: '',
  phase: '',
  priority: 'medium',
  due_date: '',
};

/**
 * Project deadline
 */
export const PROJECT_DEADLINE = '2026-02-10';

/**
 * Project name
 */
export const PROJECT_NAME = 'Newhomes Ocean Park';

/**
 * Timezone
 */
export const PROJECT_TIMEZONE = 'Asia/Ho_Chi_Minh';

/**
 * API routes
 */
export const API_ROUTES = {
  // Tasks
  TASKS: '/api/tasks',
  TASK: (id: string) => `/api/tasks/${id}`,
  TASK_TOGGLE: (id: string) => `/api/tasks/${id}/toggle`,
  
  // Sections
  SECTIONS: '/api/sections',
  SECTION: (slug: string) => `/api/sections/${slug}`,
  
  // Stats
  STATS: '/api/stats',
  
  // Search
  SEARCH: '/api/search',
  
  // Auth
  AUTH_LOGIN: '/api/auth/login',
  AUTH_LOGOUT: '/api/auth/logout',
  AUTH_ME: '/api/auth/me',
  AUTH_REFRESH: '/api/auth/refresh',
} as const;

/**
 * App routes (pages)
 */
export const APP_ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  SECTION: (slug: string) => `/${slug}`,
  TRACKING: '/tracking',
  LOGIN: '/auth/login',
  PUBLIC: (slug: string) => `/public/${slug}`,
} as const;

/**
 * Local storage keys
 */
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'newhomes_auth_token',
  USER: 'newhomes_user',
  SIDEBAR_COLLAPSED: 'newhomes_sidebar_collapsed',
  THEME: 'newhomes_theme',
  TASK_FILTERS: 'newhomes_task_filters',
} as const;


// ============================================================================
// 8. TYPE GUARDS
// ============================================================================

/**
 * Check if task has section info
 */
export function isTaskWithSection(task: Task | TaskWithSection): task is TaskWithSection {
  return 'section' in task && task.section !== undefined;
}

/**
 * Check if value is valid priority
 */
export function isValidPriority(value: unknown): value is TaskPriority {
  return typeof value === 'string' && ['high', 'medium', 'low'].includes(value);
}

/**
 * Check if value is valid section slug
 */
export function isValidSectionSlug(value: unknown): value is SectionSlug {
  return typeof value === 'string' && Object.values(SECTION_SLUGS).includes(value as SectionSlug);
}

/**
 * Check if value is valid phase
 */
export function isValidPhase(value: unknown): value is ProjectPhase {
  return typeof value === 'string' && Object.keys(PROJECT_PHASES).includes(value);
}

/**
 * Check if task is overdue
 */
export function isTaskOverdue(task: Pick<Task, 'is_completed' | 'due_date'>): boolean {
  if (task.is_completed || !task.due_date) return false;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const dueDate = new Date(task.due_date);
  dueDate.setHours(0, 0, 0, 0);
  
  return dueDate < today;
}

/**
 * Check if task is due soon (within 3 days)
 */
export function isTaskDueSoon(task: Pick<Task, 'is_completed' | 'due_date'>): boolean {
  if (task.is_completed || !task.due_date) return false;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const dueDate = new Date(task.due_date);
  dueDate.setHours(0, 0, 0, 0);
  
  const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  return diffDays >= 0 && diffDays <= 3;
}
