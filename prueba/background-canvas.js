(() => {
  const c = document.getElementById('bg-canvas')
  if (!c) return
  const ctx = c.getContext('2d', { alpha: false })
  let w = 0, h = 0, dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
  function resize() {
    const r = c.getBoundingClientRect()
    w = Math.floor(r.width)
    h = Math.floor(r.height)
    c.width = Math.floor(w * dpr)
    c.height = Math.floor(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  const hero = c.parentElement
  const particles = []
  const count = 320
  const magnetRadius = 140
  const ringRadius = 110
  const lerp = 0.08
  const pulseSpeed = 2.4
  const variance = 0.6
  const color = '#c89b2b'
  const bg = '#000000'
  const mouse = { x: 0, y: 0 }
  function init() {
    particles.length = 0
    const R = Math.min(w, h) * 0.45
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const r = 20 + Math.random() * R
      const x = w * 0.5 + Math.cos(a) * r
      const y = h * 0.5 + Math.sin(a) * r
      particles.push({
        x, y, vx: 0, vy: 0,
        hx: x, hy: y,
        off: (Math.random() - 0.5) * 2,
        size: 1 + Math.random() * 1.2
      })
    }
  }
  function onMove(e) {
    const r = c.getBoundingClientRect()
    mouse.x = e.clientX - r.left
    mouse.y = e.clientY - r.top
  }
  function onLeave() {
    mouse.x = w * 0.5
    mouse.y = h * 0.5
  }
  function tick(t) {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'lighter'
    const time = t * 0.001
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      const dx = p.x - mouse.x
      const dy = p.y - mouse.y
      const dist = Math.hypot(dx, dy)
      let tx = p.hx
      let ty = p.hy
      if (dist < magnetRadius) {
        const ang = Math.atan2(dy, dx)
        const wave = Math.sin(time * pulseSpeed + p.off) * 12 * variance
        const rr = ringRadius + wave
        tx = mouse.x + Math.cos(ang) * rr
        ty = mouse.y + Math.sin(ang) * rr
      }
      p.x += (tx - p.x) * lerp
      p.y += (ty - p.y) * lerp
      const s = p.size * (0.8 + Math.sin(time * pulseSpeed + p.off) * 0.2)
      ctx.beginPath()
      ctx.arc(p.x, p.y, s, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'source-over'
    requestAnimationFrame(tick)
  }
  const ro = new ResizeObserver(() => { resize(); init() })
  ro.observe(hero || c)
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('mouseleave', onLeave, { passive: true })
  resize()
  init()
  requestAnimationFrame(tick)
})()
