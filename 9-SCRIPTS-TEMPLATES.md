# SCRIPTS & TEMPLATES
# Newhomes Ocean Park Dashboard

> **Version:** 2.0 FULL
> **Updated:** 17/01/2026

---

# MỤC LỤC

1. [Telesale Scripts](#1-telesale-scripts)
2. [Zalo Templates](#2-zalo-templates)
3. [Xử Lý Phản Đối](#3-xử-lý-phản-đối)
4. [Psychology Techniques](#4-psychology-techniques)

---

# 1. TELESALE SCRIPTS

## 1.1 Quy Trình Xử Lý Data

| Bước | Hành động | Chi tiết | Output |
|------|-----------|----------|--------|
| 1 | Nhận data | Từ mua/group/referral | Data thô |
| 2 | Phân loại | Theo loại căn: 1PN/2PN/3PN | Data có tag |
| 3 | Ưu tiên | 2PN > 3PN > 1PN | Thứ tự gọi |
| 4 | Gọi điện | Script theo segment | Contact/Zalo |
| 5 | Chuyển Zalo | Kết bạn + gửi tài liệu | Lead Zalo |
| 6 | Follow up | Sequence 5 tin | Hẹn tư vấn |

## 1.2 Thứ Tự Ưu Tiên Gọi (Mỗi ngày)

| Ưu tiên | Loại data | Lý do | Target/ngày |
|---------|-----------|-------|-------------|
| 🔴 #1 | Leads mới (trong ngày) | Lead nguội rất nhanh | Gọi ngay <5 phút |
| 🟠 #2 | 2PN đã bàn giao | Segment chính | 20-25 cuộc |
| 🟡 #3 | 3PN đã bàn giao | Margin cao | 6-8 cuộc |
| 🟢 #4 | 2PN sắp bàn giao | Nurture trước | 5-7 cuộc |
| ⚪ #5 | 1PN (khi hết data) | Conversion thấp | 3-5 cuộc |

## 1.3 KPIs Telesale Hàng Ngày

| Chỉ số | Target | Công thức |
|--------|--------|-----------|
| Tổng cuộc gọi | 40-50/ngày | Đếm |
| Cuộc gọi 2PN | 28-35 (70%) | 70% x Tổng |
| Cuộc gọi 3PN | 8-10 (20%) | 20% x Tổng |
| Cuộc gọi 1PN | 4-5 (10%) | 10% x Tổng |
| Contact rate | >60% | Nghe máy / Tổng |
| Chuyển Zalo rate | >40% | Kết bạn / Contact |
| Hẹn tư vấn | 5-8/ngày | Đếm |

---

## 1.4 Script Telesale 2PN Gia Đình ⭐

### Target
- **Pain:** Thời gian dài + Lo độc hại cho con
- **Message:** Nhanh 30 ngày + VL E1 an toàn + Không phát sinh

### Script Chi Tiết

```
📞 MỞ ĐẦU (10-15 giây)

"Dạ anh/chị [TÊN] ạ? Em là [TÊN] bên Newhomes - đơn vị thi công nội thất 
chuyên Vinhomes Ocean Park ạ. Anh/chị nhận căn bên tòa nào rồi ạ?"

[Đợi trả lời]

📋 QUALIFY (20-30 giây)

"Dạ căn [X] ạ. Bé nhà mình mấy tuổi rồi ạ? Hiện anh/chị đang thuê 
hay ở nhà bố mẹ ạ?"

[Đợi trả lời - GHI CHÚ thông tin về con]

💡 VALUE PROP (30-40 giây)

"Dạ, em hiểu ạ. Bên em chuyên gói Gia Đình 2PN với 3 điểm khác biệt:

1️⃣ CAM KẾT 30 NGÀY bằng hợp đồng - trễ bồi thường
2️⃣ 100% VẬT LIỆU E1 AN TOÀN cho bé - có chứng nhận
3️⃣ KHÔNG PHÁT SINH - báo giá chi tiết từng hạng mục

Bên em vừa xong căn 2PN tòa [X] tháng trước, chỉ 28 ngày, 
anh/chị xem được không ạ?"

🎯 CHUYỂN ZALO (15-20 giây)

"Để tiện anh/chị xem, em gửi qua Zalo:
- Bảng giá chi tiết
- Ảnh căn vừa hoàn thành  
- Chứng nhận E1

Số này đúng Zalo không ạ? Em gửi ngay ạ!"

[Nếu OK] "Dạ em gửi ngay. Chiều em gọi lại 2 phút để anh/chị 
hỏi gì thêm nhé!"
```

### Điểm Nhấn Quan Trọng
- ✅ Hỏi về **bé** trước (tạo connection)
- ✅ Nhấn **E1 an toàn** (đánh vào pain point)
- ✅ Nhấn **30 ngày** (tiết kiệm tiền thuê)
- ✅ **Không phát sinh** (minh bạch)
- ❌ KHÔNG nói "giá rẻ nhất" (đây là message cho 1PN)

---

## 1.5 Script Telesale 3PN Cao Cấp

### Target
- **Pain:** Sợ kết quả không đẹp, VL không xứng tiền
- **Message:** Thiết kế đẳng cấp + Hafele/Blum + 1000+ công trình

### Script Chi Tiết

```
📞 MỞ ĐẦU

"Dạ anh/chị [TÊN] ạ? Em là [TÊN] bên Newhomes. Bên em chuyên 
thiết kế thi công nội thất cao cấp tại Ocean Park, đã hoàn thành 
hơn 1000 căn hộ Vinhomes ạ."

📋 QUALIFY

"Anh/chị thích phong cách nào ạ? Hiện đại tối giản hay 
tân cổ điển sang trọng?"

[GHI CHÚ style preference]

💡 VALUE PROP

"Dạ [PHONG CÁCH] rất đẹp ạ. Bên em có đội ngũ designer chuyên 
style này, và dùng phụ kiện Hafele/Blum của Đức - chuẩn cao cấp.

Em xin gửi anh/chị portfolio 5 căn 3PN đẹp nhất bên em để 
anh/chị tham khảo phong cách nhé?"

🎯 CHUYỂN ZALO

"Em gửi qua Zalo:
- Portfolio 5 căn cao cấp
- Video room tour căn vừa bàn giao
- Thông tin phụ kiện Hafele/Blum

Anh/chị xem và cho em feedback, nếu phù hợp em mời 
anh/chị qua xem trực tiếp căn thực tế ạ!"
```

### Điểm Nhấn Quan Trọng
- ✅ Nhấn **portfolio, đẳng cấp**
- ✅ Nhấn **Hafele/Blum** (thương hiệu Đức)
- ✅ Mời **xem căn thực tế**
- ❌ KHÔNG nói giá rẻ
- ❌ KHÔNG vội nêu giá (nói về chất lượng trước)

---

## 1.6 Script Telesale 1PN Đầu Tư

### Target
- **Pain:** Phát sinh chi phí, giảm ROI
- **Message:** Rẻ nhất, nhanh nhất, đủ dùng cho thuê

### Script Chi Tiết

```
📞 MỞ ĐẦU

"Dạ anh/chị [TÊN] ạ? Em là [TÊN] bên Newhomes. Anh/chị mua 
căn 1PN để cho thuê hay để ở ạ?"

📋 QUALIFY (nếu cho thuê)

"Dạ vậy anh/chị cần gói tiết kiệm, nhanh, đủ dùng cho thuê đúng không ạ?"

💡 VALUE PROP

"Bên em có gói 1PN từ 50-70 triệu trọn gói:
- Hoàn thành trong 20-25 ngày
- Đủ tiêu chuẩn cho thuê Vinhomes
- Không phát sinh chi phí

Em gửi bảng giá chi tiết qua Zalo để anh/chị tham khảo nhé?"

🎯 CHUYỂN ZALO

"Em gửi ngay bảng giá và ảnh căn mẫu. 
Anh/chị xem thấy OK em book lịch khảo sát miễn phí luôn ạ!"
```

---

# 2. ZALO TEMPLATES

## 2.1 Zalo OA Setup

| Mục | Nội dung |
|-----|----------|
| Tên | Newhomes Ocean Park |
| Avatar | Logo + Text "Ocean Park" |
| Cover | Ảnh căn hộ đẹp nhất đã làm |
| Menu 1 | 📦 Bảng giá |
| Menu 2 | 🏠 Dự án đã làm |
| Menu 3 | 📞 Tư vấn ngay |
| Menu 4 | 🎁 Ưu đãi |

## 2.2 Sequence 2PN Gia Đình (5 Tin)

### Tin #1 - Ngay lập tức (PRIMACY)

```
Chào anh/chị [TÊN] ạ! 👋

Như đã trao đổi, em gửi anh/chị:

📦 BẢNG GIÁ 2PN GIA ĐÌNH
• Gói từ 150-200 triệu trọn gói
• Cam kết 30 ngày bằng hợp đồng
• 100% vật liệu E1 an toàn

📸 ẢNH CĂN VỪA HOÀN THÀNH
[Đính kèm album ảnh]

📜 CHỨNG NHẬN VẬT LIỆU E1
[Đính kèm cert]

Anh/chị xem và cho em biết nhé ạ! 🏠
```

### Tin #2 - Sau 4-6 giờ (VALUE)

```
Anh/chị [TÊN] ơi,

Em gửi thêm CHECKLIST CHỌN ĐƠN VỊ THI CÔNG để anh/chị tham khảo:

✅ Vật liệu có đạt chuẩn E1 không?
✅ Cam kết thời gian bằng hợp đồng?
✅ Báo giá có chi tiết từng hạng mục?
✅ Có phát sinh sau ký không?
✅ Bảo hành bao lâu?

👉 Newhomes đáp ứng TẤT CẢ tiêu chí trên ạ!

[Đính kèm checklist PDF]
```

### Tin #3 - Sau 24 giờ (ENGAGE)

```
Anh/chị [TÊN] ạ,

Em hỏi thăm: Anh/chị dự định khi nào bắt đầu làm nội thất ạ?

Bên em có THỨ 7 còn 2 slot tư vấn miễn phí:
🕐 9h sáng
🕐 14h chiều

Em đặt lịch cho anh/chị không ạ? 
Tư vấn tại căn hộ, miễn phí hoàn toàn! 🏠
```

### Tin #4 - Sau 72 giờ (PROOF)

```
Anh/chị [TÊN] ơi,

Em gửi CASE STUDY căn 2PN 65m² tương tự:

📍 Vị trí: Tòa S1, tầng 15
⏱️ Thời gian: 28 ngày
💰 Chi phí: 185 triệu trọn gói
✅ Không phát sinh

[Video room tour đính kèm]

Anh/chị muốn qua xem trực tiếp căn này không ạ? 
Đang trống, em đưa qua được! 🔑
```

### Tin #5 - Sau 5-7 ngày (URGENCY)

```
Anh/chị [TÊN] ạ,

⚠️ THÔNG BÁO: Tháng này bên em còn 2 SLOT cuối cùng.

Nếu anh/chị book trước 30/01:
🎁 TẶNG: Bộ đèn LED âm trần (trị giá 3 triệu)
🎁 MIỄN PHÍ: Khảo sát + Thiết kế 3D

👉 Anh/chị muốn em đặt lịch không ạ?

[CTA: Đặt lịch ngay]
```

---

## 2.3 Sequence 3PN Cao Cấp (4 Tin)

### Tin #1 - Ngay lập tức

```
Chào anh/chị [TÊN] ạ! 

Em gửi PORTFOLIO 5 CĂN 3PN ĐẸP NHẤT bên em:

🏆 Style hiện đại
🏆 Style tân cổ điển  
🏆 Style Indochine
🏆 Style Luxury minimal
🏆 Style Warm contemporary

[Album ảnh + Video đính kèm]

Anh/chị thích style nào nhất ạ? 
Em gửi thêm chi tiết style đó! 🎨
```

### Tin #2 - Sau 24 giờ

```
Anh/chị [TÊN] ạ,

Với căn 3PN, bên em sử dụng:

🇩🇪 PHỤ KIỆN HAFELE/BLUM (ĐỨC)
• Ray trượt giảm chấn êm ái
• Bản lề soft-close
• Hệ thống ngăn kéo thông minh

📦 VẬT LIỆU AN CƯỜNG
• Gỗ công nghiệp cao cấp
• Laminate chống xước

Em gửi catalog để anh/chị tham khảo nhé!
```

### Tin #3 - Sau 48 giờ

```
Anh/chị [TÊN] ơi,

Bên em vừa bàn giao căn 3PN tại tòa [X], rất đẹp!

📍 Địa chỉ: [ĐỊA CHỈ]
🔑 Anh/chị muốn qua xem trực tiếp không ạ?

Xem căn thực tế sẽ rõ hơn ảnh rất nhiều.
Em đưa anh/chị qua được ngay cuối tuần này! 🏠
```

### Tin #4 - Sau 5-7 ngày

```
Anh/chị [TÊN] ạ,

Em follow up: Anh/chị đã cân nhắc được gì chưa ạ?

Nếu cần thêm thông tin gì, em sẵn sàng tư vấn:
• Tư vấn tại nhà miễn phí
• Thiết kế 3D theo ý tưởng
• Báo giá chi tiết

Anh/chị cho em biết nhé! 🙏
```

---

## 2.4 SLA Response Time

| Thời điểm | Target | Action | Research |
|-----------|--------|--------|----------|
| Giờ làm việc (8h-18h) | < 5 phút (target: 2 phút) | Bật notification + popup | Response 1 phút = +391% conversion |
| Ngoài giờ (18h-22h) | < 15 phút | Auto-reply + callback | 78% buyers chọn vendor reply đầu tiên |
| Đêm (22h-8h) | Auto-reply | Callback ngay sáng hôm sau | Quality > Speed |

## 2.5 Auto-Reply Messages

### Trong giờ làm việc (nếu bận)

```
Cảm ơn anh/chị đã liên hệ Newhomes! 🏠

Em sẽ phản hồi trong vòng 5 PHÚT.
Trong lúc chờ, anh/chị có thể xem:
📦 Bảng giá: [LINK]
🏠 Portfolio: [LINK]

Newhomes - 1000+ căn hộ Vinhomes tin chọn!
```

### Ngoài giờ (18h-22h)

```
Cảm ơn anh/chị đã liên hệ Newhomes! 🏠

Hiện tại đã hết giờ làm việc.
Em sẽ gọi lại cho anh/chị vào 9H SÁNG MAI.

Hoặc anh/chị có thể xem trước:
📦 Bảng giá: [LINK]
🏠 Portfolio: [LINK]
```

### Đêm (22h-8h)

```
Cảm ơn anh/chị đã liên hệ Newhomes! 🌙

Hiện tại đã khuya rồi ạ.
Em sẽ liên hệ anh/chị vào 9H SÁNG nhé!

Chúc anh/chị ngủ ngon! 😊
```

---

# 3. XỬ LÝ PHẢN ĐỐI

## 3.1 Phản Đối Phổ Biến

| Phản đối | Script xử lý |
|----------|--------------|
| **"Đã có đơn vị rồi"** | "Chúc mừng anh/chị! Nếu có bạn bè cần, giới thiệu được thưởng 3 triệu ạ. Em gửi Zalo chương trình nhé?" |
| **"Chưa có nhu cầu"** | "Dạ anh/chị dự định khi nào ạ? Em gửi Zalo bảng giá để anh/chị tham khảo, giá cả thay đổi theo thời điểm ạ." |
| **"Gửi qua Zalo đi"** | "OK ạ! Số này đúng Zalo không ạ? Chiều em gọi lại 2 phút để giải đáp thắc mắc nhé!" |
| **"Bận, không tiện"** | "30 giây thôi ạ! Em gửi Zalo bảng giá để anh/chị xem khi rảnh nhé?" |
| **"Sao có số tôi?"** | "Em là đối tác hỗ trợ cư dân Vinhomes ạ. Gửi tham khảo bảng giá nhé, không phù hợp anh/chị bỏ qua cũng được ạ!" |

## 3.2 Xử Lý Theo Segment

### 2PN: "Cam kết 30 ngày có chắc không?"

```
"Dạ, bên em CAM KẾT BẰNG HỢP ĐỒNG ạ!

Điều khoản ghi rõ:
• Hoàn thành trong 30 ngày
• Nếu trễ: Bồi thường 0.1%/ngày
• Anh/chị có quyền từ chối nhận nếu quá 7 ngày

Bên em có xưởng riêng 1000m², kiểm soát được tiến độ.
Căn gần nhất bên em làm 28 ngày, anh/chị qua xem được ạ!"
```

### 3PN: "Giá bên em cao quá"

```
"Dạ em hiểu ạ. Với căn 3PN, anh/chị đầu tư lớn, 
chắc chắn muốn kết quả xứng đáng đúng không ạ?

Bên em giá cao hơn vì:
• Phụ kiện Hafele/Blum chính hãng (BH 10 năm)
• Đội ngũ designer riêng thiết kế theo ý tưởng
• Giám sát chất lượng từng công đoạn

Anh/chị có thể qua xem căn thực tế để so sánh ạ!
Nếu không hài lòng, mình không tiến hành cũng được."
```

## 3.3 Loss Framing (λ = 2.5x mạnh hơn Gain)

| Chủ đề | ❌ SAI - Gain Frame | ✅ ĐÚNG - Loss Frame |
|--------|---------------------|----------------------|
| Tiền thuê | "Tiết kiệm 3 triệu/tháng" | "Mỗi tháng chậm = MẤT 3 triệu tiền thuê vào... không khí" |
| An toàn VL | "Vật liệu E1 an toàn cho bé" | "VL E2 chứa formaldehyde - bé hít hàng ngày, tích tụ trong cơ thể..." |
| Thời gian | "Hoàn thành trong 30 ngày" | "Mỗi ngày chậm = MẤT cơ hội cho con có phòng riêng sớm hơn" |
| Căn hộ | "Bạn sẽ có căn hộ đẹp" | "Đừng để thêm 1 năm nữa trôi qua mà căn hộ vẫn trống không..." |
| Chi phí | "Gói này chỉ 180 triệu" | "Tự làm thường phát sinh 30-50% - anh/chị sẽ MẤT thêm 50-90 triệu" |

---

# 4. PSYCHOLOGY TECHNIQUES

## 4.1 Im Lặng Vàng - Sau Khi Nêu Giá (5-7 giây)

```
Sale: "Gói Gia Đình 2PN của anh/chị là 185 triệu trọn gói."

[IM LẶNG 5-7 GIÂY - KHÔNG NÓI GÌ]

[Đợi khách phản ứng trước]

Nếu khách im lặng > 10 giây, hỏi nhẹ:
"Anh/chị thấy mức này thế nào ạ?"
```

## 4.2 Micro-Yes Ladder (FITD: 76% vs 44%)

| Level | Timing | Câu hỏi/Yêu cầu | Loại | Mục đích |
|-------|--------|-----------------|------|----------|
| 1 | Tin #1 | "Anh/chị căn mấy PN ạ?" | Info | Bắt đầu nhỏ |
| 2 | Tin #2 | "Style anh/chị thích hiện đại hay cổ điển?" | Opinion | Đầu tư ý kiến |
| 3 | Tin #3 | "Em gửi case căn tương tự nhé?" | Permission | Đồng ý nhỏ |
| 4 | Tin #4 | "Anh/chị có 15 phút để em gọi tư vấn?" | Small Action | Hành động nhỏ |
| 5 | Tin #5 | "Book khảo sát miễn phí sáng T7?" | Commitment | Cam kết lớn |

## 4.3 Talk-Listen Ratio (Golden: 43% Nói - 57% Nghe)

| Giai đoạn | Thời gian | Talk Ratio | Hành động chính |
|-----------|-----------|------------|-----------------|
| Discovery | 4-12 phút | 30% Sale - 70% Khách | KHÔNG lật SaleKit, CHỈ NGHE + ghi chú |
| Presentation | 12-28 phút | 60% Sale - 40% Khách | Lật trang, pause hỏi feedback |
| Closing | 28-35 phút | 40% Sale - 60% Nghe | Im lặng sau giá, đợi KH nói trước |

## 4.4 Văn Hóa Việt Nam - Cultural Nuances

| Đặc điểm | Giải thích | Ứng phó |
|----------|------------|---------|
| "Để suy nghĩ thêm" | Có thể: (1) Từ chối lịch sự, (2) Thật sự cần thời gian | Dùng script "3 trường hợp" để dig deeper |
| Thể diện (Face) | Không muốn bị embarrass trước người khác | KHÔNG chỉ trích đơn vị khác, KHÔNG push quá mạnh |
| Collective Decision | Quyết định lớn involve nhiều người | "Ngoài anh/chị, còn ai cần tham gia quyết định không ạ?" |
| Pass catalog | Văn hóa trao đồ vật | Luôn pass bằng 2 TAY, hướng đúng chiều |
| Indirect Communication | Hiếm khi nói "Không" trực tiếp | Pay attention non-verbal > verbal |

---

*End of Scripts & Templates Specification*
