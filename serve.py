from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from build_catalog import build, ROOT
import os
from urllib.parse import urlsplit
os.chdir(ROOT)
class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if urlsplit(self.path).path == '/catalog.js':
            try: build()
            except Exception as exc:
                self.send_error(500, str(exc)); return
        super().do_GET()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
if __name__ == '__main__':
    build()
    print('Open http://localhost:8000 (Ctrl+C to stop)')
    ThreadingHTTPServer(('127.0.0.1',8000),Handler).serve_forever()
