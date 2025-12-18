from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        cwd = os.getcwd()
        file_url = f"file://{cwd}/BP_HTML_09TWND-main/contact.html"

        print(f"Loading {file_url}")
        page.goto(file_url)

        # Wait a bit for animations
        page.wait_for_timeout(1000)

        # Take a screenshot
        page.screenshot(path="verification/contact_screenshot.png", full_page=True)

        browser.close()

if __name__ == "__main__":
    run()
