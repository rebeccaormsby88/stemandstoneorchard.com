"""Exercise the compiled journal in a real browser. No external forms are submitted."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright

def serve(root):
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(Path(root).resolve())))
    Thread(target=server.serve_forever, daemon=True).start()
    return server, "http://127.0.0.1:" + str(server.server_port)

real, base = serve("_site")
fixture, test_base = serve("_site_test")
Path("review-screenshots").mkdir(exist_ok=True)
try:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width in (360, 390, 620, 768, 1024, 1440):
            page = browser.new_page(viewport={"width": width, "height": 900})
            # Prevent external Brevo or other network requests; test just local signup UI.
            page.route("https://**/*", lambda route: route.abort())
            page.goto(base + "/journal.html", wait_until="networkidle")
            real_count = page.locator(".editorial-card").count()
            latest_link = page.locator(".editorial-card h2 a").first.get_attribute("href")
            paths = [("/journal.html", "journal"), ("/journal/welcome-to-the-journal.html", "article")]
            if latest_link != "/journal/welcome-to-the-journal.html":
                paths.append((latest_link, "latest-article"))
            for path, name in paths:
                page.goto(base + path, wait_until="networkidle")
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"Horizontal overflow: {width} {path}"
                assert page.locator("main img").first.evaluate("(img) => img.complete && img.naturalWidth > 0")
                if name in ("journal", "article"):
                    assert "Welcome to the Orchard Journal" in page.locator("main").inner_text()
                page.locator("#orchard-signup").wait_for(state="attached")
                page.get_by_role("link", name="Join the guest list", exact=True).click()
                assert page.locator("#orchard-signup").is_visible()
                page.keyboard.press("Escape")
                assert not page.locator("#orchard-signup").is_visible()
                if width in (390, 1440):
                    page.screenshot(path=f"review-screenshots/{name}-{width}.png", full_page=True)
            page.goto(base + "/journal.html#welcome-to-the-journal", wait_until="networkidle")
            assert page.locator("#welcome-to-the-journal").count() == 1
            page.get_by_role("link", name="Read Welcome to the Orchard Journal").last.click()
            assert page.url.endswith("/journal/welcome-to-the-journal.html")
            page.goto(test_base + "/journal.html", wait_until="networkidle")
            assert page.locator(".editorial-card:visible").count() == real_count + 1
            assert page.get_by_role("heading", name="Journal test fixture", exact=True).is_visible()
            expected_filtered = page.locator('.editorial-card[data-story-category="Nature & Wildlife"]').count()
            page.get_by_role("button", name="Nature & Wildlife", exact=True).click()
            assert page.locator(".editorial-card:visible").count() == expected_filtered
            assert page.get_by_role("heading", name="Journal test fixture", exact=True).is_visible()
            page.get_by_role("button", name="All stories", exact=True).click()
            assert page.locator(".editorial-card:visible").count() == real_count + 1
            assert "Unpublished test fixture" not in page.locator("main").inner_text()
            page.close()
        browser.close()
finally:
    real.shutdown()
    fixture.shutdown()
print("Browser checks passed at 6 viewport widths; category filter, article links, welcome anchor and signup dialog work.")
