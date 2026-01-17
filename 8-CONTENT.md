# CONTENT SPECIFICATION
# Newhomes Ocean Park Dashboard

> **Version:** 2.0
> **Updated:** 17/01/2026

---

# MỤC LỤC

1. [Project Info](#1-project-info)
2. [Marketing Content](#2-marketing-content)
3. [Sales Content](#3-sales-content)
4. [Operations Content](#4-operations-content)
5. [Management Content](#5-management-content)
6. [Resources Content](#6-resources-content)
7. [Tracking Content](#7-tracking-content)

---

# 1. PROJECT INFO

## 1.1 Project Metadata

```json
{
  "name": "Newhomes Ocean Park",
  "tagline": "1000+ căn hộ Vinhomes tin chọn",
  "deadline": "2026-02-10",
  "timezone": "Asia/Ho_Chi_Minh",
  "milestones": [
    { "date": "2026-01-17", "label": "Kick-off dự án" },
    { "date": "2026-01-26", "label": "Marketing ready" },
    { "date": "2026-02-03", "label": "Sales ready" },
    { "date": "2026-02-10", "label": "All systems go" },
    { "date": "2026-02-21", "label": "Restart Ads" },
    { "date": "2026-03-01", "label": "Grand Opening Ocean Park" }
  ]
}
```

## 1.2 Company Info

```markdown
**Công ty CP Xây dựng và Nội thất Newhomes**

- 🏠 1000+ công trình đã hoàn thành
- 🏭 Xưởng sản xuất 1000m²
- ✅ Bảo hành 2 năm, bảo trì 5 năm
- 📍 Khu vực: Vinhomes Smart City, Ocean Park

**Đối tác vật liệu:**
An Cường, Hafele, Blum, Dulux, Jotun
```

---

# 2. MARKETING CONTENT

## 2.1 Section Info

| Field | Value |
|-------|-------|
| slug | `marketing` |
| title | Marketing |
| icon | 📣 |
| description | Tìm khách: Ads, SEO, Content, Zalo OA |
| color | #3B82F6 |

## 2.2 Overview Markdown

```markdown
## Mục tiêu

Sẵn sàng chạy ads sau Tết (21/02/2026)

## Phễu Marketing

```
Ads/SEO/Organic → Website → Zalo OA → Lead cho Sales
```

## Channels chính

### 1. Facebook Ads
- **Target:** Gia đình trẻ 28-38 tuổi, có con nhỏ
- **Budget:** 10-15 triệu/tháng
- **Creative:** Hình render + Video tiến độ + Before/After
- **Objective:** Lead generation → Zalo OA

### 2. SEO & Content
- **Target:** 90 bài / 3 tháng (~7-8 bài/tuần)
- **Focus:** Long-tail keywords về nội thất căn hộ Vinhomes
- **Clusters:** Thiết kế, Báo giá, Quy trình, Case study

### 3. Zalo OA
- **Role:** Kênh chính để nurture leads
- **Features:** Auto-reply, Tags phân loại, Broadcast
- **SLA:** Response time < 15 phút

## Phân khúc khách hàng

| Phân khúc | Đặc điểm | Pain Points |
|-----------|----------|-------------|
| **2PN - Gia đình trẻ** | 28-38 tuổi, con nhỏ | Tiến độ nhanh, vật liệu an toàn |
| **3PN - Trung lưu** | 35-50 tuổi, thu nhập cao | Thẩm mỹ, chất lượng cao cấp |

## Quyết định đã chốt

- ✅ Dùng Zalo OA làm kênh chính (tập trung 100%)
- ✅ Tạm dừng ads trước Tết, restart sau 21/2
- ✅ Thuê agency mới (có báo cáo tuần)
- ✅ Ads: Lọc khách bằng nội dung (giá khởi điểm, chỉ trọn gói)
```

## 2.3 KPIs

| Metric | Target | Description |
|--------|--------|-------------|
| Reach/tuần | 500-1000 | Số người tiếp cận qua ads |
| Leads/tuần | 50-100 | Số tin nhắn Zalo OA mới |
| CPL | < 500k VND | Chi phí mỗi lead |
| Response time | < 15 phút | Thời gian phản hồi Zalo |
| Website traffic | +30%/tháng | Tăng trưởng organic |

## 2.4 Task Groups

| Group | Date Range | Description |
|-------|------------|-------------|
| Setup | 17-18/01 | GitHub, Design tokens, Tech setup |
| Website | 19-21/01 | Audit, Fix mobile, CTA, Trust signals |
| Zalo OA | 22-23/01 | Menu, Auto-reply, Tags |
| SEO | 24-26/01 | Keywords, Content calendar, Brief |
| Ads | Sau Tết | Setup campaigns, Creative |

## 2.5 Documents

| Title | Status | URL |
|-------|--------|-----|
| Kế hoạch Marketing Q1 | ✅ Done | - |
| Research thị trường TQ | ✅ Done | - |
| Content Calendar | 🔄 In Progress | - |
| Creative Brief | ⏳ Not Started | - |

---

# 3. SALES CONTENT

## 3.1 Section Info

| Field | Value |
|-------|-------|
| slug | `sales` |
| title | Sales |
| icon | 💼 |
| description | Quy trình bán hàng, SaleKit, Scripts |
| color | #22C55E |

## 3.2 Overview Markdown

```markdown
## Mục tiêu

Hoàn thiện quy trình sales chuyên nghiệp cho Ocean Park

## SaleKit 21 trang

Tài liệu tư vấn trực tiếp, thiết kế theo style "Warm Luxury Minimal"

### Cấu trúc SaleKit

| Phần | Trang | Nội dung |
|------|-------|----------|
| Opening | 1-3 | Cover, Giới thiệu, Pain points |
| Solution | 4-9 | Quy trình 8 bước, Timeline, Cam kết |
| Proof | 10-15 | Portfolio, Testimonials |
| Offer | 16-19 | Gói dịch vụ, Báo giá mẫu |
| CTA | 20-21 | Ưu đãi, Liên hệ |

## Quy trình Sales 7 bước

1. **Lead vào** → Zalo OA tự động chào
2. **Sale tiếp nhận** (< 15 phút)
3. **Tư vấn sơ bộ** qua chat/call
4. **Hẹn gặp/khảo sát** tại căn hộ
5. **Báo giá** (dùng tool báo giá interactive)
6. **Follow-up** (3-5-7 ngày)
7. **Chốt deal** hoặc nurture tiếp

## Tâm lý học trong Sales

### SPIN Selling
- **S**ituation: Hỏi về tình huống hiện tại
- **P**roblem: Khám phá vấn đề
- **I**mplication: Đào sâu hệ quả
- **N**eed-payoff: Dẫn dắt giải pháp

### Feel-Felt-Found
- "Em hiểu anh/chị cảm thấy lo lắng về tiến độ..."
- "Nhiều khách hàng trước đây cũng cảm thấy như vậy..."
- "Và họ nhận ra rằng với quy trình 8 bước..."

### Response Time Effect
- < 5 phút: Conversion +391%
- 5-10 phút: Conversion +160%
- > 30 phút: Giảm 21x

## Xử lý phản đối

| Phản đối | Script |
|----------|--------|
| "Giá cao quá" | "Em hiểu, vậy mình xem qua những gì bao gồm trong gói..." |
| "Cần suy nghĩ" | "Dạ, anh/chị cần thêm thông tin gì để quyết định ạ?" |
| "So với đối thủ" | "Anh/chị đang so với bên nào ạ? Để em phân tích..." |
```

## 3.3 KPIs

| Metric | Target | Description |
|--------|--------|-------------|
| Lead → Consult | > 60% | Tỷ lệ lead được tư vấn |
| Consult → Quote | > 40% | Tỷ lệ được báo giá |
| Quote → Close | > 20% | Tỷ lệ chốt deal |
| Avg deal size | > 150tr | Giá trị trung bình đơn hàng |
| Follow-up rate | 100% | Tỷ lệ follow-up đúng hạn |

## 3.4 Task Groups

| Group | Date Range | Description |
|-------|------------|-------------|
| SaleKit | 27-29/01 | Thiết kế 21 trang, Review |
| Scripts | 30-31/01 | Viết scripts theo phân khúc |
| Training | 01-03/02 | Training team, Role-play |

## 3.5 Documents

| Title | Status | URL |
|-------|--------|-----|
| SaleKit 21 trang | 🔄 In Progress | Canva |
| Scripts tư vấn | ⏳ Not Started | - |
| Objection Handling | ⏳ Not Started | - |
| Pricing Tool | 🔄 In Progress | GitHub Pages |

---

# 4. OPERATIONS CONTENT

## 4.1 Section Info

| Field | Value |
|-------|-------|
| slug | `operations` |
| title | Operations |
| icon | ⚙️ |
| description | Quy trình thi công, timeline, handover |
| color | #F97316 |

## 4.2 Overview Markdown

```markdown
## Quy trình thi công 8 bước

### Bước 1: Ký hợp đồng
- Đặt cọc 30%
- Xác nhận scope công việc
- Cam kết timeline

### Bước 2: Khảo sát chi tiết
- Đo đạc chính xác
- Chụp ảnh hiện trạng
- Ghi nhận yêu cầu đặc biệt

### Bước 3: Thiết kế 3D
- Render phối cảnh
- Bản vẽ kỹ thuật
- Bảng vật liệu chi tiết

### Bước 4: Duyệt thiết kế
- Trình bày với khách
- Chỉnh sửa theo feedback
- Ký xác nhận thiết kế

### Bước 5: Sản xuất
- Đặt hàng vật liệu
- Sản xuất tại xưởng 1000m²
- Kiểm tra chất lượng

### Bước 6: Thi công
- Thi công theo timeline
- Cập nhật tiến độ hàng tuần
- Giám sát chất lượng

### Bước 7: Nghiệm thu
- Checklist kiểm tra 50+ hạng mục
- Sửa chữa (nếu có)
- Vệ sinh công trình

### Bước 8: Bàn giao
- Thanh toán phần còn lại
- Hướng dẫn sử dụng
- Kích hoạt bảo hành

## Timeline chuẩn

| Loại căn hộ | Thời gian | Chi tiết |
|-------------|-----------|----------|
| Căn 2PN | 30-35 ngày | Thiết kế 5d + Sản xuất 15d + Thi công 10-15d |
| Căn 3PN | 40-45 ngày | Thiết kế 7d + Sản xuất 20d + Thi công 13-18d |

## Cam kết chất lượng

- ✅ **Bảo hành 2 năm** - Toàn bộ công trình
- ✅ **Bảo trì 5 năm** - Hỗ trợ sau bảo hành
- ✅ **Xưởng 1000m²** - Tự sản xuất, kiểm soát chất lượng
- ✅ **Vật liệu chính hãng** - An Cường, Hafele, Blum

## Đối tác vật liệu

| Đối tác | Sản phẩm |
|---------|----------|
| An Cường | Gỗ công nghiệp, MDF, Laminate |
| Hafele | Phụ kiện, ray trượt, bản lề |
| Blum | Hệ thống ngăn kéo, giảm chấn |
| Dulux/Jotun | Sơn nội thất cao cấp |
```

## 4.3 KPIs

| Metric | Target | Description |
|--------|--------|-------------|
| On-time delivery | > 95% | Bàn giao đúng hạn |
| Quality score | > 4.5/5 | Điểm đánh giá chất lượng |
| Rework rate | < 5% | Tỷ lệ phải làm lại |
| Customer satisfaction | > 4.5/5 | Điểm hài lòng khách hàng |

## 4.4 Task Groups

| Group | Date Range | Description |
|-------|------------|-------------|
| Tech Setup | 17-18/01 | Supabase, Vercel |
| Process Docs | 04-05/02 | Document quy trình |
| Templates | 06-07/02 | Timeline templates |

## 4.5 Documents

| Title | Status | URL |
|-------|--------|-----|
| Quy trình 8 bước | ⏳ Not Started | - |
| Timeline Template 2PN | ⏳ Not Started | - |
| Timeline Template 3PN | ⏳ Not Started | - |
| Checklist bàn giao | ⏳ Not Started | - |

---

# 5. MANAGEMENT CONTENT

## 5.1 Section Info

| Field | Value |
|-------|-------|
| slug | `management` |
| title | Management |
| icon | 📋 |
| description | Nhân sự, tổ chức, recruitment |
| color | #A855F7 |

## 5.2 Overview Markdown

```markdown
## Cơ cấu tổ chức Ocean Park

```
Giám đốc (Founder)
    │
    ├── Supervisor Ocean Park
    │       ├── Sales 1
    │       ├── Sales 2
    │       └── Sales 3 (nếu cần)
    │
    └── Design Team (shared)
            ├── Technical Designer
            └── Creative Designer
```

## Recruitment Plan Q1/2026

| Vị trí | Số lượng | Timeline | Status |
|--------|----------|----------|--------|
| Supervisor | 1 | Tháng 2 | 🔍 Recruiting |
| Sales | 1-2 | Tháng 2-3 | ⏳ Pending |
| Technical Designer | 1 | Q2/2026 | ⏳ Later |

## Yêu cầu ứng viên

### Supervisor
**Trách nhiệm:**
- Quản lý đội Sales Ocean Park
- Training và coaching
- Báo cáo tuần cho Giám đốc
- Đảm bảo target doanh số

**Yêu cầu:**
- Kinh nghiệm: 3+ năm sales nội thất
- Kỹ năng: Quản lý team, training
- Thái độ: Proactive, responsible

**Lương:** Negotiable + Commission

### Sales
**Trách nhiệm:**
- Tiếp nhận và tư vấn khách hàng
- Follow-up và chốt deal
- Cập nhật CRM

**Yêu cầu:**
- Kinh nghiệm: 1+ năm sales (ưu tiên nội thất)
- Kỹ năng: Giao tiếp, presentation
- Thái độ: Nhiệt tình, học hỏi

**Lương:** Basic + Commission (tổng ~15-25tr)

## Quy trình tuyển dụng

1. **Đăng tin** - Facebook, Vietnamworks
2. **Sàng lọc CV** - 2-3 ngày
3. **Phỏng vấn vòng 1** - HR screening
4. **Phỏng vấn vòng 2** - Giám đốc
5. **Thử việc** - 2 tháng
6. **Chính thức** - Ký hợp đồng
```

## 5.3 KPIs

| Metric | Target | Description |
|--------|--------|-------------|
| Time to hire | < 30 ngày | Thời gian tuyển dụng |
| Retention rate | > 80% | Tỷ lệ giữ chân nhân viên |
| Training completion | 100% | Hoàn thành training |

## 5.4 Task Groups

| Group | Date Range | Description |
|-------|------------|-------------|
| Structure | 04-05/02 | Xác định cơ cấu team |
| Recruitment | 06-10/02 | Viết JD, đăng tin |

## 5.5 Documents

| Title | Status | URL |
|-------|--------|-----|
| Org Chart | ⏳ Not Started | - |
| JD Supervisor | ⏳ Not Started | - |
| JD Sales | ⏳ Not Started | - |
| Interview Guide | ⏳ Not Started | - |

---

# 6. RESOURCES CONTENT

## 6.1 Section Info

| Field | Value |
|-------|-------|
| slug | `resources` |
| title | Resources |
| icon | 📚 |
| description | Tài liệu, research, references |
| color | #06B6D4 |

## 6.2 Overview Markdown

```markdown
## Tài liệu đã có

### Strategy & Planning
- ✅ **Kế hoạch bán hàng A-Z** - Chiến lược tổng thể
- ✅ **Marketing nội thất Trung Quốc** - Research thị trường
- ✅ **Tâm lý học hành vi trong Sales** - Framework tâm lý

### Sales Materials
- ✅ **SaleKit 25 trang** - Version cũ
- 🔄 **SaleKit 21 trang** - Đang update theo phong cách mới
- 🔄 **Bảng báo giá interactive** - Tool trên GitHub Pages

### Process Docs
- ⏳ **Quy trình thi công 8 bước** - Cần document
- ⏳ **Timeline templates** - Cần tạo
- ⏳ **Checklist bàn giao** - Cần tạo

## Cần bổ sung

### Content Assets
- [ ] Case studies công trình (5-10 bộ)
- [ ] Video testimonials khách hàng
- [ ] Before/After gallery
- [ ] Ảnh xưởng sản xuất

### Templates
- [ ] Email templates
- [ ] Zalo message templates
- [ ] Contract templates
- [ ] Invoice templates

### Training Materials
- [ ] Sales training slides
- [ ] Product knowledge guide
- [ ] FAQ document

## Nguồn tham khảo

### Design Inspiration
- Pinterest: Interior design boards
- Behance: Brochure design
- Dribbble: UI/UX patterns

### Competitors
- Nội thất Hòa Phát
- An Gia Furniture
- Nội thất Đại Việt

### Industry Reports
- Vietnam Furniture Report 2025
- Interior Design Trends Asia
```

## 6.3 Task Groups

| Group | Date Range | Description |
|-------|------------|-------------|
| Existing Docs | Done | Organize existing materials |
| New Docs | Ongoing | Create missing documents |

## 6.4 Documents

| Title | Status | URL |
|-------|--------|-----|
| Kế hoạch bán hàng A-Z | ✅ Done | Project Knowledge |
| SaleKit 25 trang (cũ) | ✅ Done | Canva |
| Research tâm lý học | ✅ Done | Project Knowledge |
| Marketing TQ research | ✅ Done | Project Knowledge |
| Case studies | 🔄 In Progress | - |

---

# 7. TRACKING CONTENT

## 7.1 Section Info

| Field | Value |
|-------|-------|
| slug | `tracking` |
| title | Tracking |
| icon | ✅ |
| description | Master checklist, timeline, milestones |
| color | #EC4899 |

## 7.2 Overview Markdown

```markdown
## Deadline chính

🎯 **Trước Tết: 10/02/2026**

## Phases

| Phase | Thời gian | Focus | Status |
|-------|-----------|-------|--------|
| Phase 1 | 17-18/01 | Setup (GitHub, Design, Supabase) | 🔄 In Progress |
| Phase 2 | 19-26/01 | Marketing (Website, Zalo, SEO) | ⏳ Upcoming |
| Phase 3 | 27/01-03/02 | Sales (SaleKit, Scripts, Training) | ⏳ Upcoming |
| Phase 4 | 04-07/02 | Operations & Management | ⏳ Upcoming |
| Phase 5 | 08-10/02 | Final check & Polish | ⏳ Upcoming |

## Milestones

| Date | Milestone | Description |
|------|-----------|-------------|
| 📌 17/01 | Kick-off | Bắt đầu dự án |
| 📌 26/01 | Marketing Ready | Website, Zalo OA sẵn sàng |
| 📌 03/02 | Sales Ready | SaleKit, Scripts hoàn thành |
| 📌 10/02 | All Systems Go | Tất cả sẵn sàng |
| 🚀 21/02 | Restart Ads | Chạy quảng cáo sau Tết |
| 🎉 01/03 | Grand Opening | Khai trương Ocean Park |

## Timeline Visual

```
Jan 17    Jan 26    Feb 03    Feb 10    Feb 21    Mar 01
  │         │         │         │         │         │
  ├─────────┼─────────┼─────────┼─────────┼─────────┤
  │ Phase 1 │ Phase 2 │ Phase 3 │ Phase 4 │   Tết   │
  │  Setup  │Marketing│  Sales  │  Final  │  Break  │
  │         │         │         │         │         │
  ▼         ▼         ▼         ▼         ▼         ▼
Kick-off  Marketing Sales    Ready    Restart  Opening
          Ready    Ready              Ads
```

## Risk Management

| Risk | Impact | Mitigation |
|------|--------|------------|
| Delay thiết kế | High | Buffer time, parallel tasks |
| Agency không deliver | Medium | Backup plan, clear SLA |
| Recruitment chậm | Medium | Start early, multiple channels |
| Bug kỹ thuật | Low | Testing, staging environment |

## Dependencies

```
Setup complete → Website can start
Website done → Zalo OA can link
SaleKit done → Training can start
All marketing ready → Ads can start
```
```

## 7.3 KPIs

| Metric | Target | Description |
|--------|--------|-------------|
| On-time completion | 100% | Hoàn thành đúng deadline |
| Scope delivered | 100% | Đủ các hạng mục |
| Quality score | > 4/5 | Chất lượng deliverables |

---

# APPENDIX

## A. Icon Reference

| Section | Icon | Unicode |
|---------|------|---------|
| Marketing | 📣 | U+1F4E3 |
| Sales | 💼 | U+1F4BC |
| Operations | ⚙️ | U+2699 |
| Management | 📋 | U+1F4CB |
| Resources | 📚 | U+1F4DA |
| Tracking | ✅ | U+2705 |

## B. Color Reference

| Section | Color | Hex |
|---------|-------|-----|
| Marketing | Blue | #3B82F6 |
| Sales | Green | #22C55E |
| Operations | Orange | #F97316 |
| Management | Purple | #A855F7 |
| Resources | Cyan | #06B6D4 |
| Tracking | Pink | #EC4899 |

## C. Status Icons

| Status | Icon | Meaning |
|--------|------|---------|
| Done | ✅ | Hoàn thành |
| In Progress | 🔄 | Đang làm |
| Upcoming | ⏳ | Sắp tới |
| Blocked | 🚫 | Bị chặn |
| Warning | ⚠️ | Cần chú ý |

---

*End of Content Specification*
