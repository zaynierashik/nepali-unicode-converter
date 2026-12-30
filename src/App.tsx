import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import 'boxicons/css/boxicons.min.css'
import './App.css'
import { Header } from './components/Header'
import { InputBox } from './components/InputBox'
import { OutputBox } from './components/OutputBox'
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

  const handleThemeToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )
    const viewTransitionDocument = document as Document & {
      startViewTransition?: (update: () => void) => { finished: Promise<void> }
    }
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      toggleTheme()
      return
    }

    root.style.setProperty('--theme-origin-x', `${x}px`)
    root.style.setProperty('--theme-origin-y', `${y}px`)
    root.style.setProperty('--theme-reveal-radius', `${radius}px`)

    if (viewTransitionDocument.startViewTransition) {
      viewTransitionDocument.startViewTransition(() => flushSync(toggleTheme))
      return
    }

    const ripple = document.createElement('div')
    ripple.className = 'theme-ripple-fallback'
    document.body.appendChild(ripple)
    root.classList.add('theme-transition-fallback')
    flushSync(toggleTheme)

    const animation = ripple.animate(
      [
        { clipPath: `circle(0 at ${x}px ${y}px)`, opacity: 0.75 },
        { clipPath: `circle(${radius}px at ${x}px ${y}px)`, opacity: 0 },
      ],
      { duration: 700, easing: 'cubic-bezier(0.2, 0.75, 0.25, 1)' },
    )
    const cleanUpRipple = () => {
      ripple.remove()
      root.classList.remove('theme-transition-fallback')
    }
    animation.onfinish = cleanUpRipple
    animation.oncancel = cleanUpRipple
  }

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
      <Header theme={theme} onToggleTheme={handleThemeToggle} onToggleSettings={() => setSettingsOpen(true)} />
      <main className="main-content">
        <section className="intro hidden md:block" aria-labelledby="page-title">
          <h1 className="m-0 text-2xl font-medium leading-[1.05] tracking-tight sm:text-base uppercase" id="page-title">
            Type naturally. <span>Write in Nepali.</span>
          </h1>
          <p className="text-xs lowercase">Convert Romanized English letters into Nepali Unicode instantly, while keeping English words and Nepali text together.</p>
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
