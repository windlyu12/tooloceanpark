-- ============================================================================
-- NEWHOMES OCEAN PARK DASHBOARD - DATABASE SEED (FULL VERSION)
-- Version: 2.0-FULL
-- Updated: 2026-01-17
-- ============================================================================

-- ============================================================================
-- 1. DROP EXISTING TABLES (if any)
-- ============================================================================
DROP TABLE IF EXISTS knowledge_articles CASCADE;
DROP TABLE IF EXISTS knowledge_categories CASCADE;
DROP TABLE IF EXISTS kpis CASCADE;
DROP TABLE IF EXISTS tasks CASCADE;
DROP TABLE IF EXISTS task_groups CASCADE;
DROP TABLE IF EXISTS sections CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS settings CASCADE;

-- ============================================================================
-- 2. CREATE TABLES
-- ============================================================================

-- Users table
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user', 'viewer')),
  avatar TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sections table
CREATE TABLE sections (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  icon TEXT,
  description TEXT,
  color TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Task groups table
CREATE TABLE task_groups (
  id TEXT PRIMARY KEY,
  section_id TEXT REFERENCES sections(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phase TEXT,
  start_date DATE,
  end_date DATE,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tasks table
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  section_id TEXT REFERENCES sections(id) ON DELETE CASCADE,
  group_id TEXT REFERENCES task_groups(id) ON DELETE SET NULL,
  phase TEXT,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('high', 'medium', 'low')),
  due_date DATE,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- KPIs table
CREATE TABLE kpis (
  id TEXT PRIMARY KEY,
  section_id TEXT REFERENCES sections(id) ON DELETE CASCADE,
  metric TEXT NOT NULL,
  target TEXT,
  actual TEXT,
  unit TEXT,
  status TEXT DEFAULT 'not_started' CHECK (status IN ('not_started', 'on_track', 'at_risk', 'achieved')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Knowledge categories table (NEW)
CREATE TABLE knowledge_categories (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  icon TEXT,
  description TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Knowledge articles table (NEW)
CREATE TABLE knowledge_articles (
  id TEXT PRIMARY KEY,
  category_id TEXT REFERENCES knowledge_categories(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT,
  tags TEXT[],
  is_copyable BOOLEAN DEFAULT FALSE,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Settings table
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- 3. CREATE INDEXES
-- ============================================================================

CREATE INDEX idx_tasks_section ON tasks(section_id);
CREATE INDEX idx_tasks_group ON tasks(group_id);
CREATE INDEX idx_tasks_priority ON tasks(priority);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);
CREATE INDEX idx_tasks_completed ON tasks(is_completed);
CREATE INDEX idx_task_groups_section ON task_groups(section_id);
CREATE INDEX idx_kpis_section ON kpis(section_id);
CREATE INDEX idx_knowledge_articles_category ON knowledge_articles(category_id);
CREATE INDEX idx_knowledge_articles_tags ON knowledge_articles USING GIN(tags);

-- ============================================================================
-- 4. SEED DATA - USERS
-- ============================================================================

INSERT INTO users (id, email, name, role) VALUES
  ('user_001', 'huanglu@newhomes.vn', 'Huang Lu', 'admin');

-- ============================================================================
-- 5. SEED DATA - SECTIONS
-- ============================================================================

INSERT INTO sections (id, slug, title, icon, description, color, "order") VALUES
  ('sec_001', 'marketing', 'Marketing', '📣', 'Tìm khách: Ads, SEO, Content, Zalo OA', '#3B82F6', 1),
  ('sec_002', 'sales', 'Sales', '💼', 'Quy trình bán hàng, SaleKit, Scripts', '#22C55E', 2),
  ('sec_003', 'operations', 'Operations', '⚙️', 'Quy trình thi công, timeline, handover', '#F97316', 3),
  ('sec_004', 'management', 'Management', '📋', 'Nhân sự, tổ chức, recruitment', '#A855F7', 4),
  ('sec_005', 'resources', 'Resources', '📚', 'Tài liệu, research, references', '#06B6D4', 5),
  ('sec_006', 'tracking', 'Tracking', '✅', 'Master checklist, timeline, milestones', '#EC4899', 6);

-- ============================================================================
-- 6. SEED DATA - TASK GROUPS
-- ============================================================================

INSERT INTO task_groups (id, section_id, name, phase, start_date, end_date, "order") VALUES
  -- Marketing groups
  ('grp_001', 'sec_001', 'Setup', 'Phase 1', '2026-01-17', '2026-01-18', 1),
  ('grp_002', 'sec_001', 'Website', 'Phase 2', '2026-01-19', '2026-01-21', 2),
  ('grp_003', 'sec_001', 'Zalo OA', 'Phase 2', '2026-01-22', '2026-01-23', 3),
  ('grp_004', 'sec_001', 'SEO', 'Phase 2', '2026-01-24', '2026-01-26', 4),
  
  -- Sales groups
  ('grp_005', 'sec_002', 'SaleKit', 'Phase 3', '2026-01-27', '2026-01-29', 1),
  ('grp_006', 'sec_002', 'Scripts', 'Phase 3', '2026-01-30', '2026-01-31', 2),
  ('grp_007', 'sec_002', 'Training', 'Phase 3', '2026-02-01', '2026-02-03', 3),
  
  -- Operations groups
  ('grp_008', 'sec_003', 'Tech Setup', 'Phase 1', '2026-01-17', '2026-01-18', 1),
  ('grp_009', 'sec_003', 'Process Docs', 'Phase 4', '2026-02-04', '2026-02-05', 2),
  
  -- Management groups
  ('grp_010', 'sec_004', 'Structure', 'Phase 4', '2026-02-04', '2026-02-05', 1),
  ('grp_011', 'sec_004', 'Recruitment', 'Phase 4', '2026-02-06', '2026-02-10', 2),
  
  -- Tracking groups
  ('grp_012', 'sec_006', 'Phase 1', 'Phase 1', '2026-01-17', '2026-01-18', 1),
  ('grp_013', 'sec_006', 'Phase 2', 'Phase 2', '2026-01-19', '2026-01-26', 2),
  ('grp_014', 'sec_006', 'Phase 3', 'Phase 3', '2026-01-27', '2026-02-03', 3),
  ('grp_015', 'sec_006', 'Phase 4', 'Phase 4', '2026-02-04', '2026-02-10', 4);

-- ============================================================================
-- 7. SEED DATA - TASKS
-- ============================================================================

INSERT INTO tasks (id, title, description, section_id, group_id, phase, priority, due_date, is_completed) VALUES
  -- Phase 1: Setup
  ('task_001', 'Setup GitHub repo structure', 'Tạo repo, folder structure cho project', 'sec_001', 'grp_001', 'Phase 1', 'high', '2026-01-17', true),
  ('task_002', 'Define design tokens (colors, fonts)', 'Warm Luxury Minimal style', 'sec_001', 'grp_001', 'Phase 1', 'high', '2026-01-17', true),
  ('task_003', 'Setup Supabase project', 'Database, Auth, API', 'sec_003', 'grp_008', 'Phase 1', 'high', '2026-01-17', false),
  ('task_004', 'Setup Vercel deployment', 'CI/CD pipeline', 'sec_003', 'grp_008', 'Phase 1', 'medium', '2026-01-18', false),
  
  -- Phase 2: Marketing
  ('task_005', 'Audit website hiện tại', 'Check mobile, CTA, SEO', 'sec_001', 'grp_002', 'Phase 2', 'high', '2026-01-19', false),
  ('task_006', 'Fix mobile responsive', 'Bảng giá, navigation', 'sec_001', 'grp_002', 'Phase 2', 'high', '2026-01-20', false),
  ('task_007', 'Add CTA buttons → Zalo', 'Mọi trang đều có CTA', 'sec_001', 'grp_002', 'Phase 2', 'high', '2026-01-20', false),
  ('task_008', 'Add trust signals', 'Logos đối tác, số liệu 1000+', 'sec_001', 'grp_002', 'Phase 2', 'medium', '2026-01-21', false),
  ('task_009', 'Setup Zalo OA menu', '4 menu items', 'sec_001', 'grp_003', 'Phase 2', 'high', '2026-01-22', false),
  ('task_010', 'Setup auto-reply messages', 'Welcome, ngoài giờ, đêm', 'sec_001', 'grp_003', 'Phase 2', 'high', '2026-01-22', false),
  ('task_011', 'Create Zalo tags system', '1PN, 2PN, 3PN, Hot, Warm, Cold', 'sec_001', 'grp_003', 'Phase 2', 'medium', '2026-01-23', false),
  ('task_012', 'Research keywords', 'Long-tail cho nội thất Vinhomes', 'sec_001', 'grp_004', 'Phase 2', 'medium', '2026-01-24', false),
  ('task_013', 'Create content calendar', '90 bài / 3 tháng', 'sec_001', 'grp_004', 'Phase 2', 'medium', '2026-01-25', false),
  ('task_014', 'Write SEO briefs', 'Template cho writer', 'sec_001', 'grp_004', 'Phase 2', 'medium', '2026-01-26', false),
  
  -- Phase 3: Sales
  ('task_015', 'Design SaleKit 21 trang', 'Canva, Warm Luxury Minimal', 'sec_002', 'grp_005', 'Phase 3', 'high', '2026-01-29', false),
  ('task_016', 'Write scripts telesale', '2PN, 3PN, 1PN', 'sec_002', 'grp_006', 'Phase 3', 'high', '2026-01-30', false),
  ('task_017', 'Write Zalo templates', 'Sequence 5 tin 2PN, 4 tin 3PN', 'sec_002', 'grp_006', 'Phase 3', 'high', '2026-01-31', false),
  ('task_018', 'Create training materials', 'Slides, quiz, checklist', 'sec_002', 'grp_007', 'Phase 3', 'medium', '2026-02-02', false),
  ('task_019', 'Training team', 'Roleplay, practice', 'sec_002', 'grp_007', 'Phase 3', 'medium', '2026-02-03', false),
  
  -- Phase 4: Operations & Management
  ('task_020', 'Document quy trình 8 bước', 'Từ ký HĐ đến bàn giao', 'sec_003', 'grp_009', 'Phase 4', 'medium', '2026-02-05', false),
  ('task_021', 'Xác định org chart', 'Cơ cấu team Ocean Park', 'sec_004', 'grp_010', 'Phase 4', 'medium', '2026-02-05', false),
  ('task_022', 'Viết JD Supervisor', 'Yêu cầu, trách nhiệm, lương', 'sec_004', 'grp_011', 'Phase 4', 'medium', '2026-02-07', false),
  ('task_023', 'Viết JD Sales', 'Yêu cầu, KPIs, commission', 'sec_004', 'grp_011', 'Phase 4', 'medium', '2026-02-08', false),
  
  -- Final
  ('task_024', 'Final review all materials', 'Check mọi thứ trước deadline', 'sec_006', 'grp_015', 'Phase 4', 'high', '2026-02-09', false),
  ('task_025', 'Go live checklist', 'Đảm bảo sẵn sàng', 'sec_006', 'grp_015', 'Phase 4', 'high', '2026-02-10', false);

-- ============================================================================
-- 8. SEED DATA - KPIs
-- ============================================================================

INSERT INTO kpis (id, section_id, metric, target, actual, unit, status) VALUES
  -- Marketing KPIs
  ('kpi_001', 'sec_001', 'Reach/tuần', '500-1000', NULL, 'người', 'not_started'),
  ('kpi_002', 'sec_001', 'Leads/tuần', '50-100', NULL, 'tin nhắn', 'not_started'),
  ('kpi_003', 'sec_001', 'CPL', '< 500k', NULL, 'VND', 'not_started'),
  ('kpi_004', 'sec_001', 'Response time', '< 15 phút', NULL, 'phút', 'not_started'),
  
  -- Sales KPIs
  ('kpi_005', 'sec_002', 'Lead → Consult', '> 60%', NULL, '%', 'not_started'),
  ('kpi_006', 'sec_002', 'Consult → Quote', '> 40%', NULL, '%', 'not_started'),
  ('kpi_007', 'sec_002', 'Quote → Close', '> 20%', NULL, '%', 'not_started'),
  
  -- Operations KPIs
  ('kpi_008', 'sec_003', 'On-time delivery', '> 95%', NULL, '%', 'not_started'),
  ('kpi_009', 'sec_003', 'Quality score', '> 4.5/5', NULL, 'điểm', 'not_started');

-- ============================================================================
-- 9. SEED DATA - KNOWLEDGE CATEGORIES (NEW)
-- ============================================================================

INSERT INTO knowledge_categories (id, slug, title, icon, description, "order") VALUES
  ('kc_001', 'customers', 'Khách hàng', '👤', 'Chân dung, pain points, conversion', 1),
  ('kc_002', 'packages', 'Packages & Giá', '📦', 'Bảng giá, vật liệu, cam kết', 2),
  ('kc_003', 'scripts', 'Scripts & Templates', '💬', 'Telesale, Zalo, xử lý phản đối', 3),
  ('kc_004', 'training', 'Training', '📚', 'Chương trình 2 tuần, quiz, roleplay', 4),
  ('kc_005', 'groups', 'Group Seeding', '👥', 'Chiến thuật, post mẫu, rules', 5),
  ('kc_006', 'psychology', 'Tâm lý học', '🧠', '10 nguyên lý, checklist', 6);

-- ============================================================================
-- 10. SEED DATA - KNOWLEDGE ARTICLES (NEW)
-- ============================================================================

INSERT INTO knowledge_articles (id, category_id, title, tags, is_copyable, "order") VALUES
  -- Customers category
  ('ka_001', 'kc_001', 'Tổng quan 3 segment', ARRAY['segment', 'overview'], false, 1),
  ('ka_002', 'kc_001', '2PN Gia đình - Pain points', ARRAY['2pn', 'pain-point'], false, 2),
  ('ka_003', 'kc_001', '3PN Cao cấp - Pain points', ARRAY['3pn', 'pain-point'], false, 3),
  ('ka_004', 'kc_001', '1PN Đầu tư - Pain points', ARRAY['1pn', 'pain-point'], false, 4),
  ('ka_005', 'kc_001', 'Ma trận NÊN/KHÔNG NÊN nói', ARRAY['matrix', 'dos-donts'], true, 5),
  
  -- Packages category
  ('ka_006', 'kc_002', 'Bảng giá theo segment', ARRAY['pricing', 'packages'], true, 1),
  ('ka_007', 'kc_002', 'Chi tiết gói 2PN Gia đình', ARRAY['2pn', 'detail'], true, 2),
  ('ka_008', 'kc_002', 'Cam kết & Điều khoản thanh toán', ARRAY['terms', 'payment'], true, 3),
  
  -- Scripts category
  ('ka_009', 'kc_003', 'Script Telesale 2PN', ARRAY['telesale', '2pn', 'script'], true, 1),
  ('ka_010', 'kc_003', 'Script Telesale 3PN', ARRAY['telesale', '3pn', 'script'], true, 2),
  ('ka_011', 'kc_003', 'Script Telesale 1PN', ARRAY['telesale', '1pn', 'script'], true, 3),
  ('ka_012', 'kc_003', 'Zalo Sequence 2PN (5 tin)', ARRAY['zalo', '2pn', 'sequence'], true, 4),
  ('ka_013', 'kc_003', 'Zalo Sequence 3PN (4 tin)', ARRAY['zalo', '3pn', 'sequence'], true, 5),
  ('ka_014', 'kc_003', 'Auto-reply messages', ARRAY['zalo', 'auto-reply'], true, 6),
  ('ka_015', 'kc_003', 'Xử lý phản đối', ARRAY['objection', 'handling'], true, 7),
  
  -- Training category
  ('ka_016', 'kc_004', 'Timeline Training 2 tuần', ARRAY['training', 'timeline'], false, 1),
  ('ka_017', 'kc_004', 'Tuần 1: Kiến thức', ARRAY['training', 'week1'], false, 2),
  ('ka_018', 'kc_004', 'Tuần 2: Thực hành', ARRAY['training', 'week2'], false, 3),
  ('ka_019', 'kc_004', 'Quiz mẫu', ARRAY['training', 'quiz'], true, 4),
  ('ka_020', 'kc_004', 'Roleplay Scenarios', ARRAY['training', 'roleplay'], false, 5),
  
  -- Groups category
  ('ka_021', 'kc_005', 'Timeline 4 tuần seeding', ARRAY['groups', 'timeline'], false, 1),
  ('ka_022', 'kc_005', 'Post mẫu - Tips', ARRAY['groups', 'post', 'tips'], true, 2),
  ('ka_023', 'kc_005', 'Post mẫu - Before/After', ARRAY['groups', 'post', 'case-study'], true, 3),
  ('ka_024', 'kc_005', 'Comment mẫu', ARRAY['groups', 'comment'], true, 4),
  
  -- Psychology category
  ('ka_025', 'kc_006', '10 Nguyên lý tâm lý học', ARRAY['psychology', 'principles'], false, 1),
  ('ka_026', 'kc_006', 'Áp dụng theo segment', ARRAY['psychology', 'segment'], false, 2),
  ('ka_027', 'kc_006', 'Checklist trước tư vấn', ARRAY['psychology', 'checklist'], true, 3);

-- ============================================================================
-- 11. SEED DATA - SETTINGS
-- ============================================================================

INSERT INTO settings (key, value) VALUES
  ('project', '{
    "name": "Newhomes Ocean Park",
    "deadline": "2026-02-10",
    "timezone": "Asia/Ho_Chi_Minh"
  }'::jsonb),
  
  ('milestones', '[
    {"date": "2026-01-17", "label": "Kick-off dự án"},
    {"date": "2026-01-26", "label": "Marketing ready"},
    {"date": "2026-02-03", "label": "Sales ready"},
    {"date": "2026-02-10", "label": "All systems go"},
    {"date": "2026-02-21", "label": "Restart Ads"},
    {"date": "2026-03-01", "label": "Grand Opening"}
  ]'::jsonb);

-- ============================================================================
-- 12. CREATE VIEWS
-- ============================================================================

-- Section stats view
CREATE OR REPLACE VIEW section_stats AS
SELECT 
  s.id,
  s.slug,
  s.title,
  s.icon,
  s.color,
  COUNT(t.id) as total_tasks,
  COUNT(CASE WHEN t.is_completed THEN 1 END) as completed_tasks,
  ROUND(
    CASE 
      WHEN COUNT(t.id) > 0 
      THEN (COUNT(CASE WHEN t.is_completed THEN 1 END)::NUMERIC / COUNT(t.id)::NUMERIC) * 100 
      ELSE 0 
    END, 
    1
  ) as progress
FROM sections s
LEFT JOIN tasks t ON t.section_id = s.id
GROUP BY s.id, s.slug, s.title, s.icon, s.color
ORDER BY s."order";

-- Dashboard stats view
CREATE OR REPLACE VIEW dashboard_stats AS
SELECT 
  (SELECT COUNT(*) FROM tasks) as total_tasks,
  (SELECT COUNT(*) FROM tasks WHERE is_completed = true) as completed_tasks,
  (SELECT COUNT(*) FROM tasks WHERE priority = 'high' AND is_completed = false) as high_priority_pending,
  (SELECT COUNT(*) FROM tasks WHERE due_date < CURRENT_DATE AND is_completed = false) as overdue_tasks,
  ROUND(
    (SELECT COUNT(*) FROM tasks WHERE is_completed = true)::NUMERIC / 
    NULLIF((SELECT COUNT(*) FROM tasks), 0)::NUMERIC * 100,
    1
  ) as overall_progress;

-- ============================================================================
-- 13. ENABLE ROW LEVEL SECURITY (Optional)
-- ============================================================================

-- Uncomment if you want to enable RLS
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE task_groups ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE kpis ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE knowledge_categories ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE knowledge_articles ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- END OF SEED FILE
-- ============================================================================
