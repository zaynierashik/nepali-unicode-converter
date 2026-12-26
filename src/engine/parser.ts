import { CONSONANTS, CONSONANT_KEYS } from './consonants'
import { VOWELS } from './vowels'

const VOWEL_KEYS = ['aa', 'ai', 'au', 'ii', 'uu', 'i', 'u', 'e', 'o', 'a', 'am', 'ah']

function readKey(text: string, index: number, keys: string[]): string | undefined {
  for (const key of keys) {
    if (text.slice(index, index + key.length) === key) return key
  }
  for (const key of keys) {
    if (key !== key.toLowerCase()) continue
    if (text.slice(index, index + key.length).toLowerCase() === key) return key
  }
  return undefined
}

export function parseRomanWord(word: string): string {
  let index = 0
  let output = ''

  while (index < word.length) {
    const consonantKey = readKey(word, index, CONSONANT_KEYS)
    if (consonantKey) {
      const nextIndex = index + consonantKey.length
      const vowelKey = readKey(word, nextIndex, VOWEL_KEYS)
      const consonant = CONSONANTS[consonantKey]

      if (vowelKey) {
        output += consonant + VOWELS[vowelKey].matra
        index = nextIndex + vowelKey.length
      } else {
        const nextConsonant = readKey(word, nextIndex, CONSONANT_KEYS)
        output += nextIndex < word.length && nextConsonant
          ? `${consonant}्`
          : consonant
        index = nextIndex
      }
      continue
    }

    const vowelKey = readKey(word, index, VOWEL_KEYS)
    if (vowelKey) {
      output += VOWELS[vowelKey].independent
      index += vowelKey.length
      continue
    }

    output += word[index]
    index += 1
  }

  return output
}
