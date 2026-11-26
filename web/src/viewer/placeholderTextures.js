import * as THREE from 'three'

function makeLabelTexture(label, width, height, { bg, fg, vertical = false }) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = bg
  ctx.fillRect(0, 0, width, height)

  const line = Math.max(4, Math.round(Math.min(width, height) * 0.03))
  ctx.strokeStyle = fg
  ctx.lineWidth = line
  ctx.strokeRect(line / 2, line / 2, width - line, height - line)

  ctx.fillStyle = fg
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  if (vertical) {
    ctx.save()
    ctx.translate(width / 2, height / 2)
    ctx.rotate(Math.PI / 2)
    ctx.font = `bold ${Math.round(width * 0.5)}px system-ui, sans-serif`
    ctx.fillText(label, 0, 0)
    ctx.restore()
  } else {
    ctx.font = `bold ${Math.round(width * 0.14)}px system-ui, sans-serif`
    ctx.fillText(label, width / 2, height / 2)
    ctx.font = `${Math.round(width * 0.06)}px system-ui, sans-serif`
    ctx.fillText('▲ TOP', width / 2, height * 0.08)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export function makePlaceholderTextures(template) {
  const faceW = 1024
  const faceH = Math.round((faceW * template.heightMm) / template.widthMm)
  const spineW = Math.max(64, Math.round((faceW * template.depthMm) / template.widthMm))

  return {
    front: makeLabelTexture('FRONT', faceW, faceH, { bg: '#2546c8', fg: '#ffffff' }),
    back: makeLabelTexture('BACK', faceW, faceH, { bg: '#c83d25', fg: '#ffffff' }),
    spine: makeLabelTexture('SPINE', spineW, faceH, { bg: '#e8e8e8', fg: '#111111', vertical: true }),
  }
}
