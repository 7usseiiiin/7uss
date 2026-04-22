from playwright.sync_api import sync_playwright, expect

def run_verification():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to homepage
        print("Navigating to homepage...")
        page.goto("http://localhost:3001")
        page.wait_for_load_state("networkidle")
        page.screenshot(path="verification/homepage.png", full_page=True)
        print("Homepage screenshot saved.")

        # Navigate to first property
        print("Navigating to property detail page...")
        page.get_by_role("link", name="عرض التفاصيل").first.click()
        page.wait_for_load_state("networkidle")
        page.screenshot(path="verification/property_detail.png", full_page=True)
        print("Property detail screenshot saved.")

        # Fill and submit contact form
        print("Filling contact form...")
        page.get_by_placeholder("أدخل اسمك").fill("جول")
        page.get_by_placeholder("email@example.com").fill("jules@example.com")
        page.get_by_placeholder("01xxxxxxxxx").fill("01234567890")
        page.get_by_placeholder("أنا مهتم بهذا العقار...").fill("اختبار الرسالة")

        print("Submitting contact form...")
        page.get_by_role("button", name="إرسال الطلب").click()

        # Wait for success message
        expect(page.get_by_text("تم الإرسال بنجاح!")).to_be_visible()
        page.screenshot(path="verification/success_message.png")
        print("Success message screenshot saved.")

        browser.close()

if __name__ == "__main__":
    run_verification()
