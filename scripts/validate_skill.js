#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
