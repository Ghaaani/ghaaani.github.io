"""Run against a local server on port 8080. Optional argument overrides the URL."""

import os
import sys
from playwright.sync_api import sync_playwright


def click(selector):
    page.locator(selector).first.click()


def text(selector):
    return page.locator(selector).first.inner_text()


def download(selector):
    with page.expect_download() as event:
        click(selector)
    assert event.value.path().stat().st_size > 0


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 1360, "height": 910})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8080/")
    page.wait_for_function('document.querySelectorAll("article").length===7')
    assert page.evaluate(
        "Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)"
    )
    click("#next")
    assert "Course" in text("#featured")
    click("#prev")
    assert "CreatorFlow" in text("#featured")
    for i in range(7):
        click('[data-case="' + str(i) + '"]')
        assert page.locator("#detail").is_visible()
        assert page.locator("#inside a").count() == (2 if i == 6 else 3)
        page.keyboard.press("Escape")
    click('[data-group="3"]')
    assert page.locator("article").count() == 2
    click('[data-group="4"]')
    assert page.locator("article").count() == 1
    hrefs = page.eval_on_selector_all("article a", "a=>a.map(x=>x.href)")
    assert set(hrefs) == {"https://github.com/Ghaaani/siteweb-ecommerce"}
    click("#lang")
    assert "Éducation" in text("#filters")
    click('[data-group="0"]')
    click('[data-case="1"]')
    assert page.locator("#inside a").last.get_attribute("href").endswith("README.md")
    click("#close")
    page.reload()
    assert page.locator("html").get_attribute("lang") == "fr"
    page.set_viewport_size({"width": 385, "height": 840})
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert not errors, errors
    browser.close()
    print("Browser checks passed")
