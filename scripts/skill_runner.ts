import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-personal-stylist",
  "title": "AI Personal Stylist - Analyze body proportions, seasonal color palettes, and personal aesthetics to curate signature style guides | Tư vấn định hình phong cách cá nhân theo dáng người, tông màu da và mục tiêu hình ảnh",
  "description": "Analyze body proportions, seasonal color palettes, and personal aesthetics to curate signature style guides. Tư vấn định hình phong cách cá nhân theo dáng người, tông màu da và mục tiêu hình ảnh. Target: Professionals, Everyday Users / Cá nhân, Doanh nhân.",
  "prompts": [
    "Định hình phong cách cá nhân (Personal Style Discovery): Khi người dùng muốn xây dựng hình ảnh chuyên nghiệp, tinh tế hoặc làm mới diện mạo theo giai đoạn cuộc sống mới",
    "Phân tích bảng màu theo tông da (12-Season Color Analysis): Khi cần xác định sắc độ da (Warm/Cool undertone), độ tương phản (Contrast) và các màu trang phục giúp gương mặt tươi sáng nhất",
    "Tư vấn tôn dáng & Cân bằng tỷ lệ (Silhouette & Proportion Balancing): Khi người dùng muốn biết kiểu cổ áo, độ dài váy/quần, phom dáng nào phù hợp với tỷ lệ vai - eo - hông và chiều cao của mình"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
