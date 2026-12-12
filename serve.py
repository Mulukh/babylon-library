from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from build_catalog import build, ROOT
import os
os.chdir(ROOT)
class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
if __name__ == '__main__':
    build()
    print('Open http://localhost:8000 (Ctrl+C to stop)')
    ThreadingHTTPServer(('127.0.0.1',8000),Handler).serve_forever()
