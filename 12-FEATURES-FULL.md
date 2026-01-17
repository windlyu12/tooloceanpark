# FEATURES SPECIFICATION - FULL VERSION
# Newhomes Ocean Park Dashboard

> **Version:** 2.0 FULL
> **Updated:** 17/01/2026

---

# THAY ĐỔI SO VỚI VERSION STANDARD

## Thêm mới: Knowledge Base Module

### Route mới
```
/knowledge
├── /knowledge/customers     # Chân dung khách hàng
├── /knowledge/packages      # Gói & Bảng giá  
├── /knowledge/scripts       # Scripts & Templates
├── /knowledge/training      # Training materials
├── /knowledge/groups        # Group seeding tactics
└── /knowledge/psychology    # Psychology cheatsheet
```

### Sidebar Navigation (Updated)

```
📊 Dashboard
├── 📣 Marketing
├── 💼 Sales
├── ⚙️ Operations
├── 📋 Management
├── 📚 Resources
├── ✅ Tracking
│
└── 📖 Knowledge Base  ← MỚI
    ├── 👤 Khách hàng
    ├── 📦 Packages
    ├── 💬 Scripts
    ├── 📚 Training
    ├── 👥 Groups
    └── 🧠 Psychology
```

---

# FULL FEATURE LIST

## 1. Dashboard (Giữ nguyên)
- [x] Overview stats (progress, countdown, priority tasks)
- [x] Section progress bars (6 sections)
- [x] Priority task list
- [x] Quick actions

## 2. Section Pages (Giữ nguyên)
- [x] 6 section pages (Marketing, Sales, Operations, Management, Resources, Tracking)
- [x] Task management (CRUD, toggle, filters)
- [x] Task grouping
- [x] KPI tables
- [x] Overview markdown
- [x] Documents links

## 3. Tracking Page (Giữ nguyên)
- [x] Master checklist
- [x] Phase timeline
- [x] All tasks view
- [x] Filters & search

## 4. Knowledge Base (MỚI)

### 4.1 Khách Hàng (/knowledge/customers)
- [x] Chân dung 3 segment (1PN, 2PN, 3PN)
- [x] Pain points chi tiết
- [x] Yếu tố quyết định (scoring matrix)
- [x] Tỷ lệ chuyển đổi
- [x] Ma trận NÊN/KHÔNG NÊN
- [x] Demographics

### 4.2 Packages (/knowledge/packages)
- [x] Bảng giá theo segment
- [x] Chi tiết gói 2PN Gia Đình
- [x] Vật liệu & đơn giá
- [x] Cam kết chất lượng
- [x] Điều khoản thanh toán

### 4.3 Scripts (/knowledge/scripts)
- [x] Scripts Telesale 2PN (với Copy button)
- [x] Scripts Telesale 3PN
- [x] Scripts Telesale 1PN
- [x] Zalo sequence 2PN (5 tin)
- [x] Zalo sequence 3PN (4 tin)
- [x] Auto-reply messages
- [x] Xử lý phản đối
- [x] Loss framing examples

### 4.4 Training (/knowledge/training)
- [x] Timeline 2 tuần
- [x] Nội dung tuần 1 (kiến thức)
- [x] Nội dung tuần 2 (thực hành)
- [x] Quiz mẫu
- [x] Roleplay scenarios
- [x] Checklist đánh giá

### 4.5 Groups (/knowledge/groups)
- [x] Timeline 4 tuần seeding
- [x] Post mẫu (tips, before/after)
- [x] Comment mẫu
- [x] Rules

### 4.6 Psychology (/knowledge/psychology)
- [x] Cheatsheet 10 nguyên lý
- [x] Áp dụng theo segment
- [x] Checklist trước tư vấn

---

# DATABASE CHANGES

## Thêm tables mới

```sql
-- Knowledge categories
CREATE TABLE knowledge_categories (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  icon TEXT,
  description TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Knowledge articles
CREATE TABLE knowledge_articles (
  id TEXT PRIMARY KEY,
  category_id TEXT REFERENCES knowledge_categories(id),
  title TEXT NOT NULL,
  content TEXT NOT NULL,  -- Markdown
  tags TEXT[],
  is_copyable BOOLEAN DEFAULT false,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Seed categories
INSERT INTO knowledge_categories (id, slug, title, icon, "order") VALUES
  ('kc_001', 'customers', 'Khách hàng', '👤', 1),
  ('kc_002', 'packages', 'Packages & Giá', '📦', 2),
  ('kc_003', 'scripts', 'Scripts & Templates', '💬', 3),
  ('kc_004', 'training', 'Training', '📚', 4),
  ('kc_005', 'groups', 'Group Seeding', '👥', 5),
  ('kc_006', 'psychology', 'Tâm lý học', '🧠', 6);
```

---

# API CHANGES

## Thêm endpoints mới

```
GET /api/knowledge/categories
GET /api/knowledge/categories/:slug
GET /api/knowledge/articles?category=:slug
GET /api/knowledge/articles/:id
GET /api/knowledge/search?q=:query
```

---

# COMPONENT CHANGES

## Thêm components mới

```
components/
├── knowledge/
│   ├── knowledge-nav.tsx          # Sub-navigation
│   ├── category-card.tsx          # Category cards
│   ├── article-list.tsx           # Article list
│   ├── article-content.tsx        # Markdown renderer
│   ├── copyable-block.tsx         # Copy-to-clipboard block
│   ├── search-knowledge.tsx       # Search within KB
│   └── segment-matrix.tsx         # Customer segment matrix
```

---

# PAGE CHANGES

## Thêm pages mới

```
app/
├── knowledge/
│   ├── page.tsx                   # Knowledge home
│   ├── layout.tsx                 # KB layout với sub-nav
│   ├── customers/
│   │   └── page.tsx               # Customer insights
│   ├── packages/
│   │   └── page.tsx               # Packages & pricing
│   ├── scripts/
│   │   └── page.tsx               # Scripts & templates
│   ├── training/
│   │   └── page.tsx               # Training materials
│   ├── groups/
│   │   └── page.tsx               # Group seeding
│   └── psychology/
│       └── page.tsx               # Psychology cheatsheet
```

---

# UI CHANGES

## Sidebar (Updated)

Thêm "Knowledge Base" section vào sidebar với sub-items.

## Mobile

Thêm tab "📖 KB" vào bottom navigation.

---

# ESTIMATED ADDITIONAL WORK

| Component | Time |
|-----------|------|
| Database schema + seed | 2 giờ |
| API routes | 3 giờ |
| Knowledge components | 4 giờ |
| 6 knowledge pages | 6 giờ |
| Copy feature | 1 giờ |
| Search feature | 2 giờ |
| Testing | 2 giờ |
| **TOTAL** | **~20 giờ (+2-3 ngày)** |

---

# FULL VERSION SUMMARY

| Module | Pages | Features |
|--------|-------|----------|
| Dashboard | 1 | Stats, progress, tasks |
| Sections | 6 | Tasks, KPIs, docs |
| Tracking | 1 | Master checklist |
| Knowledge | 6 | Scripts, training, psychology |
| Auth | 2 | Login, logout |
| **TOTAL** | **16 pages** | **Full system** |

---

*End of Features Specification - FULL Version*
