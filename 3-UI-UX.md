# UI/UX SPECIFICATION
# Newhomes Ocean Park Dashboard

> **Version:** 2.0
> **Updated:** 17/01/2026

---

# 1. DESIGN DIRECTION

## 1.1 Style
| Yếu tố | Mô tả |
|--------|-------|
| **Tone** | Professional, clean, modern |
| **Feel** | Như project management tool cao cấp |
| **Inspiration** | Notion, Linear, Asana |
| **Avoid** | Bootstrap admin cũ, quá nhiều màu, landing page style |

## 1.2 Design Principles
1. **Clarity** - Thông tin rõ ràng, dễ scan
2. **Hierarchy** - Visual hierarchy rõ ràng
3. **Consistency** - Components nhất quán
4. **Efficiency** - Ít clicks để hoàn thành task

---

# 2. DESIGN TOKENS

## 2.1 Colors

### Brand Colors
```css
:root {
  /* Primary - Xanh lá đậm (Newhomes brand) */
  --primary: #2D5A27;
  --primary-light: #3D7A37;
  --primary-dark: #1D4A17;
  
  /* Accent - Vàng gold */
  --accent: #D4A84B;
  --accent-light: #E4B85B;
  --accent-dark: #C4983B;
}
```

### Category Colors
```css
:root {
  /* Marketing */
  --marketing: #3B82F6;
  --marketing-bg: #EFF6FF;
  
  /* Sales */
  --sales: #22C55E;
  --sales-bg: #F0FDF4;
  
  /* Operations */
  --operations: #F97316;
  --operations-bg: #FFF7ED;
  
  /* Management */
  --management: #A855F7;
  --management-bg: #FAF5FF;
  
  /* Resources */
  --resources: #06B6D4;
  --resources-bg: #ECFEFF;
  
  /* Tracking */
  --tracking: #EC4899;
  --tracking-bg: #FDF2F8;
}
```

### Status Colors
```css
:root {
  --success: #10B981;
  --warning: #F59E0B;
  --danger: #EF4444;
  --info: #3B82F6;
}
```

### Priority Colors
```css
:root {
  --priority-high: #EF4444;     /* Red */
  --priority-medium: #F59E0B;   /* Amber */
  --priority-low: #6B7280;      /* Gray */
}
```

### Neutrals
```css
:root {
  --background: #FAFAF8;        /* Off-white */
  --surface: #FFFFFF;
  --surface-hover: #F5F5F4;
  
  --border: #E5E7EB;
  --border-strong: #D1D5DB;
  
  --text-primary: #111827;
  --text-secondary: #6B7280;
  --text-muted: #9CA3AF;
}
```

### Dark Mode (Optional)
```css
.dark {
  --background: #0F0F0F;
  --surface: #1A1A1A;
  --surface-hover: #262626;
  
  --border: #2E2E2E;
  --border-strong: #404040;
  
  --text-primary: #FAFAFA;
  --text-secondary: #A1A1AA;
  --text-muted: #71717A;
}
```

## 2.2 Typography

### Font Family
```css
:root {
  --font-sans: 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 
               'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
}
```

### Font Sizes
```css
:root {
  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 1.875rem;   /* 30px */
  --text-4xl: 2.25rem;    /* 36px */
}
```

### Font Weights
```css
:root {
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
}
```

### Line Heights
```css
:root {
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;
}
```

## 2.3 Spacing
```css
:root {
  --space-0: 0;
  --space-1: 0.25rem;    /* 4px */
  --space-2: 0.5rem;     /* 8px */
  --space-3: 0.75rem;    /* 12px */
  --space-4: 1rem;       /* 16px */
  --space-5: 1.25rem;    /* 20px */
  --space-6: 1.5rem;     /* 24px */
  --space-8: 2rem;       /* 32px */
  --space-10: 2.5rem;    /* 40px */
  --space-12: 3rem;      /* 48px */
  --space-16: 4rem;      /* 64px */
}
```

## 2.4 Border Radius
```css
:root {
  --radius-sm: 0.25rem;   /* 4px */
  --radius-md: 0.5rem;    /* 8px */
  --radius-lg: 0.75rem;   /* 12px */
  --radius-xl: 1rem;      /* 16px */
  --radius-2xl: 1.5rem;   /* 24px */
  --radius-full: 9999px;
}
```

## 2.5 Shadows
```css
:root {
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
}
```

## 2.6 Transitions
```css
:root {
  --transition-fast: 150ms ease;
  --transition-normal: 200ms ease;
  --transition-slow: 300ms ease;
}
```

---

# 3. LAYOUT

## 3.1 Overall Structure
```
┌──────────────────────────────────────────────────────────────────┐
│  HEADER (h: 56px)                                                │
│  Logo | Title | Search | User avatar                             │
├────────────┬─────────────────────────────────────────────────────┤
│            │                                                     │
│  SIDEBAR   │              MAIN CONTENT                           │
│  (w: 240px)│              (flex: 1)                              │
│            │                                                     │
│  - Home    │  ┌─────────────────────────────────────────────┐   │
│  - Market  │  │  Page Header                                │   │
│  - Sales   │  ├─────────────────────────────────────────────┤   │
│  - Ops     │  │                                             │   │
│  - Mgmt    │  │  Page Content                               │   │
│  - Res     │  │                                             │   │
│  - Track   │  │                                             │   │
│            │  │                                             │   │
│            │  └─────────────────────────────────────────────┘   │
│            │                                                     │
└────────────┴─────────────────────────────────────────────────────┘
```

## 3.2 Responsive Breakpoints
```css
/* Mobile first */
@media (min-width: 640px)  { /* sm */ }
@media (min-width: 768px)  { /* md - Tablet */ }
@media (min-width: 1024px) { /* lg - Desktop */ }
@media (min-width: 1280px) { /* xl - Large */ }
```

### Layout Changes
| Breakpoint | Sidebar | Content |
|------------|---------|---------|
| Mobile (<768px) | Hidden, hamburger menu | Full width |
| Tablet (768-1024px) | Collapsed (icons only) | Remaining |
| Desktop (>1024px) | Full width (240px) | Remaining |

## 3.3 Grid System
```css
/* Content grid */
.grid-dashboard {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

/* Responsive */
@media (max-width: 1024px) {
  .grid-dashboard { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .grid-dashboard { grid-template-columns: 1fr; }
}
```

---

# 4. COMPONENTS

## 4.1 Sidebar

### Structure
```
┌─────────────────────────┐
│  🏠 NEWHOMES            │  ← Logo/Brand
│  Ocean Park             │
├─────────────────────────┤
│                         │
│  🏠 Dashboard           │  ← Active state
│  ─────────────────────  │
│  📣 Marketing           │  ← Hover state
│  💼 Sales               │
│  ⚙️ Operations          │
│  📋 Management          │
│  📚 Resources           │
│  ✅ Tracking            │
│                         │
├─────────────────────────┤
│  ⚙️ Settings            │  ← Bottom section
│  👤 Huanglu             │
└─────────────────────────┘
```

### States
```css
/* Default */
.nav-item {
  padding: 8px 12px;
  border-radius: 6px;
  color: var(--text-secondary);
}

/* Hover */
.nav-item:hover {
  background: var(--surface-hover);
  color: var(--text-primary);
}

/* Active */
.nav-item.active {
  background: var(--primary);
  color: white;
}
```

### Collapsed Mode (Tablet)
```
┌──────┐
│  🏠  │
├──────┤
│  📣  │
│  💼  │
│  ⚙️  │
│  📋  │
│  📚  │
│  ✅  │
├──────┤
│  👤  │
└──────┘
```

---

## 4.2 Stats Card

### Layout
```
┌─────────────────────────┐
│  📈                     │  ← Icon (24x24)
│  43%                    │  ← Value (text-3xl, bold)
│  Tiến độ tổng           │  ← Label (text-sm, muted)
│  ↑ 5% so với tuần trước │  ← Trend (text-xs, green/red)
└─────────────────────────┘
```

### Specs
```css
.stats-card {
  min-width: 200px;
  padding: 20px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.stats-card:hover {
  border-color: var(--primary);
  box-shadow: var(--shadow-md);
}
```

### Variants
| Type | Icon Color | Value Color |
|------|------------|-------------|
| Progress | Primary | Primary |
| Days Left | Warning | Default |
| High Priority | Danger | Danger |
| Files | Info | Default |

---

## 4.3 Progress Bar

### Layout
```
Marketing     ████████████░░░░░░░░░░░░░░░░░░  30%
```

### Specs
```css
.progress-bar {
  height: 8px;
  background: var(--border);
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: var(--primary);
  border-radius: 4px;
  transition: width 0.3s ease;
}

/* Category colors */
.progress-bar-fill.marketing { background: var(--marketing); }
.progress-bar-fill.sales { background: var(--sales); }
.progress-bar-fill.operations { background: var(--operations); }
```

### Interactive
```css
.progress-row {
  cursor: pointer;
}

.progress-row:hover {
  background: var(--surface-hover);
}

.progress-row:hover .progress-label {
  color: var(--primary);
}
```

---

## 4.4 Task Item

### Layout
```
┌─────────────────────────────────────────────────────────────────┐
│ ○ Setup Zalo OA menu                      🔴 HIGH   📅 Jan 22  │
│   Tạo menu chính, quick replies                      Marketing │
└─────────────────────────────────────────────────────────────────┘
```

### States
```css
/* Default */
.task-item {
  padding: 12px 16px;
  border-left: 3px solid transparent;
  background: var(--surface);
}

/* Hover */
.task-item:hover {
  background: var(--surface-hover);
}

/* Doing */
.task-item.doing {
  border-left-color: var(--info);
}

/* Overdue */
.task-item.overdue {
  border-left-color: var(--danger);
  background: #FEF2F2;
}

/* Completed */
.task-item.completed {
  opacity: 0.6;
}
.task-item.completed .task-title {
  text-decoration: line-through;
}
```

### Priority Badge
```css
.priority-badge {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 500;
}

.priority-badge.high {
  background: #FEE2E2;
  color: #DC2626;
}

.priority-badge.medium {
  background: #FEF3C7;
  color: #D97706;
}

.priority-badge.low {
  background: #F3F4F6;
  color: #6B7280;
}
```

---

## 4.5 Task Group

### Layout
```
┌─────────────────────────────────────────────────────────────────┐
│ WEBSITE                              19-21/01      3/4 done ✓  │
├─────────────────────────────────────────────────────────────────┤
│  ☑ Audit website hiện tại                                      │
│  ☑ Fix mobile responsive                                       │
│  ☑ Chuẩn hóa CTA → Zalo OA                                     │
│  ○ Thêm Trust signals                               📅 Jan 21  │
└─────────────────────────────────────────────────────────────────┘
```

### Specs
```css
.task-group {
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
}

.task-group-header {
  padding: 12px 16px;
  background: var(--surface-hover);
  border-bottom: 1px solid var(--border);
  font-weight: 600;
}

.task-group-body {
  /* Tasks here */
}
```

---

## 4.6 Section Header

### Layout
```
┌─────────────────────────────────────────────────────────────────┐
│ 📣 Marketing                                         [+ Task]  │
│ Tìm khách: Ads, SEO, Content, Zalo OA                          │
│                                                                 │
│ Tiến độ: 30%  ████████░░░░░░░░░░░░░░░░░░░░░░░░   7/23 tasks   │
│                                                                 │
│ [Tasks] [Overview] [KPIs] [Tài liệu]                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## 4.7 Button

### Variants
```css
/* Primary */
.btn-primary {
  background: var(--primary);
  color: white;
}
.btn-primary:hover {
  background: var(--primary-dark);
}

/* Secondary */
.btn-secondary {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-primary);
}
.btn-secondary:hover {
  background: var(--surface-hover);
}

/* Ghost */
.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
}
.btn-ghost:hover {
  background: var(--surface-hover);
  color: var(--text-primary);
}
```

### Sizes
```css
.btn-sm { padding: 6px 12px; font-size: 14px; }
.btn-md { padding: 8px 16px; font-size: 14px; }
.btn-lg { padding: 12px 24px; font-size: 16px; }
```

---

## 4.8 Checkbox

### Specs
```css
.checkbox {
  width: 18px;
  height: 18px;
  border: 2px solid var(--border-strong);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.checkbox:hover {
  border-color: var(--primary);
}

.checkbox.checked {
  background: var(--primary);
  border-color: var(--primary);
}

.checkbox.checked::after {
  content: '✓';
  color: white;
}
```

---

# 5. PAGE LAYOUTS

## 5.1 Dashboard

```
┌─────────────────────────────────────────────────────────────────┐
│ Dashboard                                                       │
│ Tổng quan dự án Newhomes Ocean Park                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐   │
│ │    43%     │ │  24 ngày   │ │    5       │ │   8/25     │   │
│ │  Tiến độ   │ │  Còn lại   │ │  Ưu tiên   │ │   Files    │   │
│ └────────────┘ └────────────┘ └────────────┘ └────────────┘   │
│                                                                 │
│ Tiến độ theo mảng                                              │
│ ───────────────────────────────────────────────────────────── │
│ Marketing     ████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  30%     │
│ Sales         ██████████████████████████░░░░░░░░░░░░  70%     │
│ Operations    ████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  20%     │
│ Management    ████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  20%     │
│ Resources     ████████████████████████████████░░░░░░  80%     │
│                                                                 │
│ Việc cần làm ưu tiên                               [+ Task]    │
│ ───────────────────────────────────────────────────────────── │
│ ○ Fix mobile responsive website          Marketing   Jan 20   │
│ ○ Setup Zalo OA menu                     Marketing   Jan 22   │
│ ○ Finalize SaleKit 21 trang              Sales       Jan 27   │
│ ○ Brief Content Writer                   Marketing   Jan 24   │
│ ○ Deploy dashboard to Vercel             Operations  Jan 18   │
│                                                                 │
│ [Xem tất cả tasks →]                                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 5.2 Section Page (Marketing example)

```
┌─────────────────────────────────────────────────────────────────┐
│ ← Dashboard  /  Marketing                                       │
├─────────────────────────────────────────────────────────────────┤
│ 📣 Marketing                                         [+ Task]  │
│ Tìm khách: Ads, SEO, Content, Zalo OA                          │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Tiến độ: 30%  ████████░░░░░░░░░░░░░░░░   7/23 tasks done   ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ [Tasks] [Overview] [KPIs] [Tài liệu]                           │
│ ═══════                                                         │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ SETUP                                  17-18/01    2/2 ✓    ││
│ ├─────────────────────────────────────────────────────────────┤│
│ │ ☑ Setup GitHub repo structure                               ││
│ │ ☑ Chốt design tokens & UI specs                             ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ WEBSITE                                19-21/01    0/4      ││
│ ├─────────────────────────────────────────────────────────────┤│
│ │ ○ Audit website hiện tại                          Jan 19   ││
│ │ ○ Fix mobile responsive                  🔴       Jan 20   ││
│ │ ○ Chuẩn hóa CTA → Zalo OA               🔴       Jan 21   ││
│ │ ○ Thêm Trust signals                              Jan 21   ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ ZALO OA                                22-23/01    0/3      ││
│ ├─────────────────────────────────────────────────────────────┤│
│ │ ○ Setup Zalo OA menu                    🔴       Jan 22   ││
│ │ ○ Cấu hình auto-reply Zalo                       Jan 22   ││
│ │ ○ Tạo tags phân loại leads                       Jan 23   ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 5.3 Tracking Page

```
┌─────────────────────────────────────────────────────────────────┐
│ ← Dashboard  /  Tracking                                        │
├─────────────────────────────────────────────────────────────────┤
│ ✅ Tracking                                                     │
│ Master checklist, timeline, milestones                          │
│                                                                 │
│ ┌──────────────────────────────────────────────────────────┐   │
│ │ 🎯 Deadline: 10/02/2026 (24 ngày còn lại)                │   │
│ └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│ [All] [Marketing] [Sales] [Ops] [Mgmt]    [Search...] 🔍       │
│                                                                 │
│ TIMELINE                                                        │
│ ─────────────────────────────────────────────────────────────  │
│ ● Phase 1: Setup             17-18/01 ─────────────── 100%     │
│ ○ Phase 2: Marketing         19-26/01 ─────────────── 30%      │
│ ○ Phase 3: Sales             27/01-03/02 ───────────── 0%      │
│ ○ Phase 4: Operations        04-07/02 ──────────────── 0%      │
│ ○ Phase 5: Final Check       08-10/02 ──────────────── 0%      │
│ ◎ 🚀 Restart Ads             21/02                             │
│                                                                 │
│ ALL TASKS (35)                                   Sort: Due date │
│ ─────────────────────────────────────────────────────────────  │
│ ☑ Setup GitHub repo              Marketing   Setup    Jan 17   │
│ ☑ Chốt design tokens             Marketing   Setup    Jan 17   │
│ ○ Setup Supabase project         Operations  Tech     Jan 18   │
│ ○ Deploy dashboard to Vercel     Operations  Tech     Jan 18   │
│ ○ Audit website hiện tại         Marketing   Website  Jan 19   │
│ ○ Fix mobile responsive    🔴    Marketing   Website  Jan 20   │
│ ...                                                             │
│                                                                 │
│ [Load more]                                                     │
└─────────────────────────────────────────────────────────────────┘
```

---

# 6. INTERACTIONS

## 6.1 Task Toggle
```
1. User clicks checkbox
2. Checkbox animates to checked state
3. API call: PUT /api/tasks/:id/toggle
4. On success:
   - Task text gets strikethrough
   - Progress bar updates
   - Stats card updates
5. On error:
   - Revert checkbox
   - Show toast error
```

## 6.2 Add Task
```
1. User clicks [+ Task] button
2. Modal opens with form:
   - Title (required)
   - Section (auto-filled if on section page)
   - Group (dropdown)
   - Priority (radio: high/medium/low)
   - Due date (date picker)
   - Description (textarea, optional)
3. User fills and submits
4. API call: POST /api/tasks
5. On success:
   - Modal closes
   - Task appears in list (with animation)
   - Toast: "Task created"
```

## 6.3 Navigation
```
1. User clicks sidebar item
2. Current item loses active state
3. Clicked item gains active state
4. Main content transitions out (fade)
5. New content loads
6. Content transitions in (fade)
7. URL updates (without page reload)
```

## 6.4 Search
```
1. User presses Cmd/Ctrl + K
2. Search modal opens (focus on input)
3. User types query
4. Results update as user types (debounced 300ms)
5. Results show:
   - Tasks matching query
   - Content matching query
6. User clicks result or presses Enter
7. Navigate to result location
8. Modal closes
```

---

# 7. MOBILE CONSIDERATIONS

## 7.1 Touch Targets
- Minimum: 44x44px
- Checkbox: 48x48px touch area
- Buttons: Full width on mobile

## 7.2 Gestures
- Swipe right on task: Mark complete
- Swipe left on task: Delete (with confirm)
- Pull to refresh: Reload data

## 7.3 Mobile Navigation
```
┌─────────────────────────┐
│ ☰  Newhomes     🔍  👤  │  ← Header with hamburger
├─────────────────────────┤
│                         │
│  Main content here      │
│                         │
├─────────────────────────┤
│ 🏠   📣   💼   ⚙️   ✅  │  ← Bottom tab bar
└─────────────────────────┘
```

---

# 8. ACCESSIBILITY

## 8.1 Requirements
- Color contrast ratio: 4.5:1 minimum
- Focus states visible
- Keyboard navigable
- Screen reader labels
- ARIA attributes

## 8.2 Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Cmd/Ctrl + K` | Open search |
| `Cmd/Ctrl + N` | New task |
| `Esc` | Close modal |
| `Tab` | Navigate |
| `Enter` | Select |
| `Space` | Toggle checkbox |

---

# 9. ASSETS NEEDED

## 9.1 Icons
- Use Lucide Icons (consistent with shadcn/ui)
- Section icons: Use emojis or custom icons

## 9.2 Logo
- SVG format
- Variants: Full (with text), Icon only
- Colors: Primary, White (for dark bg)

## 9.3 Images
- Empty states illustrations
- Error page illustration

---

*End of UI/UX Specification*
