from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Load the index.html file directly from the filesystem
        # Assuming the script runs from the repo root
        cwd = os.getcwd()
        file_url = f"file://{cwd}/BP_HTML_09TWND-main/index.html"

        print(f"Loading {file_url}")
        page.goto(file_url)

        # Wait a bit for animations
        page.wait_for_timeout(1000)

        # Take a screenshot
        page.screenshot(path="verification/index_screenshot.png", full_page=True)

        # Also check week 1
        week1_url = f"file://{cwd}/BP_HTML_09TWND-main/week1.html"
        print(f"Loading {week1_url}")
        page.goto(week1_url)
        page.wait_for_timeout(1000)
        page.screenshot(path="verification/week1_screenshot.png", full_page=True)

        browser.close()

if __name__ == "__main__":
    run()
