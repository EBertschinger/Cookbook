import json
import os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

os.chdir(os.path.dirname(os.path.abspath(__file__)))   # serve this folder
FILE = "recipes.json"


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/api/recipes":
            data = "[]"
            if os.path.exists(FILE):
                with open(FILE, encoding="utf-8") as f:
                    data = f.read()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data.encode("utf-8"))
        else:
            super().do_GET()                            # normal files

    def do_POST(self):
        if self.path != "/api/recipes":
            self.send_error(404)
            return
        length = int(self.headers.get("Content-Length", 0))
        try:
            recipes = json.loads(self.rfile.read(length))
            assert isinstance(recipes, list)
        except (ValueError, AssertionError):
            self.send_error(400)
            return
        # write to a temp file first, so a crash can't destroy your recipes
        with open(FILE + ".tmp", "w", encoding="utf-8") as f:
            json.dump(recipes, f, ensure_ascii=False, indent=2)
        os.replace(FILE + ".tmp", FILE)
        self.send_response(204)
        self.end_headers()


print("Cookbook running at http://localhost:8000  (Ctrl+C to stop)")
ThreadingHTTPServer(("127.0.0.1", 8000), Handler).serve_forever()