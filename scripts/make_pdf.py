import os
import shutil
from playwright.sync_api import sync_playwright

html_path = r"c:\Users\Ayush Raj\Downloads\GET HELP\user_manual.html"
pdf_madad_workspace = r"c:\Users\Ayush Raj\Downloads\GET HELP\MADAD_User_Manual.pdf"
pdf_madad_downloads = r"c:\Users\Ayush Raj\Downloads\MADAD_User_Manual.pdf"
pdf_legacy_workspace = r"c:\Users\Ayush Raj\Downloads\GET HELP\GET_HELP_User_Manual.pdf"
pdf_legacy_downloads = r"c:\Users\Ayush Raj\Downloads\GET_HELP_User_Manual.pdf"
preview_dir = r"c:\Users\Ayush Raj\Downloads\GET HELP\manual_preview"

print("Starting playwright...")
with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        args=["--no-sandbox", "--disable-setuid-sandbox"]
    )
    page = browser.new_page(viewport={"width": 794, "height": 1123})
    page.goto(f"file:///{html_path.replace('\\', '/')}", wait_until="load")
    page.wait_for_timeout(1000)

    # Generate PDF
    page.pdf(
        path=pdf_madad_workspace,
        format="A4",
        print_background=True,
        margin={"top": "0", "bottom": "0", "left": "0", "right": "0"}
    )
    print("PDF saved to workspace:", pdf_madad_workspace)

    # Copy to user Downloads folder
    shutil.copy2(pdf_madad_workspace, pdf_madad_downloads)
    print("PDF saved to Downloads folder:", pdf_madad_downloads)

    # Legacy copy sync
    shutil.copy2(pdf_madad_workspace, pdf_legacy_workspace)
    shutil.copy2(pdf_madad_workspace, pdf_legacy_downloads)

    # Update preview screenshot of page 1 & page 2
    os.makedirs(preview_dir, exist_ok=True)
    pages = page.query_selector_all('.page')
    if len(pages) > 0:
        pages[0].screenshot(path=os.path.join(preview_dir, "page_1.png"))
        print("Updated page_1.png preview")
    if len(pages) > 1:
        pages[1].screenshot(path=os.path.join(preview_dir, "page_2.png"))
        print("Updated page_2.png preview")

    browser.close()

print("Complete!")
