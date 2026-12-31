"""Verify mouse capture, real camera movement and menu transitions in a desktop browser."""
from pathlib import Path

from playwright.sync_api import sync_playwright


def check(page):
    def captured(yes):
        page.wait_for_function(
            "yes => (document.pointerLockElement === document.getElementById('world')) === yes",
            arg=yes, timeout=5000,
        )
        page.evaluate('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
        assert page.evaluate('document.pointerLockElement === document.getElementById("world")') == yes

    press = page.keyboard.press
    press("w")
    captured(True)
    press("r")
    # Read the heading actually used by the compass, without a test API in the game.
    page.evaluate("""() => {
        const compass = document.getElementById('mini').getContext('2d')
        const rotate = compass.rotate
        compass.rotate = function (heading) {
            window.heading = heading
            rotate.call(this, heading)
        }
    }""")
    page.wait_for_function("Number.isFinite(window.heading)")
    before = page.evaluate("window.heading")
    page.mouse.move(180, 260)
    page.mouse.move(650, 260)
    page.wait_for_function("a => Math.abs(window.heading - a) > .3", arg=before, timeout=5000)
    page.evaluate("delete document.getElementById('mini').getContext('2d').rotate")

    press("m")
    captured(False)
    page.locator("#query").fill("wasd")
    page.locator("#close").click()
    captured(True)
    press("i")
    captured(False)
    page.locator("#info").click()
    captured(True)

    def visit(name):
        press("m")
        page.locator("#places").click()
        page.locator("#query").fill(name)
        page.get_by_role("button", name=name, exact=True).first.click()
        captured(True)

    # The optical view still steers the camera. The map and paper need a cursor.
    visit("Kikkerten i Silkegade")
    assert page.url.endswith("#place=kikkerten-i-silkegade")
    page.locator("#boat", has_text="Look through telescope").wait_for()
    press("e")
    page.locator("#lens").wait_for()
    captured(True)
    page.mouse.wheel(0, -420)
    press("m")
    page.locator("#lens").wait_for(state="hidden")
    captured(False)
    page.locator("#close").click()
    captured(True)

    visit("Daguerreotypiet")
    page.locator("#boat", has_text="Use the camera").wait_for()
    press("e")
    captured(True)
    page.locator("#darkcloth[data-step=glass]").wait_for()
    press("Space")
    page.locator("#darkcloth[data-step=exposing]").wait_for()
    page.locator("#darkcloth[data-step=silver]").wait_for(timeout=20000)
    with page.expect_download() as save:
        press("p")
    assert save.value.suggested_filename == "Kongens-Nytorv-1840.png"
    assert save.value.failure() is None
    page.locator("#darkcloth[data-step=silver]").wait_for()
    press("e")
    page.locator("#lens").wait_for(state="hidden")
    # The download panel can take focus in Opera, even when the page
    # still reports hasFocus(). Return to the game tab before the click.
    if not page.evaluate("!!document.pointerLockElement"):
        page.bring_to_front()
        page.locator("#world").click(position={"x": 580, "y": 400})
    captured(True)

    visit("Cameraet paa Torvet")
    page.locator("#boat", has_text="Use the camera").wait_for()
    press("e")
    page.locator("#darkcloth[data-step=glass]").wait_for()
    press("Space")
    page.locator("#darkcloth[data-step=silver]").wait_for(timeout=20000)
    press("c")
    page.wait_for_function("document.querySelector('#archival img')?.naturalWidth > 300")
    captured(True)
    page.keyboard.down("ArrowLeft")
    try:
        page.wait_for_function("parseFloat(document.querySelector('#comparison').style.getPropertyValue('--split')) < 48")
    finally:
        page.keyboard.up("ArrowLeft")
    press("c")
    page.locator("#comparison").wait_for(state="hidden")
    press("e")
    page.locator("#lens").wait_for(state="hidden")
    captured(True)

    visit("Onsdagens Avis")
    press("e")
    captured(False)
    page.wait_for_function("document.querySelector('#impression').naturalWidth === 2250")
    page.locator("#read-line").click()
    page.wait_for_function("""() => {
        const stage = document.querySelector('#news-stage')
        return stage.scrollWidth > stage.clientWidth * 1.5
    }""")
    press("ArrowRight")
    page.wait_for_function("document.querySelector('#page-count').textContent === 'Page 2 of 6'")
    page.locator("#news-walks").click()
    assert page.locator("#notice-route").inner_text() == "Two missing shoes"
    page.locator("#whole-page").click()
    page.locator("#news-stage").wait_for()
    press("ArrowLeft")
    press("ArrowLeft")
    page.locator("#news-walks").click()
    assert page.locator("#notice-route").inner_text() == "A one-horse wagon"
    press("ArrowRight")
    assert page.locator("#notice-route").inner_text() == "The chestnut mare"
    page.locator("#whole-page").click()
    page.locator("#all-sales").click()
    captured(False)
    assert page.locator("#list .selected").get_attribute("aria-label") == "Three notices"
    page.get_by_role("button", name="Hvide Svane", exact=True).first.click()
    assert page.url.endswith("#walk=three-notices/5")
    page.wait_for_function("document.querySelector('#place').innerText === 'Hvide Svane'")
    captured(True)

    visit("Adresseavisen")
    page.locator("#boat", has_text="Read the paper").wait_for()
    press("e")
    captured(False)
    page.wait_for_function("document.querySelector('#gazette img').naturalWidth > 300")
    press("Escape")
    captured(True)
    press("e")
    captured(False)
    press("ArrowRight")
    assert page.locator("#notice-route").inner_text() == "The green parasol"
    page.locator("#later").click()
    assert page.locator("#notice-route").inner_text() == "The blue sewing bag"
    page.wait_for_function("document.querySelector('#gazette img').naturalWidth === 951")
    captured(False)
    press("ArrowRight")
    assert page.locator("#notice-route").inner_text() == "A purse and a boy’s cap"
    page.wait_for_function("document.querySelector('#gazette img').naturalWidth === 938")
    press("ArrowRight")
    page.locator("#trace").click()
    captured(False)
    assert page.locator("#list .selected").get_attribute("aria-label") == "Two missing shoes"
    page.locator("#close").click()
    captured(True)
    press("Escape")
    captured(False)
    press("w")
    page.locator("#map").click()
    page.locator("#close").click()
    captured(False)
    page.mouse.click(410, 320)
    captured(True)
    press("Escape")
    captured(False)


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=[
            "--enable-gpu", "--ignore-gpu-blocklist", "--use-gl=angle",
            "--use-angle=gl-egl", "--ozone-platform=headless",
        ])
        page = browser.new_page(viewport={"width": 1080, "height": 640}, offline=True)
        page.goto(Path("dist/Copenhagen-1840.html").resolve().as_uri()+'#walk=market-morning', timeout=120000)
        page.locator("#load").wait_for(state="hidden", timeout=90000)
        check(page)
        browser.close()
