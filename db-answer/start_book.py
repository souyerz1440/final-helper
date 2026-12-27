from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
import webbrowser


def main():
    book = Path(__file__).resolve().parent / "_build" / "html"
    if not (book / "index.html").is_file():
        print("Missing the built book. Run jupyter-book build --html first.", file=sys.stderr)
        return 1

    host = "127.0.0.1"
    handler = partial(SimpleHTTPRequestHandler, directory=str(book))
    try:
        server = ThreadingHTTPServer((host, 0), handler)
    except OSError as exc:
        print(f"Could not start the local book server: {exc}", file=sys.stderr)
        return 1

    with server:
        url = f"http://{host}:{server.server_port}/"
        print(url, flush=True)
        try:
            if not webbrowser.open(url):
                print("Open the URL above in your browser.", flush=True)
        except OSError:
            print("Open the URL above in your browser.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
    return 0


if __name__ == "__main__":
    sys.exit(main())
