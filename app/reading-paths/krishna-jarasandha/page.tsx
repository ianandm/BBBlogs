import type { Metadata } from 'next'
import { PictorialStory } from '@/app/components/PictorialStory'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'
import { JARASANDHA_STORY } from './story-data'

export const metadata: Metadata = {
  title: 'The Fall of Jarāsandha — Kṛṣṇa & Bhīma | Bluish Boy',
  description:
    'An illustrated retelling inspired by the Mahābhārata (vedabase.io/en/library/mbk/) showing how Kṛṣṇa orchestrated the defeat of Jarāsandha by Bhīma to free the captive kings of Magadha.',
}

export default function KrishnaJarasandhaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader active="story" activeStory="jarasandha" />
      <main className="flex-1">
        <PictorialStory config={JARASANDHA_STORY} />
      </main>
      <SiteFooter />
    </div>
  )
}
