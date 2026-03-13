function normalizeHex(hexColor) {
  const sanitizedColor = hexColor.replace('#', '').trim()

  if (sanitizedColor.length === 3) {
    return sanitizedColor
      .split('')
      .map((character) => character.repeat(2))
      .join('')
  }

  return sanitizedColor.slice(0, 6)
}

function hexToRgb(hexColor) {
  const normalizedColor = normalizeHex(hexColor)

  return {
    r: Number.parseInt(normalizedColor.slice(0, 2), 16),
    g: Number.parseInt(normalizedColor.slice(2, 4), 16),
    b: Number.parseInt(normalizedColor.slice(4, 6), 16),
  }
}

export function hexToRgba(hexColor, alpha) {
  const { b, g, r } = hexToRgb(hexColor)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function getContrastingTextColor(hexColor) {
  const { b, g, r } = hexToRgb(hexColor)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000

  return brightness > 160 ? '#172033' : '#f8fafc'
}
