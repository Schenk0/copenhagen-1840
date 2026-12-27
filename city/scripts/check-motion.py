"""Measure frames actually drawn during a sprint. Run on a quiet machine with
hardware WebGL 2, Playwright and its Chromium browser installed. A software GPU
is not representative. Compare the same route, resolution and device.
"""
import sys
from pathlib import Path
from statistics import median, quantiles
from playwright.sync_api import sync_playwright


# A draw of the fullscreen triangle distinguishes rendered frames from browser
# callbacks where the GPU is still busy. Exclude the initial shader warmup.
sprint = """
async () => {
    const proto = WebGL2RenderingContext.prototype
    const draw = proto.drawArrays
    let fresh = false
    proto.drawArrays = function(mode, first, count) {
        if (count === 3) fresh = true
        draw.call(this, mode, first, count)
    }
    const next = () => new Promise(resolve => requestAnimationFrame(resolve))
    const times = []
    const start = performance.now()
    while (times.length < 350 && performance.now() - start < 60000) {
        await next()
        if (!fresh) continue
        times.push(performance.now())
        fresh = false
    }
    proto.drawArrays = draw
    return times.slice(25)
}
"""


def measure(page, turn=False):
    if not turn:
        page.keyboard.press("r")
        page.keyboard.press("g")
    key = "ArrowRight" if turn else "Shift"
    page.keyboard.down(key)
    # Include the first turn and any initial uploads before the two sprints.
    times = page.evaluate(sprint.replace("slice(25)", "slice(1)") if turn else sprint)
    page.keyboard.up(key)
    assert len(times) == (349 if turn else 325), "The renderer did not finish."
    frames = [b - a for a, b in zip(times, times[1:])]
    p = quantiles(frames, n=100, method="inclusive")
    # Flag long, irregular pauses separately from a low but steady frame rate.
    spikes = sum(ms >= max(90, 2.15 * median(frames)) for ms in frames)
    print(f"Median {median(frames):.1f} ms, p95 {p[94]:.1f} ms, "
          f"p99 {p[98]:.1f} ms, worst {max(frames):.1f} ms, {spikes} stalls")
    return spikes


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=[
            "--enable-gpu", "--ignore-gpu-blocklist", "--use-gl=angle",
            "--use-angle=gl-egl", "--ozone-platform=headless",
        ])
        url = sys.argv[1] if len(sys.argv) > 1 else Path("dist/Copenhagen-1840.html").resolve().as_uri()
        page = browser.new_page(viewport={"width": 960, "height": 540}, offline=url.startswith("file:"))
        page.goto(url, timeout=120000)
        page.locator("#load").wait_for(state="hidden", timeout=90000)
        print("First turn, then two market sprints")
        turn = measure(page, turn=True)
        results = [measure(page) for _ in range(2)]
        browser.close()
        if turn > 4 or min(results) > 4:
            raise SystemExit("Repeated stalls while crossing the market.")
