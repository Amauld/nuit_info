#!/usr/bin/env python3
"""Sert le musée et l'API de la table de Lueur. Bibliothèque standard uniquement.

    python3 server.py            puis ouvrir http://localhost:8000
"""
import json
import os
import posixpath
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

from casino.game import Casino, GameError
from casino.gemini import IntoxError, analyse
from casino.rooms import load_rooms

ROOT = Path(__file__).resolve().parent
PUBLIC_DIRS = ("/css/", "/js/", "/data/", "/assets/")   # le reste (code Python…) n'est pas servi
MAX_BODY = 32_000

# route -> (méthode du casino, champs attendus)
ROUTES = {
    "/api/state": ("state", ("player",)),
    "/api/visit": ("visit", ("player", "year")),
    "/api/spin": ("spin", ("player",)),
    "/api/deal": ("deal", ("player", "year")),
    "/api/answer": ("answer", ("player", "round", "choice", "stake")),
}


class Handler(SimpleHTTPRequestHandler):
    # certains systèmes (Windows) devinent mal le type des modules JavaScript
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".json": "application/json",
        ".css": "text/css",
    }

    def __init__(self, *args, casino: Casino, **kwargs):
        self.casino = casino
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def _send(self, status: int, body: bytes, content_type: str):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def _json(self, status: int, payload: dict):
        self._send(status, json.dumps(payload).encode(), "application/json")

    def _is_public(self) -> bool:
        path = posixpath.normpath(unquote(urlsplit(self.path).path))
        if "\\" in path or "\0" in path or "/." in path:
            return False
        if path in ("/", "/index.html"):
            return True
        return path.startswith(PUBLIC_DIRS) and (ROOT / path.lstrip("/")).is_file()

    def _not_found(self):
        page = (ROOT / "404.html").read_bytes()
        self._send(404, page, "text/html; charset=utf-8")

    def do_GET(self):
        super().do_GET() if self._is_public() else self._not_found()

    def do_HEAD(self):
        super().do_HEAD() if self._is_public() else self._not_found()

    def do_POST(self):
        path = urlsplit(self.path).path
        if path == "/api/intox":
            action, fields = analyse, ("text", "lang")
        elif path in ROUTES:
            method, fields = ROUTES[path]
            action = getattr(self.casino, method)
        else:
            return self._json(404, {"error": "unknown_route"})
        try:
            length = int(self.headers.get("Content-Length", 0))
            if not 0 < length <= MAX_BODY:
                raise GameError("bad_request")
            data = json.loads(self.rfile.read(length))
            result = action(*(data[name] for name in fields))
        except (GameError, IntoxError) as error:
            return self._json(400, {"error": str(error)})
        except (ValueError, KeyError, TypeError):
            return self._json(400, {"error": "bad_request"})
        self._json(200, result)


def create_server(port: int, host: str = "0.0.0.0") -> ThreadingHTTPServer:
    handler = partial(Handler, casino=Casino(load_rooms()))
    return ThreadingHTTPServer((host, port), handler)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    print(f"CHRONO est ouvert sur http://localhost:{port}")
    try:
        create_server(port).serve_forever()
    except KeyboardInterrupt:
        pass
