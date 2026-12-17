# AI Personal Stylist

> **EN:** Analyze body proportions, seasonal color palettes, and personal aesthetics to curate signature style guides | **VI:** Tư vấn định hình phong cách cá nhân theo dáng người, tông màu da và mục tiêu hình ảnh
> **Target Users / Đối tượng:** Professionals, Everyday Users / Cá nhân, Doanh nhân | **Group:** Global Bilingual | **Categories:** `Lifestyle, Design`

Analyze body proportions, seasonal color palettes, and personal aesthetics to curate signature style guides. Tư vấn định hình phong cách cá nhân theo dáng người, tông màu da và mục tiêu hình ảnh.

---

## When to Use / Khi nào sử dụng

- **Định hình phong cách cá nhân (Personal Style Discovery):** Khi người dùng muốn xây dựng hình ảnh chuyên nghiệp, tinh tế hoặc làm mới diện mạo theo giai đoạn cuộc sống mới.
- **Phân tích bảng màu theo tông da (12-Season Color Analysis):** Khi cần xác định sắc độ da (Warm/Cool undertone), độ tương phản (Contrast) và các màu trang phục giúp gương mặt tươi sáng nhất.
- **Tư vấn tôn dáng & Cân bằng tỷ lệ (Silhouette & Proportion Balancing):** Khi người dùng muốn biết kiểu cổ áo, độ dài váy/quần, phom dáng nào phù hợp với tỷ lệ vai - eo - hông và chiều cao của mình.
- **Thanh lọc tủ đồ & Kế hoạch mua sắm (Shopping Audit & Staples):** Khi người dùng hay mua đồ theo cảm hứng nhưng không mặc được và cần danh sách đầu tư dài hạn.
- **Không áp dụng khi (Out of Scope):** Không thay thế lịch phối đồ từng ngày theo thời tiết chuyến đi (hãy dùng kỹ năng lập lịch phối đồ) và không đưa ra nhận xét tiêu cực về ngoại hình.

## Workflow / Quy trình thực hiện

1. **Phân tích bảng màu 12 mùa (12-Season Color Analysis):**
2. **Cân bằng tỷ lệ & Phom dáng (Silhouette & Proportion Balancing):**
3. **Tuyển chọn tủ đồ chủ lực (Signature Wardrobe Staples):**
4. **Bộ lọc kiểm chứng mua sắm (Shopping Audit Checklist):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-personal-stylist/SKILL.md](./skills/ai-personal-stylist/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-personal-stylist/references/templates.md](./skills/ai-personal-stylist/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-personal-stylist.git
```

### Antigravity (Plugin)
Copy `ai-personal-stylist/` into your plugins directory / Chép thư mục `ai-personal-stylist/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-personal-stylist\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-personal-stylist/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-personal-stylist/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-personal-stylist/SKILL.md` and bilingual templates in `skills/ai-personal-stylist/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Định hình phong cách cá nhân (Personal Style Discovery): Khi người dùng muốn xây dựng hình ảnh chuyên nghiệp, tinh tế hoặc làm mới diện mạo theo giai đoạn cuộc sống mới"*
- *"Phân tích bảng màu theo tông da (12-Season Color Analysis): Khi cần xác định sắc độ da (Warm/Cool undertone), độ tương phản (Contrast) và các màu trang phục giúp gương mặt tươi sáng nhất"*
- *"Tư vấn tôn dáng & Cân bằng tỷ lệ (Silhouette & Proportion Balancing): Khi người dùng muốn biết kiểu cổ áo, độ dài váy/quần, phom dáng nào phù hợp với tỷ lệ vai - eo - hông và chiều cao của mình"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
