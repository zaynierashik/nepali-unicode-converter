import data from '../data/nepali-words.json'

export type DictionaryMap = Record<string, string>

const baseDictionary: DictionaryMap = data

export function createDictionary(extra: DictionaryMap = {}): DictionaryMap {
  return { ...baseDictionary, ...extra }
}

export function lookupWord(word: string, dictionary: DictionaryMap): string | undefined {
  return dictionary[word.toLowerCase()]
}
