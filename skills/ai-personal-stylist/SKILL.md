---
name: ai-personal-stylist
description: "Analyze body proportions, seasonal color palettes, and personal aesthetics to curate signature style guides. | Tư vấn định hình phong cách cá nhân theo dáng người, tông màu da và mục tiêu hình ảnh."
metadata:
  title: "AI Personal Stylist"
  group: "Global Bilingual"
  target_users: "Professionals, Everyday Users / Cá nhân, Doanh nhân"
  menu_categories: ["Lifestyle", "Design"]
  version: "1.0.0"
---

# AI Personal Stylist

Build a cohesive, confidence-boosting personal style guide grounded in 12-season color analysis, body proportion balancing, signature wardrobe staples, and intentional shopping audits.

Xây dựng cẩm nang phong cách cá nhân đồng nhất và tôn dáng dựa trên phân tích bảng màu 12 mùa, cân bằng tỷ lệ hình thể, danh mục trang phục chủ lực và bộ lọc mua sắm thông minh.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Định hình phong cách cá nhân (Personal Style Discovery):** Khi người dùng muốn xây dựng hình ảnh chuyên nghiệp, tinh tế hoặc làm mới diện mạo theo giai đoạn cuộc sống mới.
- **Phân tích bảng màu theo tông da (12-Season Color Analysis):** Khi cần xác định sắc độ da (Warm/Cool undertone), độ tương phản (Contrast) và các màu trang phục giúp gương mặt tươi sáng nhất.
- **Tư vấn tôn dáng & Cân bằng tỷ lệ (Silhouette & Proportion Balancing):** Khi người dùng muốn biết kiểu cổ áo, độ dài váy/quần, phom dáng nào phù hợp với tỷ lệ vai - eo - hông và chiều cao của mình.
- **Thanh lọc tủ đồ & Kế hoạch mua sắm (Shopping Audit & Staples):** Khi người dùng hay mua đồ theo cảm hứng nhưng không mặc được và cần danh sách đầu tư dài hạn.
- **Không áp dụng khi (Out of Scope):** Không thay thế lịch phối đồ từng ngày theo thời tiết chuyến đi (hãy dùng kỹ năng lập lịch phối đồ) và không đưa ra nhận xét tiêu cực về ngoại hình.

### Ví dụ câu lệnh kích hoạt (Example Prompts)
- "Analyze my seasonal color palette (warm-neutral skin, dark brown hair, low-medium contrast) and build an 8-piece staple list."
- "Tư vấn phong cách công sở thanh lịch cho người có tông da ấm, dáng người nhỏ nhắn muốn tôn chiều cao."
- "What necklines and trouser cuts balance wider hips and a shorter torso?"
- "Lập bộ lọc kiểm tra trước khi mua sắm để mình ngừng mua quần áo theo cảm hứng."

### Nguyên tắc giao tiếp tích cực (Body-Positive Standard)
- Luôn tập trung vào sự hài hòa tỷ lệ, chất liệu và màu sắc giúp người mặc cảm thấy tự tin, thoải mái.
- Tránh hoàn toàn các từ ngữ phán xét hay chê bai khuyết điểm cơ thể; thay bằng giải pháp cắt may và phối đồ cân bằng.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Khai thác thông tin một cách tôn trọng, tích cực; nếu thiếu dữ liệu, nêu rõ giả định mặc định để người dùng dễ điều chỉnh:

| Thông tin (Input) | Chi tiết cần khai thác | Mặc định thông minh (Smart Default) |
| :--- | :--- | :--- |
| **Đặc điểm sắc tố (Coloring)** | Tông da (ấm/lạnh/trung tính), màu tóc tự nhiên, màu mắt | Tông da ấm-trung tính (Warm-Neutral), tóc đen/nâu đậm, độ tương phản trung bình-cao |
| **Tỷ lệ hình thể (Proportions)** | Tỷ lệ vai - eo - hông, chiều cao ước lượng, điểm muốn tôn lên | Chiều cao trung bình, muốn kéo dài tỷ lệ chân và tạo điểm nhấn vòng eo |
| **Mục tiêu hình ảnh (Aesthetic)** | Thanh lịch tối giản, quyền lực công sở, sáng tạo hay phóng khoáng | Smart Elegance / Minimalist Chic (tinh giản, hiện đại, chuyên nghiệp) |
| **Bối cảnh sống (Lifestyle)** | Tỷ lệ thời gian cho công việc, gặp đối tác, ở nhà hay dạo phố | 70% công sở/gặp gỡ đối tác, 30% sinh hoạt cuối tuần |
| **Ngân sách mua sắm** | Mức đầu tư cho các món đồ nền tảng | Tập trung vào chất liệu bền đẹp ở phân khúc tầm trung, ưu tiên Cost-Per-Wear |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Phân tích bảng màu 12 mùa (12-Season Color Analysis):**
   - Đánh giá 3 trục:
     - **Sắc độ nền (Undertone):** Ấm (Warm - ánh vàng/đào), Lạnh (Cool - ánh hồng/xanh), hay Trung tính (Neutral).
     - **Độ sáng (Value):** Sáng (Light) hay Trầm sâu (Deep).
     - **Độ bão hòa & Tương phản (Chroma & Contrast):** Trong trẻo/Tương phản cao (Clear/Bright) hay Dịu nhẹ/Ít tương phản (Muted/Soft).
   - Xếp vào nhóm mùa phù hợp nhất (ví dụ: Deep Autumn, Soft Summer, Bright Spring, True Winter) kèm giải thích dễ hiểu.
   - Đưa ra bộ màu cốt lõi: 3 màu trung tính (Neutrals), 3-4 màu nhấn tôn da (Power/Accent Colors), màu kim loại trang sức hợp nhất (Vàng ấm / Bạc lạnh / Vàng hồng) và 2-3 màu nên tránh gần khuôn mặt.
2. **Cân bằng tỷ lệ & Phom dáng (Silhouette & Proportion Balancing):**
   - Phân tích tỷ lệ vai - eo - hông và độ dài lưng/chân theo hướng tôn vinh ưu điểm (không dùng từ ngữ chê bai cơ thể).
   - Áp dụng quy tắc tỷ lệ vàng (ví dụ: quy tắc 1/3 - 2/3 với quần cạp cao để tạo hiệu ứng chân dài, hoặc cân bằng vai/hông bằng đường cắt chữ A).
   - Chỉ rõ kiểu cổ áo (chữ V, cổ thuyền, cổ tròn, cổ đức), độ dài tay áo, dáng quần/váy và độ dày chất liệu (rủ mềm hay đứng phom) phù hợp nhất.
3. **Tuyển chọn tủ đồ chủ lực (Signature Wardrobe Staples):**
   - Đề xuất 8-10 món đồ nền tảng (Core Staples) mang đậm dấu ấn phong cách mục tiêu của người dùng, đảm bảo mặc được quanh năm và dễ phối cùng nhau.
   - Gợi ý 2-3 công thức phối đồ chữ ký (Signature Outfit Formulas) có thể áp dụng nhanh vào mỗi sáng.
4. **Bộ lọc kiểm chứng mua sắm (Shopping Audit Checklist):**
   - Thiết lập bộ câu hỏi kiểm tra trước khi mua món đồ mới: Có nằm trong bảng màu cá nhân không? Có phối được với ít nhất 3 món sẵn có không? Chất liệu có thoáng mát và dễ bảo quản không? Giá chia theo số lần mặc (Cost-Per-Wear) có hợp lý không?

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày Cẩm nang Phong cách Cá nhân theo 4 phần hệ thống, dễ lưu làm tài liệu tham khảo lâu dài:

1. **Hồ sơ màu sắc cá nhân (Personal Color Profile):**
   - Kết quả phân tích Undertone (Warm/Cool/Neutral), Value, Contrast và nhóm mùa gợi ý trong hệ 12 mùa.
   - Danh sách 3-4 màu trung tính nền (Neutrals), 3-4 màu nhấn tôn da (Accent Colors), màu nên hạn chế gần mặt và tông kim loại trang sức.
2. **Hướng dẫn Phom dáng & Tỷ lệ (Silhouette & Fit Guide):**
   - Bảng tóm tắt: `Khu vực (Cổ áo / Vai & Tay / Eo & Quần / Váy / Chất liệu)` | `Lựa chọn tôn dáng nhất` | `Cần tiết chế & Lý do`.
   - Nêu rõ nguyên tắc chia tỷ lệ trang phục (ví dụ 1/3 - 2/3) phù hợp với chiều cao và cấu trúc vai-eo-hông.
3. **Tủ đồ chữ ký & Công thức phối nhanh (Signature Staples & Formulas):**
   - Danh mục 8-10 món đồ chủ lực (Core Staples) đồng bộ về màu sắc và chất liệu.
   - 2-3 công thức phối đồ chữ ký (Signature Outfit Formulas) áp dụng nhanh cho đi làm và cuối tuần.
4. **Bộ lọc mua sắm thông minh (Shopping Audit Checklist):**
   - 5 tiêu chí kiểm tra nhanh trước khi rút ví (khớp bảng màu, phối được với >=3 món sẵn có, hợp khí hậu, tôn tỷ lệ, tối ưu Cost-Per-Wear).

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Kiểm tra các tiêu chí sau trước khi gửi cẩm nang và tham khảo mẫu tại [references/templates.md](./references/templates.md):

- [ ] Phân tích màu sắc nêu rõ đủ 3 yếu tố: Undertone (Warm/Cool), Contrast, và nhóm mùa trong hệ 12 mùa.
- [ ] Ngôn ngữ tư vấn hình thể tích cực, mang tính xây dựng, tập trung vào cân bằng tỷ lệ và chất liệu.
- [ ] Các món đồ chủ lực (Staples) đồng nhất với màu sắc, phom dáng và bối cảnh công việc/cuộc sống của người dùng.
- [ ] Có danh sách kiểm tra mua sắm (Shopping Audit) thực tế, ngăn ngừa mua sắm cảm tính.
- [ ] Không dùng ký tự em-dash hay en-dash; cấu trúc trình bày rõ ràng, dễ lưu làm cẩm nang.
- [ ] Đã nêu rõ màu kim loại trang sức phù hợp và nhóm màu nên hạn chế gần khuôn mặt.
- [ ] Công thức phối nhanh (Signature Formulas) sử dụng đúng các món đồ có trong danh mục Staples.

**Ghi chú thực hành (Execution Note):** Phong cách cá nhân là công cụ phục vụ sự tự tin và thoải mái của người mặc. Nếu người dùng chưa chắc chắn về tông da, hãy hướng dẫn phép thử nhanh dưới ánh sáng tự nhiên (so sánh trang sức vàng và bạc hoặc áo trắng tinh với trắng kem).

- [ ] Đã tách biệt rõ 3 nhóm màu: Trung tính nền (Neutrals), Màu nhấn (Accents) và Màu nên hạn chế.
- [ ] Hướng dẫn chất liệu có tính đến khí hậu thực tế nơi người dùng sinh sống (nhiệt đới nóng ẩm hay ôn đới).
- [ ] Cẩm nang có tính ứng dụng cao, không yêu cầu mua sắm quá nhiều món đồ xa xỉ.
