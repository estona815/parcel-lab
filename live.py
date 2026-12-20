"""Local judge UI. Run python3 live.py and visit the printed loopback URL."""
import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
import subprocess
import sys

URL = "http://127.0.0.1:18761"


def execute(index):
    import parcel
    import early_gate
    text, expected = parcel.cases[index]
    rows = list(parcel.experiment(index))
    parcel.sdk.new_trace()
    with parcel.trace("invoke_agent", "invoke_agent Parcel", **{
            "gen_ai.agent.name": "Parcel", "case.index": index, "case.variant": "early"}):
        answer = early_gate.early(text)
    parcel.sdk.flush()
    rows.append(dict(mode="early", answer=answer))
    spans = list(parcel.spans())
    for row in rows:
        root, = [s for s in spans if s["attrs"].get("case.variant") == row["mode"]]
        children = [s for s in spans if s["parent"] == root["span"]]
        row.update(trace=root["trace"], ms=root["ms"],
                   steps=[s["attrs"]["gen_ai.operation.name"] for s in children],
                   tokens=sum(v for s in children for k, v in s["attrs"].items()
                              if k.endswith("_tokens")))
    print(json.dumps(dict(prompt=text, expected=expected, runs=rows)))


class Judge(BaseHTTPRequestHandler):
    def reply(self, code, data, kind="application/json"):
        self.send_response(code)
        self.send_header("Content-Type", kind + "; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Security-Policy", "default-src 'none'; connect-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-ancestors 'none'")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path != "/" or self.headers.get("Host") != URL[7:]:
            return self.send_error(404)
        self.reply(200, Path(__file__).with_name("judge.html").read_bytes(), "text/html")

    def do_POST(self):
        if (self.headers.get("Origin") != URL or self.headers.get("Host") != URL[7:]
                or self.headers.get("X-Parcel") != "run"):
            return self.send_error(403)
        if self.path not in {"/" + str(i) for i in range(8)}:
            return self.send_error(404)
        try:
            r = subprocess.run([sys.executable, "-B", __file__, self.path[1:]],
                               capture_output=True, timeout=120, check=True)
            self.reply(200, r.stdout)
        except subprocess.SubprocessError:
            self.reply(503, b'{"error":"Run failed. Check local Ollama, qwen3:4b and sentry-sdk 3.1.0."}')


if __name__ == "__main__":
    if len(sys.argv) == 2:
        execute(int(sys.argv[1]))
    else:
        with HTTPServer(("127.0.0.1", 18761), Judge) as server:
            print(URL, flush=True)
            server.serve_forever()
