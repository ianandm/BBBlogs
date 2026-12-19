import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="bb-footer">
      <div className="bb-footer-inner">
        <div>
          <p className="mb-1 text-[var(--text-light)] font-medium">© 2026 Bluish Boy. All rights reserved.</p>
          <p className="mb-0 text-[var(--text-dim)]">Wisdom for the journey — Bhakti Yoga, Bhagavad Gita &amp; Krishna pastimes.</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm">
          <Link href="/reading-paths" className="no-underline hover:underline">Reading Paths</Link>
          <Link href="/reading-paths/krishna-dhenukasura" className="no-underline hover:underline">Krishna &amp; Dhenukasura</Link>
          <Link href="/about" className="no-underline hover:underline">About Us</Link>
        </div>
      </div>
    </footer>
  )
}
