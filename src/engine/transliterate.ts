import { lookupWord, createDictionary, type DictionaryMap } from './dictionary'
import { normalizeRoman, containsDevanagari } from './normalizer'
import { parseRomanWord } from './parser'

export interface TransliterationOptions {
  personalDictionary?: DictionaryMap
}

const ENGLISH_WORDS = new Set([
  'hello', 'hi', 'hey', 'weather', 'today', 'tomorrow', 'computer', 'phone',
  'the', 'and', 'or', 'but', 'with', 'for', 'from', 'to', 'of', 'in', 'on',
  'at', 'is', 'are', 'was', 'were', 'be', 'been', 'will', 'can', 'do',
  'please', 'thank', 'thanks', 'good', 'morning', 'evening', 'night',
])

export function transliterate(
  input: string,
  options: TransliterationOptions = {},
): string {
  if (!input) return ''

  const normalized = normalizeRoman(input).normalize('NFC')
  const dictionary = createDictionary(options.personalDictionary)
  const tokens = normalized.match(/[^A-Za-z\u0900-\u097F]+|[A-Za-z]+|[\u0900-\u097F]+/g) ?? []
  const output: string[] = []

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i]

    if (containsDevanagari(token) || /^\d+$/.test(token)) {
      output.push(token)
      continue
    }

    if (/^[A-Za-z]+$/.test(token)) {
      const lower = token.toLowerCase()
      const dictionaryResult = lookupWord(lower, dictionary)

      if (dictionaryResult) {
        output.push(dictionaryResult)
        continue
      }

      if (lower === 'k') {
        const nextIndex = i + 1
        const nextToken = nextIndex < tokens.length ? tokens[nextIndex] : ''
        const separator = nextToken === ' ' ? tokens[nextIndex + 1] : ''
        const candidate = separator
          ? separator.toLowerCase()
          : nextToken.toLowerCase()
        if (candidate === 'xa' || candidate === 'cha' || candidate === 'chha') {
          output.push('के')
          continue
        }
      }

      if (ENGLISH_WORDS.has(lower)) {
        output.push(token)
        continue
      }

      output.push(parseRomanWord(token))
      continue
    }

    output.push(token)
  }

  return output.join('')
}
