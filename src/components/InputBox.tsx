interface InputBoxProps {
  value: string
  onChange: (value: string) => void
  onClear: () => void
  onPaste: () => void
}

export function InputBox({ value, onChange, onClear, onPaste }: InputBoxProps) {
  const characterCount = Array.from(value).length
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0

  return (
    <section className="editor-card" aria-labelledby="input-title">
      <div className="card-heading">
        <div>
          <h2 id="input-title">Type Romanized Nepali</h2>
        </div>
        <div className="card-actions">
          <button className="text-button" type="button" onClick={onPaste}>
            <i className="bx bx-paste" aria-hidden="true"></i>
            Paste
          </button>
          <button className="text-button" type="button" onClick={onClear} disabled={!value}>
            <i className="bx bx-trash" aria-hidden="true"></i>
            Clear
          </button>
        </div>
      </div>
      <label className="sr-only" htmlFor="input-text">Enter Romanized Nepali, Nepali Unicode, or English</label>
      <textarea
        id="input-text"
        className="text-area input-area"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Type here... e.g. mero naam ram ho"
        spellCheck={false}
      />
      <div className="card-footer">
        <span>{characterCount} characters</span>
        <span>{wordCount} words</span>
      </div>
    </section>
  )
}
