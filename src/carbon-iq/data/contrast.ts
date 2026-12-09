/** WCAG 2.x contrast, used by the Carbon IQ demo to report real ratios. */

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const ch = (c: number) => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 }
const lum = (hex: string) => { const [r, g, b] = rgb(hex).map(ch); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
/** WCAG 2.x contrast ratio. */
export const contrast = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
/** Rounds down so a ratio is never overstated into a pass. */
export const ratio = (a: string, b: string) => `${(Math.floor(contrast(a, b) * 100) / 100).toFixed(2)}:1`
