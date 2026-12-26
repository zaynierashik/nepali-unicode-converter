import { describe, expect, it } from 'vitest'
import { transliterate } from './transliterate'
import { parseRomanWord } from './parser'

describe('Romanized Nepali transliteration', () => {
  it('converts basic vowels and consonants', () => {
    expect(transliterate('namaste')).toBe('नमस्ते')
    expect(transliterate('k')).toBe('क')
  })

  it('handles consonant-vowel matras', () => {
    expect(parseRomanWord('mero')).toBe('मेरो')
    expect(parseRomanWord('ramro')).toBe('रम्रो')
    expect(transliterate('bihana')).toBe('बिहान')
  })

  it('handles halant and conjunct consonants', () => {
    expect(parseRomanWord('ksh')).toBe('क्ष')
    expect(parseRomanWord('tra')).toBe('त्र')
    expect(parseRomanWord('gy')).toBe('ज्ञ')
  })

  it('preserves common English words and existing Unicode', () => {
    expect(transliterate('Hello sathi')).toBe('Hello साथी')
    expect(transliterate('आज weather ramro xa')).toBe('आज weather राम्रो छ')
  })

  it('converts mixed text while preserving numbers and punctuation', () => {
    expect(transliterate('mero naam Nepal ho.')).toBe('मेरो नाम नेपाल हो.')
    expect(transliterate('Hello sathi, k xa?')).toBe('Hello साथी, के छ?')
  })

  it('preserves whitespace and line breaks', () => {
    expect(transliterate('mero\nnaam  ram')).toBe('मेरो\nनाम  रम')
  })

  it('supports partial input and personal dictionary entries', () => {
    expect(transliterate('k')).toBe('क')
    expect(transliterate('test', { personalDictionary: { test: 'परीक्षा' } })).toBe('परीक्षा')
  })
})
