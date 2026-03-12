"""
AI vs Human Car Crashes — Dashboard Server
==========================================
A simple HTTP server serving an interactive dashboard.

Usage:
    python server.py

The server will start on http://localhost:8080
Press Ctrl+C to stop it.
"""

import http.server
import socketserver
import webbrowser
import threading
import os
import mimetypes

PORT = 8080
URL = f"http://localhost:{PORT}"


class DashboardHandler(http.server.SimpleHTTPRequestHandler):
    """Serve static files from the current directory."""

    def do_GET(self):
        """Handle GET requests for files."""
        if self.path == "/" or self.path == "":
            self.path = "/index.html"
        return super().do_GET()

    def log_message(self, format, *args):
        """Cleaner log output."""
        print(f"  [{self.address_string()}] {format % args}")


def open_browser():
    """Open the browser after a short delay."""
    import time
    time.sleep(0.8)
    webbrowser.open(URL)


if __name__ == "__main__":
    os.chdir(os.path.dirname(__file__))
    socketserver.TCPServer.allow_reuse_address = True

    try:
        with socketserver.TCPServer(("", PORT), DashboardHandler) as httpd:
            print()
            print("  ╔══════════════════════════════════════════╗")
            print("  ║   AI vs Human Car Crashes — Dashboard    ║")
            print("  ╠══════════════════════════════════════════╣")
            print(f"  ║   Server running at  {URL}       ║")
            print("  ║   Opening browser automatically...       ║")
            print("  ║   Press Ctrl+C to stop                   ║")
            print("  ╚══════════════════════════════════════════╝")
            print()

            threading.Thread(target=open_browser, daemon=True).start()
            httpd.serve_forever()

    except KeyboardInterrupt:
        print("\n\n  Server stopped. Goodbye!")
    except OSError as e:
        if "Address already in use" in str(e):
            print(f"\n  Port {PORT} is already in use.")
            print(f"  Try opening {URL} directly if the server is already running.")
        else:
            raise
