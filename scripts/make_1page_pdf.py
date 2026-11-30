import os
import shutil
import PyPDF2
from playwright.sync_api import sync_playwright

html_path = r"c:\Users\Ayush Raj\Downloads\GET HELP\user_manual_1page.html"
pdf_1page_ws = r"c:\Users\Ayush Raj\Downloads\GET HELP\MADAD_1Page_User_Manual.pdf"
pdf_main_ws = r"c:\Users\Ayush Raj\Downloads\GET HELP\MADAD_User_Manual.pdf"
pdf_main_dl = r"c:\Users\Ayush Raj\Downloads\MADAD_User_Manual.pdf"
preview_img = r"c:\Users\Ayush Raj\Downloads\GET HELP\manual_preview\page_1page.png"

print("Starting Playwright for 1-Page Manual...")
with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        args=["--no-sandbox", "--disable-setuid-sandbox"]
    )
    page = browser.new_page(viewport={"width": 794, "height": 1123})
    page.goto(f"file:///{html_path.replace('\\', '/')}", wait_until="load")
    page.wait_for_timeout(1000)

    # Generate 1-page PDF
    page.pdf(
        path=pdf_1page_ws,
        format="A4",
        print_background=True,
        margin={"top": "0", "bottom": "0", "left": "0", "right": "0"}
    )
    print("PDF generated at:", pdf_1page_ws)

    # Copy to user's main PDF destinations
    shutil.copy2(pdf_1page_ws, pdf_main_ws)
    shutil.copy2(pdf_1page_ws, pdf_main_dl)
    print("Copied to Downloads folder:", pdf_main_dl)

    # Screenshot
    os.makedirs(os.path.dirname(preview_img), exist_ok=True)
    first_page = page.query_selector('.page')
    if first_page:
        first_page.screenshot(path=preview_img)
        print("Preview saved to:", preview_img)

    browser.close()

# Verify page count
with open(pdf_1page_ws, 'rb') as f:
    reader = PyPDF2.PdfReader(f)
    print(f"Total Pages in PDF: {len(reader.pages)}")

print("Done!")
