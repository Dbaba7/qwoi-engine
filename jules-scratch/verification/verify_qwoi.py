from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()

    # Verify the dashboard
    page.goto("http://localhost:5173/dashboard/")
    page.screenshot(path="jules-scratch/verification/dashboard.png")

    # Verify the game
    page.get_by_text("Platformer Base").click()
    page.wait_for_url("http://localhost:5173/index.html")
    page.screenshot(path="jules-scratch/verification/game.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
