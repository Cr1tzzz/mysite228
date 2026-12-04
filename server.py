
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse
import json, sqlite3, os, secrets, hashlib, hmac, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
DATA.mkdir(exist_ok=True)
DB = DATA / "shop.db"
SESSIONS = {}
SESSION_TTL = 60 * 60 * 24 * 14

def db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with db() as c:
        c.execute("""CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE COLLATE NOCASE,
            password_hash TEXT NOT NULL,
            phone TEXT NOT NULL DEFAULT '',
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )""")
        c.execute("""CREATE TABLE IF NOT EXISTS sessions (
            token TEXT PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            expires_at INTEGER NOT NULL
        )""")

def hash_password(password, salt=None):
    salt = salt or secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 310000)
    return salt.hex() + ":" + digest.hex()

def verify_password(password, stored):
    try:
        salt_hex, digest_hex = stored.split(":", 1)
        return hmac.compare_digest(hash_password(password, bytes.fromhex(salt_hex)), stored)
    except Exception:
        return False

def public_user(row):
    return {"id": row["id"], "name": row["name"], "email": row["email"], "phone": row["phone"]}

class Handler(BaseHTTPRequestHandler):
    def send_json(self, status, payload, cookie=None, clear_cookie=False):
        body = json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if cookie:
            self.send_header("Set-Cookie", f"vesh_session={cookie}; HttpOnly; SameSite=Lax; Path=/; Max-Age={SESSION_TTL}")
        if clear_cookie:
            self.send_header("Set-Cookie", "vesh_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0")
        self.end_headers()
        self.wfile.write(body)

    def body(self):
        n = int(self.headers.get("Content-Length", "0"))
        if n > 100_000:
            raise ValueError("Слишком большой запрос")
        return json.loads(self.rfile.read(n) or b"{}")

    def current_user(self):
        token = None
        for part in self.headers.get("Cookie", "").split(";"):
            k, _, v = part.strip().partition("=")
            if k == "vesh_session":
                token = v
        if not token:
            return None
        with db() as c:
            row = c.execute("""SELECT users.* FROM sessions
                JOIN users ON users.id=sessions.user_id
                WHERE sessions.token=? AND sessions.expires_at>?""",
                (token, int(time.time()))).fetchone()
        return (token, row) if row else None

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/api/me":
            current = self.current_user()
            return self.send_json(200, {"user": public_user(current[1])} if current else {"user": None})
        if path == "/api/health":
            return self.send_json(200, {"ok": True})
        self.send_json(404, {"error": "Не найдено"})

    def do_POST(self):
        path = urlparse(self.path).path
        try:
            data = self.body()
        except Exception:
            return self.send_json(400, {"error": "Некорректные данные"})
        if path == "/api/register":
            name = str(data.get("name", "")).strip()
            email = str(data.get("email", "")).strip().lower()
            password = str(data.get("password", ""))
            phone = str(data.get("phone", "")).strip()
            if len(name) < 2 or "@" not in email or len(password) < 8:
                return self.send_json(400, {"error": "Укажите имя, корректный email и пароль минимум из 8 символов"})
            try:
                with db() as c:
                    cur = c.execute("INSERT INTO users(name,email,password_hash,phone) VALUES(?,?,?,?)",
                                    (name, email, hash_password(password), phone))
                    user_id = cur.lastrowid
                    token = secrets.token_urlsafe(32)
                    c.execute("INSERT INTO sessions(token,user_id,expires_at) VALUES(?,?,?)",
                              (token, user_id, int(time.time()) + SESSION_TTL))
                    row = c.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
                return self.send_json(201, {"user": public_user(row)}, cookie=token)
            except sqlite3.IntegrityError:
                return self.send_json(409, {"error": "Пользователь с таким email уже зарегистрирован"})
        if path == "/api/login":
            email = str(data.get("email", "")).strip().lower()
            password = str(data.get("password", ""))
            with db() as c:
                row = c.execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
                if not row or not verify_password(password, row["password_hash"]):
                    return self.send_json(401, {"error": "Неверный email или пароль"})
                token = secrets.token_urlsafe(32)
                c.execute("INSERT INTO sessions(token,user_id,expires_at) VALUES(?,?,?)",
                          (token, row["id"], int(time.time()) + SESSION_TTL))
            return self.send_json(200, {"user": public_user(row)}, cookie=token)
        if path == "/api/logout":
            current = self.current_user()
            if current:
                with db() as c:
                    c.execute("DELETE FROM sessions WHERE token=?", (current[0],))
            return self.send_json(200, {"ok": True}, clear_cookie=True)
        if path == "/api/profile":
            current = self.current_user()
            if not current:
                return self.send_json(401, {"error": "Сначала войдите в аккаунт"})
            name = str(data.get("name", "")).strip()
            phone = str(data.get("phone", "")).strip()
            if len(name) < 2:
                return self.send_json(400, {"error": "Имя должно содержать минимум 2 символа"})
            with db() as c:
                c.execute("UPDATE users SET name=?, phone=? WHERE id=?", (name, phone, current[1]["id"]))
                row = c.execute("SELECT * FROM users WHERE id=?", (current[1]["id"],)).fetchone()
            return self.send_json(200, {"user": public_user(row)})
        self.send_json(404, {"error": "Не найдено"})

    def log_message(self, fmt, *args):
        print("%s - %s" % (self.address_string(), fmt % args))

if __name__ == "__main__":
    init_db()
    print("ВЕЩЬ API: http://127.0.0.1:3001")
    print(f"SQLite база: {DB}")
    ThreadingHTTPServer(("127.0.0.1", 3001), Handler).serve_forever()
