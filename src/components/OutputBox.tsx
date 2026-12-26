interface OutputBoxProps {
  value: string
  onChange: (value: string) => void
  onCopy: () => void
  onDownload: () => void
  copied: boolean
}

export function OutputBox({ value, onChange, onCopy, onDownload, copied }: OutputBoxProps) {
  const characterCount = Array.from(value).length
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0

  return (
    <section className="editor-card" aria-labelledby="output-title">
      <div className="card-heading">
        <div>
          <h2 id="output-title">Nepali Unicode</h2>
        </div>
        <div className="card-actions">
          <button className="text-button" type="button" onClick={onCopy} disabled={!value}>
            <i className={copied ? 'bx bx-check' : 'bx bx-copy'} aria-hidden="true"></i>
            {copied ? 'Copied' : 'Copy Text'}
          </button>
          <button className="text-button" type="button" onClick={onDownload} disabled={!value}>
            <i className="bx bx-download" aria-hidden="true"></i>
            Download
          </button>
        </div>
      </div>
      <label className="sr-only" htmlFor="output-text">Converted Nepali Unicode text</label>
      <textarea
        id="output-text"
        className="text-area output-area font-medium"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Your Nepali Unicode text will appear here..."
      />
      <div className="card-footer">
        <span>{characterCount} characters</span>
        <span>{wordCount} words</span>
      </div>
    </section>
  )
}
