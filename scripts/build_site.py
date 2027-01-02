"""Build all three MyST books and assemble the integrated final-helper site."""

from __future__ import annotations

import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys


ROOT = Path(__file__).resolve().parent.parent

MODULES = [
    {"slug": "multivariate", "dir": "实用多元统计分析习题集"},
    {"slug": "linear-models", "dir": "线性模型习题集"},
    {"slug": "db", "dir": "db-answer"},
    {"slug": "network", "dir": "计算机网络习题集"},
]

STATIC_APPS = [
    {"slug": "fineng", "src": "fineng-practice/dist"},
]


def resolve_book_command(override: str | None) -> list[str]:
    if override:
        return [override, "build", "--html"]

    for candidate in ("jupyter-book", "myst"):
        found = shutil.which(candidate)
        if found:
            return [found, "build", "--html"]

    raise FileNotFoundError(
        "Could not find 'jupyter-book' or 'myst' on PATH. "
        "Install with: pip install jupyter-book==2.1.6"
    )


def rewrite_interactive_paths(target_dir: Path, base_url: str) -> int:
    """Rewrite root-relative /interactive/ iframe URLs to <base_url>/interactive/."""
    prefix = base_url.rstrip("/")
    if not prefix:
        return 0

    old_str = '"/interactive/'
    new_str = f'"{prefix}/interactive/'
    updated_files = 0

    for suffix in ("*.html", "*.json"):
        for file_path in target_dir.rglob(suffix):
            try:
                content = file_path.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                continue
            if old_str in content:
                file_path.write_text(content.replace(old_str, new_str), encoding="utf-8")
                updated_files += 1

    return updated_files


def build_site(
    base_path: str,
    output_dir: Path,
    book_cmd_override: str | None = None,
    skip_build: bool = False,
) -> None:
    normalized_base = base_path.strip()
    if normalized_base and not normalized_base.startswith("/"):
        normalized_base = "/" + normalized_base
    normalized_base = normalized_base.rstrip("/")

    if output_dir.exists():
        shutil.rmtree(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)

    # 1. Copy navigation portal to site root
    portal_dir = ROOT / "portal"
    if not portal_dir.is_dir():
        raise FileNotFoundError(f"Missing portal directory: {portal_dir}")
    for item in portal_dir.iterdir():
        dest = output_dir / item.name
        if item.is_dir():
            shutil.copytree(item, dest)
        else:
            shutil.copy2(item, dest)

    # Disable Jekyll on GitHub Pages so underscore-prefixed assets (e.g. _shared) are served
    (output_dir / ".nojekyll").write_text("", encoding="utf-8")

    # 2. Build and copy each MyST book module
    book_cmd = None if skip_build else resolve_book_command(book_cmd_override)

    for module in MODULES:
        slug = module["slug"]
        module_dir = ROOT / module["dir"]
        if not module_dir.is_dir():
            raise FileNotFoundError(f"Missing module directory: {module_dir}")

        module_base_url = f"{normalized_base}/{slug}"
        print(f"\n=== [{slug}] {module['dir']} (BASE_URL={module_base_url}) ===", flush=True)

        if not skip_build:
            assert book_cmd is not None
            env = os.environ.copy()
            env["BASE_URL"] = module_base_url
            env["PYTHONUTF8"] = "1"
            subprocess.run(book_cmd, cwd=module_dir, env=env, check=True)

        built_html = module_dir / "_build" / "html"
        if not (built_html / "index.html").is_file():
            raise FileNotFoundError(f"Expected built HTML not found: {built_html / 'index.html'}")

        target_dir = output_dir / slug
        shutil.copytree(built_html, target_dir)

        if slug == "network":
            rewritten = rewrite_interactive_paths(target_dir, module_base_url)
            print(f"Rewrote /interactive/ iframe paths in {rewritten} files for {module_base_url}.", flush=True)

    # 3. Copy standalone static web apps (e.g. fineng-practice)
    for app in STATIC_APPS:
        slug = app["slug"]
        src_dir = ROOT / app["src"]
        if not (src_dir / "index.html").is_file():
            raise FileNotFoundError(f"Expected static app index.html not found: {src_dir / 'index.html'}")
        print(f"\n=== [{slug}] {app['src']} (static app) ===", flush=True)
        shutil.copytree(src_dir, output_dir / slug, ignore=shutil.ignore_patterns("materials"))

    print(f"\nSuccessfully assembled integrated site in: {output_dir}", flush=True)


def main() -> int:
    parser = argparse.ArgumentParser(description="Build the integrated final-helper website.")
    parser.add_argument(
        "--base-path",
        default="/final-helper",
        help="Root URL base path for GitHub Pages deployment (default: /final-helper). Use '' for root.",
    )
    parser.add_argument(
        "--output",
        default="dist",
        help="Output directory relative to repo root (default: dist).",
    )
    parser.add_argument(
        "--book-cmd",
        default=None,
        help="Optional path to jupyter-book or myst executable.",
    )
    parser.add_argument(
        "--skip-build",
        action="store_true",
        help="Skip running jupyter-book build and copy existing _build/html directories.",
    )
    args = parser.parse_args()

    output_dir = Path(args.output)
    if not output_dir.is_absolute():
        output_dir = ROOT / output_dir

    build_site(
        base_path=args.base_path,
        output_dir=output_dir,
        book_cmd_override=args.book_cmd,
        skip_build=args.skip_build,
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
