import { useEffect, useMemo, useState } from 'react'
import { transliterate } from '../engine/transliterate'
import type { DictionaryMap } from '../engine/dictionary'

const PERSONAL_DICTIONARY_KEY = 'nepali-unicode-personal-dictionary'

export function useConverter(input: string) {
  const [personalDictionary, setPersonalDictionary] = useState<DictionaryMap>(() => {
    try {
      return JSON.parse(localStorage.getItem(PERSONAL_DICTIONARY_KEY) ?? '{}') as DictionaryMap
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem(PERSONAL_DICTIONARY_KEY, JSON.stringify(personalDictionary))
  }, [personalDictionary])

  const converted = useMemo(
    () => transliterate(input, { personalDictionary }),
    [input, personalDictionary],
  )

  const addWord = (roman: string, unicode: string) => {
    const key = roman.trim().toLowerCase()
    if (!key || !unicode.trim()) return
    setPersonalDictionary((current) => ({ ...current, [key]: unicode.trim() }))
  }

  const removeWord = (roman: string) => {
    setPersonalDictionary((current) => {
      const next = { ...current }
      delete next[roman.toLowerCase()]
      return next
    })
  }

  return { converted, personalDictionary, addWord, removeWord }
}
