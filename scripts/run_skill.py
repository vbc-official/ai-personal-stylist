#!/usr/bin/env python3
"""Python CLI runner for ai-personal-stylist."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    return {field: "" for field in SKILL_SPEC["requiredFields"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    missing: List[str] = []
    present: List[str] = []
    for field in SKILL_SPEC["requiredFields"]:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    return {"slug": SKILL_SPEC["slug"], "ready": len(missing) == 0, "present": present, "missing": missing}


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    args = parser.parse_args()
    if args.template:
        Path(args.template).write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return 0
    if args.validate:
        report = validate_payload(json.loads(Path(args.validate).read_text(encoding="utf-8")))
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    print(json.dumps({"slug": SKILL_SPEC["slug"], "title": SKILL_SPEC["title"], "fields": SKILL_SPEC["requiredFields"]}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
