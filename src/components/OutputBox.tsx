interface OutputBoxProps {
  value: string
  onChange: (value: string) => void
  onCopy: () => void
  onDownload: () => void
  copied: boolean
}

export function OutputBox({ value, onChange, onCopy, onDownload, copied }: OutputBoxProps) {
  return (
    <section className="editor-card" aria-labelledby="output-title">
      <div className="card-heading">
        <div>
          <h2 id="output-title" className="uppercase">Nepali Unicode</h2>
        </div>
        <div className="card-actions">
          <button
            className="icon-button"
            type="button"
            onClick={onCopy}
            disabled={!value}
            aria-label={copied ? 'Copied to clipboard' : 'Copy text'}
            title={copied ? 'Copied' : 'Copy text'}
          >
            <i className={copied ? 'bx bx-check' : 'bx bx-copy'} aria-hidden="true"></i>
          </button>
          <button className="icon-button" type="button" onClick={onDownload} disabled={!value} aria-label="Download text" title="Download">
            <i className="bx bx-download" aria-hidden="true"></i>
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
        readOnly
      />
    </section>
  )
}