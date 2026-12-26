import { useEffect, useState } from 'react'
import 'boxicons/css/boxicons.min.css'
import './App.css'
import { Header } from './components/Header'
import { InputBox } from './components/InputBox'
import { OutputBox } from './components/OutputBox'
import { Footer } from './components/Footer'
import { PersonalDictionary } from './components/PersonalDictionary'
import { useTheme } from './hooks/useTheme'
import { useConverter } from './hooks/useConverter'
import { copyText, readClipboardText } from './utils/clipboard'
import { downloadText } from './utils/download'

function App() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [copied, setCopied] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [status, setStatus] = useState('')
  const { theme, toggleTheme } = useTheme()
  const { converted, personalDictionary, addWord, removeWord } = useConverter(input)

  useEffect(() => setOutput(converted), [converted])

  useEffect(() => {
    if (!copied) return
    const timeout = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timeout)
  }, [copied])

  const handlePaste = async () => {
    try {
      setInput(await readClipboardText())
      setStatus('Text pasted from clipboard.')
    } catch {
      setStatus('Clipboard access is unavailable. Use your browser paste shortcut.')
    }
  }

  const handleCopy = async () => {
    try {
      await copyText(output)
      setCopied(true)
      setStatus('Converted text copied.')
    } catch {
      setStatus('Could not copy text.')
    }
  }

  const handleClear = () => {
    setInput('')
    setOutput('')
    setStatus('Input cleared.')
  }

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === 'c') {
        event.preventDefault()
        void handleCopy()
      }
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === 'x') {
        event.preventDefault()
        handleClear()
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  })

  return (
    <div className="app-shell">
      <Header theme={theme} onToggleTheme={toggleTheme} onToggleSettings={() => setSettingsOpen(true)} />
      <main className="main-content">
        <section className="intro" aria-labelledby="page-title">
          <span className="eyebrow text-xs font-medium">NEPALI UNICODE CONVERTER</span>
          <h1 className="m-0 text-4xl font-medium leading-[1.05] tracking-tight sm:text-3xl lg:text-4xl" id="page-title">
            Type naturally. <span className="text-[var(--green)]">Write in Nepali.</span>
          </h1>
          <p className="text-sm leading-7 sm:text-sm">Convert Romanized English letters into Nepali Unicode instantly, while keeping English words and Nepali text together.</p>
          <div className="example-pills" aria-label="Typing examples">
            <button className="text-xs" type="button" onClick={() => setInput('mero naam ram ho')}>mero naam ram ho</button>
            <button className="text-xs" type="button" onClick={() => setInput('Hello sathi, k xa?')}>Hello sathi, k xa?</button>
            <button className="text-xs" type="button" onClick={() => setInput('आज weather ramro xa')}>आज weather ramro xa</button>
          </div>
        </section>

        <div className="editors">
          <InputBox value={input} onChange={setInput} onClear={handleClear} onPaste={() => void handlePaste()} />
          <OutputBox
            value={output}
            onChange={setOutput}
            onCopy={() => void handleCopy()}
            onDownload={() => downloadText(output)}
            copied={copied}
          />
        </div>
      </main>
      <Footer />
      <PersonalDictionary
        open={settingsOpen}
        entries={personalDictionary}
        onClose={() => setSettingsOpen(false)}
        onAdd={addWord}
        onRemove={removeWord}
      />
      <div className="sr-only" role="status" aria-live="polite">{status}</div>
    </div>
  )
}

export default App
