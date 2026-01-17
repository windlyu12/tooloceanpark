# KNOWLEDGE BASE MODULE
# Newhomes Ocean Park Dashboard

> **Version:** 2.0 FULL
> **Updated:** 17/01/2026

---

# MỤC LỤC

1. [Overview](#1-overview)
2. [Customer Insights](#2-customer-insights)
3. [Packages & Pricing](#3-packages--pricing)
4. [Group Seeding](#4-group-seeding)
5. [Psychology Cheatsheet](#5-psychology-cheatsheet)
6. [UI Specifications](#6-ui-specifications)

---

# 1. OVERVIEW

## 1.1 Mục đích

Knowledge Base là module trong dashboard để team Sales có thể:
- Tra cứu nhanh thông tin khách hàng
- Copy scripts/templates
- Xem giá gói dịch vụ
- Học psychology techniques

## 1.2 Route Structure

```
/knowledge
├── /knowledge/customers     # Chân dung khách hàng
├── /knowledge/packages      # Gói & Bảng giá
├── /knowledge/scripts       # Scripts & Templates (từ file 9)
├── /knowledge/training      # Training materials (từ file 10)
├── /knowledge/groups        # Group seeding tactics
└── /knowledge/psychology    # Psychology cheatsheet
```

## 1.3 Data Model

```typescript
interface KnowledgeCategory {
  id: string;
  slug: string;
  title: string;
  icon: string;
  description: string;
  order: number;
}

interface KnowledgeArticle {
  id: string;
  category_id: string;
  title: string;
  content: string;         // Markdown
  tags: string[];
  is_copyable: boolean;    // Có thể copy nội dung
  order: number;
  created_at: string;
  updated_at: string;
}
```

---

# 2. CUSTOMER INSIGHTS

## 2.1 Tổng Quan Theo Loại Căn

| Loại căn | Diện tích | Giá căn | NS Nội thất | Khách chính | Conversion |
|----------|-----------|---------|-------------|-------------|------------|
| Studio/1PN | 45-55 m² | 2-3 tỷ | 50-100 tr | NĐT kẹt hàng 60-70% | 1-3% |
| **2PN ⭐** | 65-75 m² | 3-5 tỷ | 100-150 tr | GĐ trẻ có con 50-60% | 2.4-6% |
| 3PN | 85-100 m² | 8-10 tỷ | 200-500 tr | GĐ trung-thượng lưu 80-90% | 5-10% |

## 2.2 Pain Points Chi Tiết

### 1PN - Nhà Đầu Tư

| Pain Point | Mức độ | Chi tiết |
|------------|--------|----------|
| Phát sinh chi phí | 🔴 Rất cao | Sợ tốn thêm, giảm ROI |
| Giá cao | 🔴 Cao | So sánh với đối thủ |
| Thời gian dài | 🟠 Trung bình | Trễ = mất tiền thuê |

**Yếu tố quyết định:** Giá rẻ (5) > Thời gian nhanh (4) > Thiết kế (3)

**Message:** "Rẻ nhất, nhanh nhất, đủ dùng"

---

### 2PN - Gia Đình Trẻ ⭐ (SEGMENT CHÍNH)

| Pain Point | Mức độ | Chi tiết |
|------------|--------|----------|
| Thời gian dài | 🔴 Cực cao | Đang thuê 8-12tr/tháng, mỗi tháng chậm = MẤT tiền |
| Lo VL độc hại | 🔴 Rất cao | Con nhỏ, sợ formaldehyde, sơn có VOC |
| Sợ phát sinh | 🔴 Cao | Ngân sách có hạn, không muốn surprise |

**Yếu tố quyết định:** Thời gian nhanh (5) = Giá (5) > An toàn (4) > Thiết kế (4)

**Message:** "30 ngày + E1 an toàn + Không phát sinh"

**Demographics:**
- Tuổi: 28-38
- Nghề nghiệp: Nhân viên văn phòng, quản lý cấp trung
- Thu nhập: 30-60 triệu/tháng/hộ
- Đặc điểm: Có con nhỏ 0-6 tuổi, đang thuê nhà

---

### 3PN - Gia Đình Trung-Thượng Lưu

| Pain Point | Mức độ | Chi tiết |
|------------|--------|----------|
| Sợ không đẹp | 🔴 Cao | Đầu tư lớn, kết quả phải xứng đáng |
| VL không xứng tiền | 🔴 Cao | Muốn cao cấp thật, không phải "trông có vẻ" |
| TK không đẳng cấp | 🟠 Trung bình | Muốn unique, không giống hàng xóm |

**Yếu tố quyết định:** Thiết kế đẹp (5) = VL cao cấp (5) > An toàn (4) > Thời gian (3)

**Message:** "Đẹp, cao cấp, uy tín"

**Demographics:**
- Tuổi: 35-50
- Nghề nghiệp: Doanh nhân, quản lý cấp cao, bác sĩ
- Thu nhập: 80-200+ triệu/tháng/hộ
- Đặc điểm: Đã có nhà, upgrade lên căn to hơn

---

## 2.3 Tỷ Lệ Chuyển Đổi

| Segment | Reply | Hẹn survey | Chốt | Tổng |
|---------|-------|------------|------|------|
| 1PN | 15-25% | 30-40% | 20-30% | **1-3%** |
| **2PN** | 20-30% | 40-50% | 30-40% | **2.4-6%** |
| 3PN | 25-35% | 50-60% | 40-50% | **5-10%** |

## 2.4 Ma Trận NÊN/KHÔNG NÊN

| Segment | ✅ NÊN NÓI | ❌ KHÔNG NÊN NÓI |
|---------|-----------|------------------|
| **1PN** | Giá trọn gói từ 50tr, 20 ngày, không phát sinh | Thiết kế đẹp, VL cao cấp |
| **2PN** | E1 an toàn, 30 ngày cam kết, không phát sinh, cert | "Giá rẻ nhất", "Khuyến mãi" |
| **3PN** | Hafele/Blum, portfolio, 1000+ công trình, đẳng cấp | Nói giá ngay, nhấn "rẻ" |

---

# 3. PACKAGES & PRICING

## 3.1 Bảng Giá Theo Segment

| Loại căn | Gói | Giá (triệu) | Target | Selling point | Thời gian |
|----------|-----|-------------|--------|---------------|-----------|
| 1PN | Tiết kiệm | 50-70 | NĐT kẹt hàng | Rẻ nhất, nhanh nhất | 20-25 ngày |
| 1PN | Cơ bản | 70-100 | Vợ chồng trẻ | Tối ưu không gian | 25 ngày |
| 2PN | Đầu tư | 100-130 | NĐT dài hạn | Nhanh, chuẩn cho thuê | 25-30 ngày |
| **2PN** | **Gia đình ⭐** | **150-200** | **GĐ trẻ có con** | **30 ngày + E1 + Không PS** | **30-35 ngày** |
| 2PN | Gia đình+ | 180-250 | GĐ upgrade | Như GĐ + VL tốt hơn | 35 ngày |
| 3PN | Cao cấp | 280-400 | GĐ trung lưu | TK đẹp + VL tốt | 40-45 ngày |
| 3PN | Premium | 400-600 | GĐ thượng lưu | Hafele/Blum + TK riêng | 45-55 ngày |

## 3.2 Chi Tiết Gói 2PN Gia Đình (Gói Chính)

| Hạng mục | Vật liệu | Đơn giá | USP cho KH 2PN |
|----------|----------|---------|----------------|
| Tủ bếp | MDF E1 + Laminate | 3.8 tr/md | An toàn, không formaldehyde |
| Tủ áo | MDF E1 + Melamine | 2.5 tr/m² | Chuẩn E1 châu Âu |
| Sàn gỗ | Egger 8mm AC4 | 420k/m² | Châu Âu, BH 15 năm |
| Ray trượt | Giảm chấn Hettich | 600k/bộ | Êm, an toàn khi bé đóng |
| Bản lề | Giảm chấn Hettich | 80k/bộ | Không kẹp tay bé |
| Sơn | Dulux EasyClean không VOC | 55k/m² | Không mùi, lau được |

## 3.3 Cam Kết Gói 2PN Gia Đình

| Cam kết | Chi tiết |
|---------|----------|
| ✅ THỜI GIAN | 30 ngày - Cam kết bằng HĐ, bồi thường 0.1%/ngày nếu trễ |
| ✅ AN TOÀN | 100% VL đạt E1, sơn không VOC - Có chứng nhận |
| ✅ MINH BẠCH | Báo giá chi tiết, không phát sinh - Ký xác nhận từng GĐ |
| ✅ BẢO HÀNH | 24 tháng toàn bộ - Hotline phản hồi 24h |

## 3.4 Điều Khoản Thanh Toán

| Đợt | Tỷ lệ | Thời điểm |
|-----|-------|-----------|
| Đợt 1 | 40% | Ký hợp đồng |
| Đợt 2 | 30% | Hoàn thành lắp đặt đồ gỗ |
| Đợt 3 | 25% | Nghiệm thu bàn giao |
| Đợt 4 | 5% | Sau 3 tháng bảo hành |

---

# 4. GROUP SEEDING

## 4.1 Chiến Thuật Theo Insight

| Trước đây | Bây giờ |
|-----------|---------|
| Seeding chung: "Ai cần NT liên hệ em" | Cung cấp giá trị trước → Bán sau |
| Bị report spam | Đánh vào pain point, được trust |
| Không target | Focus group có KH 2PN (mẹ bỉm, GĐ trẻ) |

## 4.2 Timeline 4 Tuần

| Tuần | Hành động | Chi tiết |
|------|-----------|----------|
| 1 | Quan sát | Join 20-30 groups, note câu hỏi hay gặp, KHÔNG đăng bài |
| 2 | Giá trị #1 | Post tips hữu ích (không đề cập Newhomes) |
| 3 | Giá trị #2 | Post kinh nghiệm, trả lời câu hỏi |
| 4+ | Soft sell | Post Before/After, giới thiệu khi được hỏi |

## 4.3 Post Mẫu - Tips Không Bán (Tuần 2-3)

```
5 điều PHẢI hỏi đơn vị thi công nội thất:

1. Gỗ E1 hay E2? (E2 chứa formaldehyde gấp 10 lần)
2. Sơn có VOC không? (VOC gây hại đường hô hấp)
3. Cam kết timeline bằng hợp đồng? (Hay chỉ nói miệng)
4. Báo giá có chi tiết từng hạng mục? (Hay báo cục)
5. Bảo hành bao lâu? Quy trình thế nào?

Mình từ kinh nghiệm bản thân, chia sẻ cho các mẹ nhé! 
Nhớ note lại khi đi tham khảo 🏠
```

## 4.4 Post Mẫu - Before/After (Tuần 4+)

```
Căn 2PN 65m² - Từ thô đến ấm áp - 28 ngày 🏠

Timeline:
- Ngày 1-5: Thiết kế, duyệt
- Ngày 6-20: Sản xuất tại xưởng
- Ngày 21-28: Thi công, bàn giao

Chi phí: Gói Gia Đình 185tr trọn gói (không phát sinh)

Đặc biệt: 
- 100% gỗ E1 an toàn cho bé
- Ray giảm chấn Hettich

Ai cần chi tiết inbox mình nhé! 
(Nhận tư vấn miễn phí, không ép mua 😊)
```

## 4.5 Comment Mẫu Khi Có Người Hỏi

```
Mình vừa làm xong căn 2PN tháng trước, chia sẻ:

✅ Timeline: 28 ngày (cam kết bằng HĐ)
✅ Chi phí: 185tr trọn gói, không phát sinh
✅ VL: E1 + sơn không VOC (có cert)
✅ Bảo hành: 24 tháng

Có gì inbox mình gửi ảnh + báo giá chi tiết nhé!
```

## 4.6 Rules

| Rule | Chi tiết |
|------|----------|
| Không spam | KHÔNG đăng link, SĐT khi không ai hỏi |
| Tần suất | Max 2 bài/tuần/group |
| Warning | Nếu bị warning → Dừng 2 tuần |
| Target groups | Mẹ bỉm sữa OCP, GĐ trẻ Vinhomes, Group tòa nhà có KH 2PN |

---

# 5. PSYCHOLOGY CHEATSHEET

## 5.1 Tổng Hợp Nguyên Lý

| Nguyên lý | Con số | Ứng dụng | Nguồn |
|-----------|--------|----------|-------|
| Response Time | 1 phút = +391% | Reply Zalo < 5 phút | Comm100 2023 |
| Loss Aversion | λ = 2.5x | Frame "MẤT" thay vì "ĐƯỢC" | Kahneman & Tversky |
| FITD Compliance | 76% vs 44% | Micro-yes ladder 5 bước | Freedman & Fraser |
| Peak-End Rule | 80% memory | Invest vào Peak + Ending | Kahneman 1993 |
| Primacy Effect | First impression | Tin đầu tiên phải MẠNH | McCullough 2024 |
| Miller's Law | 3-5 chunks | Tối đa 5 key messages | George Miller |
| Silence Psychology | 5-7 giây | Im lặng SAU khi nêu giá | MIT Sloan |
| Talk-Listen Ratio | 43%-57% | Nghe nhiều hơn nói | Gong Labs |
| Single CTA | +266% | 1 CTA duy nhất | CXL Research |
| Zeigarnik Effect | 3x engagement | Open loop, câu chưa kết thúc | Akter 2024 |

## 5.2 Áp Dụng Theo Segment

| Segment | Nguyên lý chính | Message Frame | Peak Moment | CTA |
|---------|-----------------|---------------|-------------|-----|
| **2PN ⭐** | Loss Aversion + Safety | "MẤT" cơ hội cho con | Demo E1 + Ray giảm chấn | Book khảo sát T7 |
| **3PN** | Primacy + Social Proof | "Xứng tầm" + Case đẹp nhất | Portfolio + Video | Tư vấn tại nhà |
| **1PN** | Urgency + Speed | "Mỗi tháng trống = MẤT tiền" | Timeline 20-25 ngày | Báo giá ngay |

## 5.3 Checklist Trước Buổi Tư Vấn

```
☐ Zalo notification đã bật? (Response < 5 phút)
☐ SaleKit có đánh dấu 6 Anchor Pages?
☐ Sample VL E1 + Ray Hettich đã chuẩn bị?
☐ Thuộc Loss Frame messaging cho segment này?
☐ Chuẩn bị case study CĂN TƯƠNG TỰ?
☐ Gift/Voucher cho Ending Excellence?
☐ Nhớ: Im lặng 5-7s sau nêu giá!
☐ Nhớ: Nghe 57% - Nói 43%!
```

---

# 6. UI SPECIFICATIONS

## 6.1 Knowledge Base Layout

```
┌─────────────────────────────────────────────────────────────┐
│ 📚 Knowledge Base                              🔍 Search    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │
│  │ 👤      │ │ 📦      │ │ 💬      │ │ 📚      │           │
│  │ Khách   │ │ Packages│ │ Scripts │ │ Training│           │
│  │ hàng    │ │ & Giá   │ │         │ │         │           │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘           │
│                                                             │
│  ┌─────────┐ ┌─────────┐                                   │
│  │ 👥      │ │ 🧠      │                                   │
│  │ Group   │ │ Tâm lý  │                                   │
│  │ Seeding │ │ học     │                                   │
│  └─────────┘ └─────────┘                                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 6.2 Article Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│ ← Back    Scripts Telesale 2PN              [Copy All]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ 🎯 Target                                                   │
│ Pain: Thời gian dài + Lo độc hại                           │
│ Message: Nhanh 30 ngày + E1 + Không phát sinh              │
│                                                             │
│ ────────────────────────────────────────────────────────── │
│                                                             │
│ 📞 MỞ ĐẦU                              [Copy]              │
│ ┌─────────────────────────────────────────────────────┐    │
│ │ "Dạ anh/chị [TÊN] ạ? Em là [TÊN] bên Newhomes..."  │    │
│ └─────────────────────────────────────────────────────┘    │
│                                                             │
│ 📋 QUALIFY                              [Copy]              │
│ ┌─────────────────────────────────────────────────────┐    │
│ │ "Bé nhà mình mấy tuổi rồi ạ? Đang thuê hay..."     │    │
│ └─────────────────────────────────────────────────────┘    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 6.3 Copy Feature

Khi click [Copy]:
- Copy text vào clipboard
- Toast: "Đã copy!"
- Thay icon thành ✓ 2 giây

## 6.4 Search Feature

- Tìm kiếm trong tất cả articles
- Highlight matched text
- Filter by category
- Recent searches

## 6.5 Mobile Layout

- Cards stack vertically
- Collapsible sections
- Sticky copy buttons
- Bottom sheet for long content

---

*End of Knowledge Base Module Specification*
