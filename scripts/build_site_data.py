#!/usr/bin/env python3
"""
Builds site/data/curriculum.js from the Class and LAB directories
in D:\\SST_CONTENT\\TERM 2\\TERM 2 SUBJECTS\\IPS so the static website
works cleanly on GitHub Pages, local HTTP servers, or file://.
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from urllib.parse import quote

REPO_ROOT = Path(__file__).resolve().parent.parent
OUTPUT_JS = REPO_ROOT / "site" / "data" / "curriculum.js"

FOLDER_PATTERN = re.compile(
    r"^(Class|LAB)\s+(\d+)\s*-\s*(.+?)\s*\((\d{2}-\d{2}-\d{4})\)$",
    re.IGNORECASE,
)
PROBLEM_FILE_PATTERN = re.compile(r"^(\d+)\s*-\s*(.+)\.md$")
COMPANY_TAG_PATTERN = re.compile(r"\[([^\]]+)\]\s*$")


def url_rel_path(path: Path) -> str:
    rel = path.relative_to(REPO_ROOT).as_posix()
    return "./" + "/".join(quote(part, safe="") for part in rel.split("/"))


def parse_markdown_problem(md_path: Path) -> dict:
    raw = md_path.read_text(encoding="utf-8", errors="replace")
    m = PROBLEM_FILE_PATTERN.match(md_path.name)
    num = int(m.group(1)) if m else 0
    raw_title = m.group(2).strip() if m else md_path.stem

    companies: list[str] = []
    title_clean = raw_title
    cm = COMPANY_TAG_PATTERN.search(raw_title)
    if cm:
        companies = [
            c.strip()
            for c in re.split(r"[,;]", cm.group(1))
            if c.strip()
        ]
        title_clean = raw_title[: cm.start()].strip()

    def extract_field(label: str) -> str:
        pat = re.compile(
            rf"\*\*{re.escape(label)}:\*\*\s*\r?\n(.+)",
            re.IGNORECASE,
        )
        fm = pat.search(raw)
        return fm.group(1).strip() if fm else ""

    q_type = extract_field("Question Type") or "Problem"
    export_date = extract_field("Export Date")
    session = extract_field("Session")

    # Strip the top metadata header block (before the first ---) for cleaner reading
    parts = re.split(r"\r?\n---\r?\n", raw, maxsplit=1)
    body_md = parts[1].strip() if len(parts) == 2 else raw

    return {
        "id": re.sub(r"[^a-z0-9]+", "-", md_path.stem.lower()).strip("-"),
        "number": num,
        "fileName": md_path.name,
        "title": title_clean,
        "fullTitle": raw_title,
        "questionType": q_type,
        "exportDate": export_date,
        "session": session,
        "companies": companies,
        "path": url_rel_path(md_path),
        "bodyMarkdown": body_md,
        "rawMarkdown": raw,
    }


def parse_notebook(ipynb_path: Path) -> dict:
    raw = ipynb_path.read_text(encoding="utf-8", errors="replace")
    data = json.loads(raw)
    cells = []
    title = ipynb_path.stem.replace("_", " ")
    for idx, cell in enumerate(data.get("cells", [])):
        ctype = cell.get("cell_type", "code")
        source = "".join(cell.get("source", []))
        if idx == 0 and ctype == "markdown":
            for line in source.splitlines():
                if line.strip().startswith("#"):
                    title = line.strip().lstrip("#").strip()
                    break
        outputs = []
        for out in cell.get("outputs", []):
            if "text" in out:
                outputs.append("".join(out["text"]))
            elif "data" in out and "text/plain" in out["data"]:
                val = out["data"]["text/plain"]
                outputs.append("".join(val) if isinstance(val, list) else str(val))
        cells.append(
            {
                "type": ctype,
                "source": source,
                "outputs": "\n".join(outputs).strip(),
            }
        )
    return {
        "fileName": ipynb_path.name,
        "title": title,
        "path": url_rel_path(ipynb_path),
        "cells": cells,
    }


def parse_unit_folder(folder: Path) -> dict | None:
    m = FOLDER_PATTERN.match(folder.name)
    if not m:
        return None
    kind_raw, num_str, topic, date_str = m.groups()
    kind = "class" if kind_raw.lower() == "class" else "lab"
    num = int(num_str)
    unit_id = f"{kind}-{num}"

    problems = []
    pdfs = []
    for item in sorted(folder.iterdir(), key=lambda p: p.name.lower()):
        if not item.is_file() or item.name == ".gitkeep":
            continue
        if item.suffix.lower() == ".md":
            problems.append(parse_markdown_problem(item))
        elif item.suffix.lower() == ".pdf":
            pdfs.append(
                {
                    "fileName": item.name,
                    "sizeMB": round(item.stat().st_size / (1024 * 1024), 2),
                    "path": url_rel_path(item),
                }
            )
    problems.sort(key=lambda p: (p["number"], p["fileName"].lower()))

    notes_order = [
        "SUMMARY.md",
        "NOTES.md",
        "EXAM_CHEATSHEET.md",
        "HOMEWORK_ASSIGNMENTS.md",
        "VIDEO_EXPLAINER.md",
    ]
    notes = []
    notes_dir = folder / "notes"
    if notes_dir.is_dir():
        note_files = {p.name: p for p in notes_dir.iterdir() if p.is_file() and p.suffix.lower() == ".md"}
        ordered_names = [n for n in notes_order if n in note_files] + sorted(
            n for n in note_files if n not in notes_order
        )
        for name in ordered_names:
            p = note_files[name]
            notes.append(
                {
                    "fileName": name,
                    "label": name.replace(".md", "").replace("_", " ").title(),
                    "path": url_rel_path(p),
                    "markdown": p.read_text(encoding="utf-8", errors="replace"),
                }
            )

    images = []
    images_dir = folder / "images"
    if images_dir.is_dir():
        for img in sorted(images_dir.iterdir(), key=lambda p: p.name.lower()):
            if img.is_file() and img.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp", ".svg"}:
                images.append(
                    {
                        "fileName": img.name,
                        "caption": img.stem.replace("_", " "),
                        "path": url_rel_path(img),
                    }
                )

    notebooks = []
    nb_dir = folder / "notebooks"
    if nb_dir.is_dir():
        for nb in sorted(nb_dir.iterdir(), key=lambda p: p.name.lower()):
            if nb.is_file() and nb.suffix.lower() == ".ipynb":
                notebooks.append(parse_notebook(nb))

    programs = []
    prog_dir = folder / "programs"
    if prog_dir.is_dir():
        for sub in sorted(prog_dir.iterdir(), key=lambda p: p.name.lower()):
            if not sub.is_dir():
                continue
            java_files = sorted(sub.glob("*.java"))
            readme_file = sub / "README.md"
            flow_img = sub / "execution_flow.png"
            programs.append(
                {
                    "id": sub.name,
                    "name": re.sub(r"^\d+_", "", sub.name),
                    "javaFileName": java_files[0].name if java_files else "",
                    "javaPath": url_rel_path(java_files[0]) if java_files else "",
                    "javaCode": java_files[0].read_text(encoding="utf-8", errors="replace") if java_files else "",
                    "readmeMarkdown": readme_file.read_text(encoding="utf-8", errors="replace") if readme_file.is_file() else "",
                    "executionFlowPath": url_rel_path(flow_img) if flow_img.is_file() else "",
                }
            )

    has_content = bool(problems or pdfs or notes or images or notebooks or programs)

    return {
        "id": unit_id,
        "kind": kind,
        "number": num,
        "label": f"{'Class' if kind == 'class' else 'LAB'} {num}",
        "topic": topic.strip(),
        "date": date_str,
        "folderName": folder.name,
        "folderPath": url_rel_path(folder),
        "hasContent": has_content,
        "problems": problems,
        "notes": notes,
        "images": images,
        "notebooks": notebooks,
        "programs": programs,
        "pdfs": pdfs,
    }


def main() -> None:
    units = []
    for entry in REPO_ROOT.iterdir():
        if entry.is_dir():
            parsed = parse_unit_folder(entry)
            if parsed:
                units.append(parsed)

    units.sort(key=lambda u: (0 if u["kind"] == "class" else 1, u["number"]))

    classes = [u for u in units if u["kind"] == "class"]
    labs = [u for u in units if u["kind"] == "lab"]

    stats = {
        "totalClasses": len(classes),
        "completedClasses": sum(1 for u in classes if u["hasContent"]),
        "totalLabs": len(labs),
        "completedLabs": sum(1 for u in labs if u["hasContent"]),
        "totalProblems": sum(len(u["problems"]) for u in units),
        "totalNotes": sum(len(u["notes"]) for u in units),
        "totalPrograms": sum(len(u["programs"]) for u in units),
        "totalNotebooks": sum(len(u["notebooks"]) for u in units),
        "totalPdfs": sum(len(u["pdfs"]) for u in units),
    }

    payload = {
        "repoUrl": "https://github.com/Yahoshuva138/IPS-VISUALIZER",
        "stats": stats,
        "units": units,
    }

    OUTPUT_JS.parent.mkdir(parents=True, exist_ok=True)
    js_content = (
        "// Auto-generated by scripts/build_site_data.py. Do not edit manually.\n"
        f"window.IPS_CURRICULUM = {json.dumps(payload, ensure_ascii=False)};\n"
    )
    OUTPUT_JS.write_text(js_content, encoding="utf-8")
    print(f"Wrote {OUTPUT_JS} ({OUTPUT_JS.stat().st_size / 1024:.1f} KB)")
    print("Stats:", json.dumps(stats, indent=2))


if __name__ == "__main__":
    main()
