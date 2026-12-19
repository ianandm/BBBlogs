import Link from 'next/link'

type SiteHeaderProps = {
  active?: 'home' | 'reading-paths' | 'story' | 'about'
}

export function SiteHeader({ active }: SiteHeaderProps) {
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
          <Link
            href="/reading-paths/krishna-dhenukasura"
            className={`bb-nav-link${active === 'story' ? ' is-active' : ''}`}
          >
            Talavana Story
          </Link>
          <Link href="/about" className={`bb-nav-link${active === 'about' ? ' is-active' : ''}`}>
            About Us
          </Link>
        </nav>
      </div>
    </header>
  )
}
