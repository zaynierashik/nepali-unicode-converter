export function getSuggestions(word: string): string[] {
  const normalized = word.toLowerCase()
  const suggestions = new Set<string>()

  if (/^[kmptbdngsjrlyhvw]/.test(normalized)) {
    suggestions.add(normalized)
  }

  if (normalized === 'k xa') {
    suggestions.add('के छ')
  }

  return [...suggestions]
}
