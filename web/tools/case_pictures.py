import io
import subprocess
import sys
import tempfile
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

from PIL import Image, ImageEnhance

WEB = Path(__file__).resolve().parent.parent
PAGE = 'http://localhost:5173/tools/case-picture.html'
EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
HEIGHT = 800
BRIGHTNESS = 1.12
QUIET_SECONDS = 40


def save(item, data):
    folder = WEB / 'public/items' / item
    if not folder.is_dir():
        return f'{item}: no such item'
    image = Image.open(io.BytesIO(data)).convert('RGBA')
    alpha = image.getchannel('A')
    box = alpha.point(lambda a: 255 if a > 40 else 0).getbbox()
    if not box or box[3] - box[1] < 500:
        return f'{item}: NOTHING WAS DRAWN'
    image = ImageEnhance.Brightness(image).enhance(BRIGHTNESS)
    image.putalpha(alpha)
    image = image.crop(box)
    image = image.resize((round(image.width * HEIGHT / image.height), HEIGHT), Image.LANCZOS)
    out = folder / 'case.webp'
    image.save(out, quality=86, method=6)
    return f'{item} {image.size} {out.stat().st_size // 1024} KB'


class Receiver(BaseHTTPRequestHandler):
    def do_POST(self):
        data = self.rfile.read(int(self.headers['content-length'] or 0))
        self.send_response(204)
        self.send_header('access-control-allow-origin', 'http://localhost:5173')
        self.end_headers()
        name = self.path.strip('/')
        self.server.finished = name == 'done'
        if not self.server.finished:
            print(save(name, data), flush=True)
        self.server.waiting = False

    def log_message(self, *_):
        pass


if __name__ == '__main__':
    server = HTTPServer(('127.0.0.1', 0), Receiver)
    server.timeout = QUIET_SECONDS
    server.finished = False
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        page = f'{PAGE}?port={server.server_port}&ids={",".join(sys.argv[1:])}'
        browser = subprocess.Popen(
            [EDGE, '--headless=new', f'--user-data-dir={profile}', '--no-first-run', '--window-size=1000,1100', page],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            while not server.finished:
                server.waiting = True
                server.handle_request()
                if server.waiting:
                    sys.exit('The browser stopped answering. Is the site running on localhost:5173?')
        finally:
            browser.terminate()
