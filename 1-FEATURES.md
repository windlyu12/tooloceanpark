# FEATURES SPECIFICATION
# Newhomes Ocean Park Dashboard

> **Version:** 2.0
> **Updated:** 17/01/2026

---

# 1. TỔNG QUAN

## 1.1 Mục đích
Dashboard quản lý dự án nội bộ cho chi nhánh Newhomes Ocean Park:
- Theo dõi tiến độ 6 mảng: Marketing, Sales, Operations, Management, Resources, Tracking
- Checklist công việc với persistent state
- Lưu trữ tài liệu, quy trình, hướng dẫn
- Share cho team/khách hàng xem một số phần

## 1.2 Users

| Role | Mô tả | Quyền |
|------|-------|-------|
| **Admin** | Owner (Huanglu) | Full CRUD, manage users |
| **Viewer** | Sale, team member | Chỉ xem pages được assign |
| **Public** | Khách hàng | Xem trang public (không login) |

## 1.3 Deadline
**10/02/2026** (trước Tết Nguyên Đán)

---

# 2. CORE FEATURES

## 2.1 Task System

### Data Model
```typescript
interface Task {
  id: string;
  title: string;
  description?: string;
  section_id: string;           // marketing, sales, operations...
  group?: string;               // "Website", "Zalo OA", "SEO"
  phase?: string;               // "Phase 1", "Phase 2"
  
  is_completed: boolean;
  completed_at?: Date;
  
  priority: 'high' | 'medium' | 'low';
  due_date?: Date;
  
  created_at: Date;
  updated_at: Date;
}
```

### Task Operations
| Action | Mô tả |
|--------|-------|
| Create | Tạo task mới (chọn section, group, priority, due_date) |
| Read | Xem list, filter by section/status/priority |
| Update | Sửa title, description, due_date, priority |
| Delete | Xóa task (có confirm) |
| Toggle | Check/uncheck completion |

### Task Grouping
Trong mỗi section, tasks được nhóm theo `group`:
```
Marketing Section
├── Group: "Website" (19-21/01)
│   ├── Task: Audit website
│   ├── Task: Fix mobile responsive
│   └── Task: Chuẩn hóa CTA
├── Group: "Zalo OA" (22-23/01)
│   ├── Task: Setup menu
│   └── Task: Cấu hình auto-reply
└── Group: "SEO" (24-26/01)
    └── Task: Content calendar
```

---

## 2.2 Progress Calculation

### Section Progress
```javascript
function calculateSectionProgress(sectionId) {
  const tasks = getTasksBySectionId(sectionId);
  const total = tasks.length;
  const completed = tasks.filter(t => t.is_completed).length;
  return total === 0 ? 0 : Math.round((completed / total) * 100);
}
```

### Overall Progress
```javascript
function calculateOverallProgress() {
  const allTasks = getAllTasks();
  const total = allTasks.length;
  const completed = allTasks.filter(t => t.is_completed).length;
  return total === 0 ? 0 : Math.round((completed / total) * 100);
}
```

### Dashboard Stats
| Stat | Công thức |
|------|-----------|
| Tiến độ tổng | % tasks completed / total |
| Ngày còn lại | Deadline (10/02) - Today |
| Ưu tiên cao | Count tasks where priority='high' AND !completed |
| Files hoàn thành | Số sections có progress > 80% |

---

## 2.3 Sections (6 mảng)

| # | Slug | Title | Icon | Mô tả |
|---|------|-------|------|-------|
| 1 | marketing | Marketing | 📣 | Ads, SEO, Content, Zalo OA |
| 2 | sales | Sales | 💼 | SaleKit, Scripts, Training |
| 3 | operations | Operations | ⚙️ | Quy trình thi công, timeline |
| 4 | management | Management | 📋 | Nhân sự, recruitment |
| 5 | resources | Resources | 📚 | Tài liệu, research |
| 6 | tracking | Tracking | ✅ | Master checklist, milestones |

### Section Data Model
```typescript
interface Section {
  id: string;
  slug: string;
  title: string;
  icon: string;
  description: string;
  order: number;
  overview_content?: string;    // Markdown
  
  // Computed
  total_tasks?: number;
  completed_tasks?: number;
  progress?: number;
}
```

---

## 2.4 Navigation & Routing

### URL Structure
```
/                       → Dashboard (Home)
/marketing              → Marketing section
/marketing?tab=tasks    → Marketing > Tasks tab
/marketing?tab=overview → Marketing > Overview tab
/sales                  → Sales section
/operations             → Operations section
/management             → Management section
/resources              → Resources section
/tracking               → Tracking (master checklist)
/auth/login             → Login page
/public/[slug]          → Public pages (no auth)
```

### Sidebar Navigation
- Click section → Navigate to section page
- Active state highlight
- Mobile: Hamburger menu
- Collapsible on tablet

---

## 2.5 Authentication

### Auth Flow
```
Public Pages (/public/*) → No auth required
                ↓
Login Page (/auth/login) → Email/Password or Google
                ↓
Protected Pages → Check role
                ↓
        ┌───────┴───────┐
      Admin           Viewer
   Full access    Limited access
```

### Permissions
| Feature | Admin | Viewer | Public |
|---------|-------|--------|--------|
| View all sections | ✅ | Assigned only | Public only |
| Create/Edit tasks | ✅ | ❌ | ❌ |
| Toggle task completion | ✅ | Own tasks | ❌ |
| Manage users | ✅ | ❌ | ❌ |
| View analytics | ✅ | ❌ | ❌ |

---

## 2.6 Search

### Scope
- Search trong tasks (title, description)
- Search trong section content (overview)
- Filter by section

### Implementation
- Client-side: Fuse.js (đủ cho scale nhỏ)
- Keyboard shortcut: `Cmd/Ctrl + K`

---

# 3. PAGE FEATURES

## 3.1 Dashboard (Home)

### Components
| Component | Mô tả |
|-----------|-------|
| Stats Row | 4 cards: Tiến độ, Ngày còn lại, Files, Ưu tiên |
| Progress Bars | 6 bars cho 6 sections, clickable |
| Priority Tasks | Top 5 tasks ưu tiên cao/sắp đến hạn |
| Add Task Button | Modal tạo task mới |

### Actions
| Action | Trigger | Result |
|--------|---------|--------|
| Click progress bar | Click "Marketing 30%" | Navigate to /marketing |
| Toggle task | Click checkbox | Update task, recalculate progress |
| Add task | Click [+] | Open modal, create task |
| View all | Click "Xem tất cả" | Navigate to /tracking |

---

## 3.2 Section Page (Marketing, Sales, etc.)

### Tabs
| Tab | Nội dung |
|-----|----------|
| Tasks | Danh sách tasks grouped by `group` |
| Overview | Markdown content (phễu, strategy) |
| KPIs | Bảng metrics và targets |
| Tài liệu | Links đến docs liên quan |

### Task List Features
- Group header với date range và progress
- Checkbox toggle
- Due date badge (overdue = red)
- Priority indicator (high = red dot)
- Add task button (trong section)

---

## 3.3 Tracking Page

### Features
- All tasks từ all sections
- Group by Phase (Phase 1, 2, 3, 4, 5)
- Filter by: Section, Status, Priority
- Search
- Bulk actions (future)

### Timeline View
```
● Phase 1: Setup (17-18/01) ────────── 100%
○ Phase 2: Marketing (19-26/01) ────── 30%
○ Phase 3: Sales (27/01-03/02) ─────── 0%
○ Phase 4: Operations (04-07/02) ───── 0%
○ Phase 5: Final (08-10/02) ────────── 0%
◎ 🚀 Restart Ads (21/02)
```

---

# 4. DATA PERSISTENCE

## 4.1 What Gets Saved
| Data | Storage | Sync |
|------|---------|------|
| Tasks | Database (Supabase) | Realtime |
| Task completion | Database | Realtime |
| Section content | Database hoặc Markdown files | On deploy |
| User preferences | localStorage | Local only |

## 4.2 Offline Support
- Basic: localStorage backup cho task toggles
- Sync khi online lại

---

# 5. NOTIFICATIONS (Future)

## 5.1 In-App
- Task overdue warning
- Approaching deadline (3 days)

## 5.2 External (Phase 2)
- Email digest
- Zalo notification

---

# 6. CHECKLIST TÍNH NĂNG

## Must Have (P0)
- [x] Task CRUD
- [x] Task toggle completion
- [x] Progress calculation
- [x] Dashboard với stats
- [x] Section pages với tabs
- [x] Tracking page
- [x] Authentication (email/password)
- [x] Responsive (mobile)

## Should Have (P1)
- [ ] Search (Cmd+K)
- [ ] Due date sorting
- [ ] Filter by status/priority
- [ ] Google login

## Nice to Have (P2)
- [ ] Drag & drop reorder
- [ ] Bulk actions
- [ ] Export to CSV
- [ ] Dark mode
- [ ] Notifications

---

*End of Features Specification*
