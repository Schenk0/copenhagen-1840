type Drag = { id: number; x: number; y: number }

export function bindLook(
  canvas: HTMLCanvasElement,
  el: (id: string) => HTMLElement,
  turn: (dx: number, dy: number) => void,
  clearMovement: () => void,
) {
  const atlas = el('atlas'), note = el('note'), hud = el('hud'), hint = el('look')
  const locked = () => document.pointerLockElement === canvas
  const paper = el('gazette') as HTMLDialogElement
  const reading = () => paper.open || !atlas.hidden || (!hud.hidden && !note.hidden)
  const supported = typeof canvas.requestPointerLock === 'function'
  let drag: Drag | undefined
  let firstWalk = true, pending = false, resume = false

  function failed() {
    pending = false
    hint.innerHTML = '<b>Drag</b> Look'
  }
  function capture() {
    if (!supported || locked() || pending || document.hidden || reading()) return
    firstWalk = false
    pending = true
    try {
      // Older browsers only signal success or failure through document events.
      canvas.requestPointerLock()?.catch(failed)
    } catch {
      failed()
    }
  }
  function release() {
    const held = locked() || pending
    resume = pending = false
    drag = undefined
    if (locked()) document.exitPointerLock()
    clearMovement()
    return held
  }
  if (!supported) failed()
  document.addEventListener('pointerlockerror', failed)
  document.addEventListener('pointerlockchange', () => {
    if (locked()) {
      // The map may have opened, or the tab lost focus, during the request.
      if (!pending || reading() || document.hidden) {
        document.exitPointerLock()
        return
      }
      pending = false
      drag = undefined
      hint.innerHTML = '<b>Esc</b> Cursor'
    } else {
      // Browsers can consume Escape before the game sees a keydown.
      hint.innerHTML = '<b>Click</b> Look'
      clearMovement()
    }
  })

  // The atlas can close via a destination, its controls or a keyboard shortcut.
  // Restore capture only if it was active before the player opened a panel.
  const panels = new MutationObserver(() => {
    if (reading()) {
      if (locked() || pending) resume = release()
    } else if (resume) {
      resume = false
      capture()
    }
  })
  for (const panel of [atlas, hud, note, paper]) panels.observe(panel, { attributes: true, attributeFilter: ['hidden', 'open'] })
  addEventListener('blur', release)
  document.addEventListener('visibilitychange', () => { if (document.hidden) release() })
  canvas.oncontextmenu = e => { if (locked()) e.preventDefault() }
  canvas.onmousemove = e => {
    if (locked() && (e.movementX || e.movementY)) turn(e.movementX * .0025, e.movementY * .0025)
  }
  canvas.onpointerdown = e => {
    if (locked() || e.button !== 0) return
    // Keep a drag available for touch, pens and denied pointer-lock requests.
    canvas.setPointerCapture(e.pointerId)
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY }
    if (e.pointerType === 'mouse') {
      if (!note.hidden && !hud.hidden) note.hidden = true
      capture()
    }
  }
  canvas.onpointermove = e => {
    if (locked() || !drag || drag.id !== e.pointerId) return
    const scale = e.pointerType === 'touch' ? .006 : .0042
    turn((e.clientX - drag.x) * scale, (e.clientY - drag.y) * scale)
    drag.x = e.clientX
    drag.y = e.clientY
  }
  canvas.onlostpointercapture = e => {
    if (drag?.id === e.pointerId) drag = undefined
  }
  return {
    release,
    walk() {
      if (firstWalk && !matchMedia('(pointer: coarse)').matches) capture()
    },
  }
}
