import { useState, type FormEvent } from 'react'

interface PersonalDictionaryProps {
  open: boolean
  entries: Record<string, string>
  onClose: () => void
  onAdd: (roman: string, unicode: string) => void
  onRemove: (roman: string) => void
}

export function PersonalDictionary({ open, entries, onClose, onAdd, onRemove }: PersonalDictionaryProps) {
  const [roman, setRoman] = useState('')
  const [unicode, setUnicode] = useState('')
  if (!open) return null

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onAdd(roman, unicode)
    setRoman('')
    setUnicode('')
  }

  return (
    <div className="settings-backdrop" role="presentation" onMouseDown={onClose}>
      <aside className="settings-panel" role="dialog" aria-modal="true" aria-labelledby="dictionary-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="settings-heading">
          <div>
            <h2 id="dictionary-title">Personal Dictionary</h2>
            <p>Add preferred Roman to Nepali words.</p>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close settings">
            <i className="bx bx-x" aria-hidden="true"></i>
          </button>
        </div>
        <form className="dictionary-form" onSubmit={submit}>
          <label>
            Roman word
            <input value={roman} onChange={(event) => setRoman(event.target.value)} placeholder="example" />
          </label>
          <label>
            Nepali Unicode
            <input value={unicode} onChange={(event) => setUnicode(event.target.value)} placeholder="उदाहरण" />
          </label>
          <button className="primary-button" type="submit" disabled={!roman.trim() || !unicode.trim()}>
            <i className="bx bx-plus" aria-hidden="true"></i>
            Add word
          </button>
        </form>
        <div className="dictionary-list">
          {Object.keys(entries).length === 0 ? (
            <p className="empty-dictionary">No personal words yet.</p>
          ) : Object.entries(entries).map(([key, value]) => (
            <div className="dictionary-entry" key={key}>
              <span><strong>{key}</strong> <i className="bx bx-right-arrow-alt" aria-hidden="true"></i> {value}</span>
              <button className="icon-button small" type="button" onClick={() => onRemove(key)} aria-label={`Remove ${key}`}>
                <i className="bx bx-trash" aria-hidden="true"></i>
              </button>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}
