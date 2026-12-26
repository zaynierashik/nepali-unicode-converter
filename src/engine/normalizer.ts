export function normalizeRoman(text: string): string {
  return text.normalize('NFC').replace(/([aiu])\1+/gi, (match) => match)
}

export function containsDevanagari(text: string): boolean {
  return /[\u0900-\u097F]/.test(text)
}
