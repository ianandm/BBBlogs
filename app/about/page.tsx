import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'

export const metadata: Metadata = {
  title: 'Who Are We? | Bluish Boy',
  description: 'Discover Bluish Boy’s commitment to books on Bhakti Yoga and the teachings of Srila Prabhupada and ISKCON gurus.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader active="about" />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-12 sm:px-8 md:py-16">
        <article className="parchment-panel p-7 sm:p-12">
          <p className="bb-kicker mb-2 text-[var(--vermilion)]">Our Mission &amp; Heritage</p>
          <section className="mb-10">
            <h1 className="mb-5 text-[#1f140c]">Who are we?</h1>
            <p className="editorial-serif mb-4 text-xl leading-relaxed text-[#3a2c20]">
              Welcome to Bluish Boy, a sanctuary where spiritual seekers, families, and devotees find guidance to make steady, joyful progress on the path of Bhakti. Bluish Boy is dedicated to the profound teachings of Srila Prabhupada and the revered gurus of the International Society for Krishna Consciousness (ISKCON).
            </p>
            <p className="editorial-serif text-xl leading-relaxed text-[#3a2c20]">
              At the heart of our endeavor is a deep commitment to share the timeless wisdom encapsulated in the works of Srila Prabhupada and other ISKCON gurus. Their teachings on Bhakti Yoga, Vedic philosophy, and the path to self-realization resonate through our curated collection, articles, reading paths, and illustrated stories of Krishna.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl text-[#1f140c]">Our Vision</h2>
            <p className="editorial-serif mb-5 text-xl leading-relaxed text-[#3a2c20]">
              To be and remain a trusted destination for seekers of books, reading paths, and illustrated wisdom on Bhakti Yoga inspired by Srila Prabhupada, his disciples, and his grand disciples.
            </p>
            <blockquote className="editorial-serif rounded-r-lg border-l-4 border-[var(--gold)] bg-[rgba(213,169,78,0.14)] py-3 pl-5 pr-4 text-2xl italic text-[#4a3520]">
              “Wisdom for the journey — from the pages of the Gita to the groves of Vrindavana.”
            </blockquote>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-2xl text-[#1f140c]">Our Commitment</h2>
            <p className="editorial-serif text-xl leading-relaxed text-[#3a2c20]">
              At Bluish Boy, we are committed to making authentic spiritual wisdom welcoming, clear, and alive for both new readers and lifelong devotees—honoring the successive generations who have preserved these teachings with love.
            </p>
          </section>

          <div className="flex flex-wrap gap-3 border-t border-[rgba(160,125,65,0.3)] pt-6">
            <Link href="/reading-paths/krishna-dhenukasura" className="btn btn-vermilion">
              Explore Talavana Story →
            </Link>
            <Link href="/reading-paths" className="btn btn-primary">
              Browse Reading Paths
            </Link>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  )
}
