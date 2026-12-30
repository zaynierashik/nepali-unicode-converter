import type { Theme } from '../types'
import type { MouseEvent } from 'react'

interface HeaderProps {
  theme: Theme
  onToggleTheme: (event: MouseEvent<HTMLButtonElement>) => void
  onToggleSettings: () => void
}

export function Header({ theme, onToggleTheme, onToggleSettings }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="Nepali Unicode home">
          <span className="brand-mark" aria-hidden="true">अ</span>
          <span>
            <strong className='uppercase'>Nepali Unicode</strong>
            <small>simple nepali typing experience</small>
          </span>
        </a>
        <div className="header-actions">
          <button className="icon-button" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            <i className={theme === 'light' ? 'bx bx-moon' : 'bx bx-sun'} aria-hidden="true"></i>
          </button>
          <button className="icon-button" type="button" onClick={onToggleSettings} aria-label="Open personal dictionary">
            <i className="bx bx-cog" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </header>
  )
}
