'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

type SiteHeaderProps = {
  active?: 'home' | 'reading-paths' | 'story' | 'about'
  activeStory?: 'talavana' | 'jarasandha' | 'damodara'
}

export function SiteHeader({ active, activeStory }: SiteHeaderProps) {
  const [hoverOpen, setHoverOpen] = useState(false)
  const [pinnedOpen, setPinnedOpen] = useState(false)
  const menuOpen = hoverOpen || pinnedOpen
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  const closeAll = () => {
    setHoverOpen(false)
    setPinnedOpen(false)
  }

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setHoverOpen(false)
        setPinnedOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHoverOpen(false)
        setPinnedOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <header className="bb-header">
      <div className="bb-header-inner">
        <Link href="/" className="bb-brand" aria-label="Bluish Boy Home">
          <img
            src="/bb-logo.png"
            alt="Bluish Boy logo"
            width={42}
            height={42}
            className="h-[42px] w-[42px] shrink-0 rounded-lg border border-[rgba(213,169,78,0.45)] object-cover shadow-sm"
          />
          <span className="bb-brand-text">
            <span className="bb-brand-title">Bluish Boy</span>
          </span>
        </Link>

        <nav className="bb-nav" aria-label="Primary navigation">
          <Link href="/" className={`bb-nav-link${active === 'home' ? ' is-active' : ''}`}>
            Home
          </Link>
          <Link href="/reading-paths" className={`bb-nav-link${active === 'reading-paths' ? ' is-active' : ''}`}>
            Reading Paths
          </Link>

          <div
            ref={dropdownRef}
            className="bb-nav-dropdown"
            onMouseEnter={() => setHoverOpen(true)}
            onMouseLeave={() => setHoverOpen(false)}
          >
            <button
              type="button"
              className={`bb-nav-link bb-nav-trigger${active === 'story' ? ' is-active' : ''}`}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setPinnedOpen((p) => !p)}
            >
              <span>Krsna Treats</span>
              <svg
                viewBox="0 0 16 16"
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`bb-caret${menuOpen ? ' is-open' : ''}`}
              >
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>

            {menuOpen && (
              <div className="bb-submenu" role="menu" aria-label="Krsna Treats submenu">
                <Link
                  href="/reading-paths/krishna-dhenukasura"
                  role="menuitem"
                  className={`bb-submenu-item${activeStory === 'talavana' ? ' is-active' : ''}`}
                  onClick={closeAll}
                >
                  <span className="bb-submenu-title">Talavana</span>
                  <span className="bb-submenu-sub">Krishna &amp; Dhenukasura</span>
                </Link>
                <Link
                  href="/reading-paths/krishna-jarasandha"
                  role="menuitem"
                  className={`bb-submenu-item${activeStory === 'jarasandha' ? ' is-active' : ''}`}
                  onClick={closeAll}
                >
                  <span className="bb-submenu-title">Jarāsandha</span>
                  <span className="bb-submenu-sub">Kṛṣṇa, Bhīma &amp; Magadha</span>
                </Link>
                <Link
                  href="/reading-paths/mother-yashoda-binds-krishna"
                  role="menuitem"
                  className={`bb-submenu-item${activeStory === 'damodara' ? ' is-active' : ''}`}
                  onClick={closeAll}
                >
                  <span className="bb-submenu-title">Dāmodara</span>
                  <span className="bb-submenu-sub">Mother Yaśodā Binds Kṛṣṇa</span>
                </Link>
              </div>
            )}
          </div>

          <Link href="/about" className={`bb-nav-link${active === 'about' ? ' is-active' : ''}`}>
            About Us
          </Link>
        </nav>
      </div>
    </header>
  )
}
