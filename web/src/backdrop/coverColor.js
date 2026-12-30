const found = new Map()

function toHsl(r, g, b) {
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const spread = max - min
  const light = (max + min) / 2
  if (!spread) return [0, 0, light]
  const hue = max === r ? ((g - b) / spread) % 6 : max === g ? (b - r) / spread + 2 : (r - g) / spread + 4
  return [(hue * 60 + 360) % 360, spread / (1 - Math.abs(2 * light - 1)), light]
}

function fromHsl(hue, full, light) {
  const reach = full * Math.min(light, 1 - light)
  return [0, 8, 4].map((step) => {
    const k = (step + hue / 30) % 12
    return light - reach * Math.max(-1, Math.min(k - 3, 9 - k, 1))
  })
}

function measure(image) {
  const canvas = document.createElement('canvas')
  canvas.width = 40
  canvas.height = 56
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(image, 0, 0, 40, 56)
  const { data } = ctx.getImageData(0, 0, 40, 56)
  const bins = Array.from({ length: 24 }, () => ({ weight: 0, x: 0, y: 0, full: 0 }))
  let total = 0
  for (let i = 0; i < data.length; i += 4) {
    const [hue, full, light] = toHsl(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255)
    const vivid = full * (1 - Math.abs(2 * light - 1))
    total += 1
    if (vivid < 0.12) continue
    const bin = bins[Math.floor(hue / 15) % 24]
    const angle = (hue * Math.PI) / 180
    bin.weight += vivid
    bin.x += Math.cos(angle) * vivid
    bin.y += Math.sin(angle) * vivid
    bin.full += full * vivid
  }
  const best = bins.reduce((a, b) => (b.weight > a.weight ? b : a))
  if (best.weight / total < 0.012) return fromHsl(222, 0.1, 0.36)
  const hue = ((Math.atan2(best.y, best.x) * 180) / Math.PI + 360) % 360
  const yellow = Math.max(0, 1 - Math.abs(hue - 52) / 22)
  const full = Math.min(0.9, Math.max(0.62, best.full / best.weight))
  return fromHsl(hue - yellow * 9, full + yellow * (1 - full), 0.295 + yellow * 0.045)
}

export function coverColor(src) {
  if (!found.has(src)) {
    found.set(
      src,
      new Promise((resolve) => {
        const image = new Image()
        image.onload = () => resolve(measure(image))
        image.onerror = () => resolve([0.22, 0.25, 0.4])
        image.src = src
      }),
    )
  }
  return found.get(src)
}
