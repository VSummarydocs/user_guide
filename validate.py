"""Check local Markdown routes before publishing the static manual."""

from __future__ import annotations

import re
import struct
from pathlib import Path


ROOT = Path(__file__).resolve().parent
LINK = re.compile(r"\]\(([^)]+)\)")
IMAGE = re.compile(r"!\[([^]]*)\]\(([^)]+)\)")
GUIDE_FIGURE = re.compile(r"\[\[fig:([a-z0-9-]+)\]\]")
GUIDE_BUTTON = re.compile(r"\[\[btn:([^|\]]+)\|([a-z]+)\]\]")


def main() -> int:
    markdown_files = sorted(ROOT.rglob("*.md"))
    failures: list[str] = []
    guide_source = (ROOT / "assets" / "guide.js").read_text(encoding="utf-8")
    figures = dict(re.findall(r"'([a-z0-9-]+)': \{ src: '([^']+)'", guide_source))
    icon_source = guide_source.split("const icons = {", 1)[1].split("};", 1)[0]
    icons = set(re.findall(r"^\s+([a-z]+):", icon_source, flags=re.MULTILINE))
    for key, source in figures.items():
        if not (ROOT / source).is_file():
            failures.append(f"Missing guide figure source: {key} -> {source}")

    for document in markdown_files:
        content = document.read_text(encoding="utf-8")
        for key in GUIDE_FIGURE.findall(content):
            if key not in figures:
                failures.append(f"Unknown guide figure: {document.relative_to(ROOT)} -> {key}")
        for label, icon in GUIDE_BUTTON.findall(content):
            if icon not in icons:
                failures.append(f"Unknown button icon: {document.relative_to(ROOT)} -> {label}|{icon}")
        if "[[btn:" in content and content.count("[[btn:") != len(GUIDE_BUTTON.findall(content)):
            failures.append(f"Malformed button guide token: {document.relative_to(ROOT)}")
        for alt, raw_link in IMAGE.findall(content):
            if not alt.strip():
                failures.append(f"Missing image alt text: {document.relative_to(ROOT)} -> {raw_link}")
        for raw_link in LINK.findall(content):
            link = raw_link.split("#", 1)[0].split("?", 1)[0]
            if not link or "://" in link or link.startswith("mailto:"):
                continue
            target = ROOT / link.lstrip("/") if link.startswith("/") else document.parent / link
            if not target.is_file():
                failures.append(f"{document.relative_to(ROOT)} -> {raw_link}")
        # Liên kết trong khối HTML (ví dụ thẻ vai trò ở trang Tổng quan) dùng dạng href="#/docs/...".
        for route in re.findall(r'href="#(/docs/[^"?#]+)', content):
            if not (ROOT / (route.lstrip("/") + ("" if route.endswith(".md") else ".md"))).is_file():
                failures.append(f"{document.relative_to(ROOT)} -> #{route}")

    sidebar = (ROOT / "_sidebar.md").read_text(encoding="utf-8")
    sidebar_routes = {path for path in LINK.findall(sidebar) if path.startswith("/docs/")}
    for document in (ROOT / "docs").rglob("*.md"):
        route = "/" + document.relative_to(ROOT).as_posix()
        if route not in sidebar_routes:
            failures.append(f"No sidebar entry: {route}")

    web_overview = {"requests.md"}
    for document in (ROOT / "docs" / "web").glob("*.md"):
        if document.name in web_overview:
            continue
        content = document.read_text(encoding="utf-8")
        if not GUIDE_FIGURE.search(content):
            failures.append(f"No annotated screenshot: {document.relative_to(ROOT)}")
        if not GUIDE_BUTTON.search(content):
            failures.append(f"No illustrated button: {document.relative_to(ROOT)}")

    for required in ("index.html", "manual.html", ".nojekyll", ".github/workflows/pages.yml"):
        if not (ROOT / required).is_file():
            failures.append(f"Missing deployment file: {required}")

    for screenshot in (ROOT / "assets" / "images").rglob("*.png"):
        header = screenshot.read_bytes()[:24]
        if len(header) != 24 or header[:8] != b"\x89PNG\r\n\x1a\n" or header[12:16] != b"IHDR":
            failures.append(f"Invalid PNG: {screenshot.relative_to(ROOT)}")
            continue
        width, height = struct.unpack(">II", header[16:24])
        if width < 200 or height < 200:
            failures.append(f"Unexpected image size: {screenshot.relative_to(ROOT)} ({width}x{height})")

    if failures:
        print("Manual validation failed:")
        for failure in failures:
            print(f"- {failure}")
        return 1

    print(f"Manual validation passed: {len(markdown_files)} Markdown files, {len(sidebar_routes)} sidebar routes.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
