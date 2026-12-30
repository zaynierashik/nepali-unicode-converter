interface InputBoxProps {
  value: string
  onChange: (value: string) => void
  onClear: () => void
  onPaste: () => void
}

export function InputBox({ value, onChange, onClear, onPaste }: InputBoxProps) {
  return (
    <section className="editor-card" aria-labelledby="input-title">
      <div className="card-heading">
        <div>
          <h2 id="input-title" className="uppercase">Type Romanized Nepali</h2>
        </div>
        <div className="card-actions">
          <button className="icon-button" type="button" onClick={onPaste} aria-label="Paste from clipboard" title="Paste">
            <i className="bx bx-paste" aria-hidden="true"></i>
          </button>
          <button className="icon-button trash-button" type="button" onClick={onClear} disabled={!value} aria-label="Clear input" title="Clear input">
            <i className="bx bx-trash" aria-hidden="true"></i>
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
    </section>
  )
}