import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './buttonBar.scss'

type ButtonBarProps = {
  buttons: React.ReactNode
  logo: React.ReactNode
  fillBg: boolean
}

export const ButtonBar = ({ buttons, logo, fillBg }: ButtonBarProps) => {
  const { key } = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => setIsOpen(false), [key])

  return (
    <header
      className={`button-bar ${fillBg ? 'button-bar-filled' : ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <div className="button-bar-inner">
        <Link to="/" className="button-bar-brand" aria-label="Delta Simulations home">
          {logo}
        </Link>
        <button
          className="button-bar-toggle"
          type="button"
          ref={toggleRef}
          aria-controls="site-navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          Menu
        </button>
        <nav
          id="site-navigation"
          aria-label="Main navigation"
          className="button-bar-links"
          data-open={isOpen}
          onClick={() => {
            if (isOpen) toggleRef.current?.focus()
            setIsOpen(false)
          }}
        >
          {buttons}
        </nav>
      </div>
    </header>
  )
}
