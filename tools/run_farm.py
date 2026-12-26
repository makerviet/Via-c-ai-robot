"""Mở nông trại 3D Làng Maker trên trình duyệt. Không cần cài gì ngoài Python 3."""
import argparse
import functools
import http.server
import pathlib
import webbrowser

WEB = pathlib.Path(__file__).resolve().parent.parent / "sim" / "nong_trai"


class TrangWeb(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}

    def log_message(self, *a):
        pass


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=8001)
    ap.add_argument("--ros", action="store_true", help="tự nối vào ROS 2 ở cổng 4567 khi mở trang")
    ap.add_argument("--no-browser", action="store_true")
    args = ap.parse_args()
    url = f"http://localhost:{args.port}/index.html" + ("?tunoi" if args.ros else "")
    with http.server.ThreadingHTTPServer(("127.0.0.1", args.port), functools.partial(TrangWeb, directory=str(WEB))) as may:
        print("Nông trại 3D:", url)
        if not args.no_browser:
            webbrowser.open(url)
        try:
            may.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
