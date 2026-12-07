import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Who Are We? | Bluish Boy',
  description: 'Discover Bluish Boy’s commitment to books on Bhakti Yoga and the teachings of Srila Prabhupada and ISKCON gurus.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--leaf)]">
      <header className="mx-auto max-w-7xl px-5 py-6 border-b border-[var(--rule)] sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="site-brand text-4xl font-bold leading-none sm:text-5xl">
            bluish boy
          </Link>
          <Link href="/" className="text-sm font-semibold underline sm:text-base">
            ← Home
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <article className="max-w-3xl">
          <section className="mb-10">
            <h1 className="mb-5">Who are we?</h1>
            <p className="mb-4 text-lg leading-relaxed text-[var(--ink-soft)]">
              Welcome to Bluish Boy, the final destination where spiritual seekers and devotees find all the knowledge and guidance they need to make unwavering progress on the path of Bhakti. Bluish Boy is dedicated to the profound teachings of Srila Prabhupada and the revered gurus of the International Society for Krishna Consciousness (ISKCON).
            </p>
            <p className="text-lg leading-relaxed text-[var(--ink-soft)]">
              At the heart of our endeavor is a deep commitment to share the timeless wisdom encapsulated in the works of Srila Prabhupada and other ISKCON gurus. Their teachings on Bhakti Yoga, Vedic philosophy, and the path to self-realization resonate through the pages of our curated collection. Each book is a vessel of divine knowledge, offering insights into your life&apos;s purpose and the transcendental journey towards attaining bhakti or uninterrupted pure devotional service at the Lotus feet of the Lord.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-4">Our vision</h2>
            <p className="mb-5 text-lg leading-relaxed text-[var(--ink-soft)]">
              To be and remain the final destination for seekers of books on Bhakti Yoga written by Srila Prabhupada, his disciples and his grand disciples.
            </p>
            <blockquote className="border-l-3 border-[var(--kumkum)] py-2 pl-5 text-xl italic">
              “Final destination for books on Bhakti Yoga”
            </blockquote>
          </section>

          <section>
            <h2 className="mb-4">Our commitment</h2>
            <p className="text-[var(--ink-soft)]">
              At Bluish Boy, we are steadfastly committed to being and remaining the ultimate destination for all books authored by the luminaries of the International Society for Krishna Consciousness (ISKCON). Our mission is to preserve and propagate the profound teachings of Srila Prabhupada, his disciples, and their successive generations.
            </p>
          </section>
        </article>
      </main>
      <footer className="mt-auto border-t border-[var(--rule)]">
        <div className="mx-auto max-w-7xl px-5 py-5 text-sm text-[var(--ink-soft)] sm:px-8">
          <p className="mb-1">© 2026 Bluish Boy. All rights reserved.</p>
          <p className="mb-0">Wisdom for the journey.</p>
        </div>
      </footer>
    </div>
  )
}
