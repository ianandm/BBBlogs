import type { Metadata } from 'next'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'
import { KrishnaDhenukasuraStory } from './KrishnaDhenukasuraStory'

export const metadata: Metadata = {
  title: 'Krishna & Dhenukasura — Pictorial Tale of Talavana | Bluish Boy',
  description:
    'Explore the story of Krishna, Balarama, and the palm-forest demon Dhenukasura through seven illuminated Pahari-style paintings, interactive picture clues, narration, and a quiz.',
}

export default function KrishnaDhenukasuraPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader active="story" activeStory="talavana" />
      <main className="flex-1">
        <KrishnaDhenukasuraStory />
      </main>
      <SiteFooter />
    </div>
  )
}
