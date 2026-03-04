import { animate, svg, utils } from 'https://esm.sh/animejs@4?bundle'
const [$path1, $path2] = utils.$('polygon')
const hero = document.querySelector('.hero')
const blob = document.querySelector('.hero-blob')
let cx = 152, cy = 56
function animateRandomPoints() {
  utils.set($path2, { points: generatePoints() })
  animate($path1, {
    points: svg.morphTo($path2),
    ease: 'inOutSine',
    duration: 300,
    onComplete: animateRandomPoints
  })
}
if (hero) {
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width
    const ny = (e.clientY - r.top) / r.height
    const dx = (nx - .5) * 2
    const dy = (ny - .5) * 2
    cx = 152 + utils.round(dx * 12, 0)
    cy = 56 + utils.round(dy * 8, 0)
    if (blob) {
      blob.style.setProperty('--tx', `${dx * 24}px`)
      blob.style.setProperty('--ty', `${dy * 16}px`)
    }
  })
  hero.addEventListener('mouseleave', () => {
    cx = 152
    cy = 56
    if (blob) {
      blob.style.setProperty('--tx', '0px')
      blob.style.setProperty('--ty', '0px')
    }
  })
}
animateRandomPoints()
function generatePoints() {
  const total = utils.random(4, 64)
  const r1 = utils.random(4, 56)
  const r2 = 56
  const isOdd = n => n % 2
  let points = ''
  for (let i = 0, l = isOdd(total) ? total + 1 : total; i < l; i++) {
    const r = isOdd(i) ? r1 : r2
    const a = (2 * Math.PI * i / l) - Math.PI / 2
    const x = cx + utils.round(r * Math.cos(a), 0)
    const y = cy + utils.round(r * Math.sin(a), 0)
    points += `${x},${y} `
  }
  return points
}
