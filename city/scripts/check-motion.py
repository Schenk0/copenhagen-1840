"""Measure frames actually drawn during a sprint. Run on a quiet machine with
hardware WebGL 2, Playwright and its Chromium browser installed. A software GPU
is not representative. Compare the same route, resolution and device.
"""
import argparse
from pathlib import Path
from statistics import median, quantiles
from playwright.sync_api import sync_playwright


# A draw of the fullscreen triangle distinguishes rendered frames from browser
# callbacks where the GPU is still busy. Exclude the initial shader warmup.
sprint = """
async (duration = 0) => {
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
    while (duration ? performance.now() - start < duration : times.length < 350 && performance.now() - start < 60000) {
        await next()
        if (!fresh) continue
        times.push(performance.now())
        fresh = false
    }
    proto.drawArrays = draw
    return times.slice(25)
}
"""


def measure(page, turn=False, route=False):
    if not turn:
        page.keyboard.press("r")
        page.keyboard.press("g")
    key = "ArrowRight" if turn else "Shift"
    page.keyboard.down(key)
    # Include the first turn and any initial uploads before the two sprints.
    script = sprint.replace("slice(25)", "slice(1)") if turn or route else sprint
    # A fixed frame count can end in the market before any new materials
    # behind the first bend come into view. Run by elapsed time on the route.
    try:
        times = page.evaluate(script, 65000 if route else 0)
    finally:
        page.keyboard.up(key)
    if route:
        assert len(times) > 2 and times[-1] - times[0] > 64000, "The renderer stopped."
    else:
        assert len(times) == (349 if turn else 325), "The renderer did not finish."
    frames = [b - a for a, b in zip(times, times[1:])]
    p = quantiles(frames, n=100, method="inclusive")
    # Flag long, irregular pauses separately from a low but steady frame rate.
    spikes = sum(ms >= max(90, 2.15 * median(frames)) for ms in frames)
    print(f"Median {median(frames):.1f} ms, p95 {p[94]:.1f} ms, "
          f"p99 {p[98]:.1f} ms, worst {max(frames):.1f} ms, {spikes} stalls")
    return spikes


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", nargs="?", default=Path("dist/Copenhagen-1840.html").resolve().as_uri())
    parser.add_argument("--route", action="store_true", help="Run through Løvstræde with sound at 1920 × 1080")
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=[
            "--enable-gpu", "--ignore-gpu-blocklist", "--use-gl=angle",
            "--use-angle=gl-egl", "--ozone-platform=headless",
        ])
        scale = 2 if args.route else 1
        page = browser.new_page(viewport={"width": 960 * scale, "height": 540 * scale}, offline=args.url.startswith("file:"))
        page.goto(args.url if '#' in args.url else args.url+'#walk=market-morning', timeout=120000)
        page.locator("#load").wait_for(state="hidden", timeout=90000)
        if args.route:
            print("Market morning, 65 seconds with sound")
            page.keyboard.press("f")
            stalls = measure(page, route=True)
            browser.close()
            if stalls:
                raise SystemExit("Stalls on the market route.")
            raise SystemExit(0)
        print("First turn, then two market sprints")
        turn = measure(page, turn=True)
        results = [measure(page) for _ in range(2)]
        browser.close()
        if turn > 4 or min(results) > 4:
            raise SystemExit("Repeated stalls while crossing the market.")
