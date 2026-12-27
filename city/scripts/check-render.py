"""Open the built game and check the WebGL 2 minimum fragment texture budget.

Requires Playwright for Python with its Chromium browser installed.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

# Exercise real linked programs. Three.js adds lighting, reflections and
# shadow maps on top of the samplers listed in each material.
sampler_probe = """
const gl = WebGL2RenderingContext.prototype
const link = gl.linkProgram
window.budgets = []
gl.linkProgram = function (program) {
  link.call(this, program)
  // The driver can reject a distant material before its district is drawn.
  // Three normally reports this only on the first frame that uses it.
  if (!this.getProgramParameter(program, this.LINK_STATUS)) {
    const errors = this.getAttachedShaders(program).map(s => this.getShaderInfoLog(s))
    console.error([this.getProgramInfoLog(program), ...errors].join('\\n').slice(0, 1200))
    return
  }
  const fragment = this.getAttachedShaders(program).find(s =>
    this.getShaderParameter(s, this.SHADER_TYPE) === this.FRAGMENT_SHADER)
  const source = this.getShaderSource(fragment)
  const samplers = [this.SAMPLER_CUBE, this.SAMPLER_2D, this.SAMPLER_3D,
    this.SAMPLER_2D_ARRAY, this.SAMPLER_2D_SHADOW, this.SAMPLER_CUBE_SHADOW]
  let count = 0
  const names = []
  for (let i = 0; i < this.getProgramParameter(program, this.ACTIVE_UNIFORMS); i++) {
    const uniform = this.getActiveUniform(program, i)
    const name = uniform.name.split('[')[0]
    if (samplers.includes(uniform.type) && source.includes(name)) {
      count += uniform.size
      names.push(name)
    }
  }
  window.budgets.push({count, names})
}
"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width': 960, 'height': 540}, offline=True)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda message: errors.append(message.text) if message.type == 'error' else None)
    page.add_init_script(sampler_probe)
    page.goto((Path(__file__).parents[1] / 'dist/Copenhagen-1840.html').resolve().as_uri(), timeout=120000)
    page.locator('#load').wait_for(state='hidden', timeout=90000)
    programs = page.evaluate('window.budgets')
    browser.close()
    assert not errors, errors[:2]
    paving = [p for p in programs if 'roadMask' in p['names']]
    assert paving, 'The street material never rendered.'
    print('Paving uses', max(p['count'] for p in paving), 'fragment texture units.')
    assert all(p['count'] <= 16 for p in programs), [p for p in programs if p['count'] > 16]
