import { animate, svg, stagger } from 'https://esm.sh/animejs@4?bundle'
const targets = document.querySelectorAll('h1, h2, h3')
targets.forEach(h => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  s.setAttribute('class', 'heading-line')
  s.setAttribute('viewBox', '0 0 100 12')
  s.setAttribute('aria-hidden', 'true')
  s.setAttribute('focusable', 'false')
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  p.setAttribute('d', 'M0 6 H100')
  p.setAttribute('fill', 'none')
  p.setAttribute('stroke', 'currentColor')
  p.setAttribute('stroke-width', '2')
  p.setAttribute('stroke-linecap', 'round')
  s.appendChild(p)
  h.insertAdjacentElement('afterend', s)
})
const drawables = svg.createDrawable('.heading-line path')
animate(drawables, {
  draw: ['0 0', '0 1', '1 1'],
  ease: 'inOutQuad',
  duration: 2000,
  delay: stagger(100),
  loop: true
})
