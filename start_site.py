"""Serve the built final-helper site locally at /final-helper/ (matching GitHub Pages)."""

from __future__ import annotations

import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
import webbrowser


ROOT = Path(__file__).resolve().parent


def make_handler(dist_dir: Path, base_path: str):
    prefix = base_path.rstrip("/")

    class PrefixedHandler(SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(dist_dir), **kwargs)

        def translate_path(self, path: str) -> str:
            clean = path.split("?", 1)[0].split("#", 1)[0]
            if prefix and (clean == prefix or clean.startswith(prefix + "/")):
                stripped = clean[len(prefix) :] or "/"
                return super().translate_path(stripped)
            return super().translate_path(path)

        def do_GET(self):
            if prefix and self.path in ("/", ""):
                self.send_response(302)
                self.send_header("Location", prefix + "/")
                self.end_headers()
                return
            super().do_GET()

    return PrefixedHandler


def main() -> int:
    parser = argparse.ArgumentParser(description="Preview the built final-helper site locally.")
    parser.add_argument("--dist", default="dist", help="Built site directory (default: dist).")
    parser.add_argument(
        "--base-path",
        default="/final-helper",
        help="Mount prefix matching build --base-path (default: /final-helper).",
    )
    parser.add_argument("--port", type=int, default=0, help="Port to bind (default: random free port).")
    parser.add_argument("--no-open", action="store_true", help="Do not automatically open the browser.")
    args = parser.parse_args()

    dist_dir = Path(args.dist)
    if not dist_dir.is_absolute():
        dist_dir = ROOT / dist_dir

    if not (dist_dir / "index.html").is_file():
        print(
            "Missing built site. Run 'python scripts/build_site.py' first.",
            file=sys.stderr,
        )
        return 1

    base_path = args.base_path.strip()
    if base_path and not base_path.startswith("/"):
        base_path = "/" + base_path
    base_path = base_path.rstrip("/")

    host = "127.0.0.1"
    handler = make_handler(dist_dir, base_path)
    server = ThreadingHTTPServer((host, args.port), handler)

    with server:
        url = f"http://{host}:{server.server_port}{base_path}/"
        print(url, flush=True)
        if not args.no_open:
            try:
                webbrowser.open(url)
            except OSError:
                pass
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
    return 0


if __name__ == "__main__":
    sys.exit(main())
