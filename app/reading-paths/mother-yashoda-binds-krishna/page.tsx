import type { Metadata } from 'next'
import { PictorialStory } from '@/app/components/PictorialStory'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'
import { DAMODARA_STORY } from './story-data'

export const metadata: Metadata = {
  title: 'Mother Yaśodā Binds Lord Kṛṣṇa — Dāmodara-līlā | Bluish Boy',
  description:
    'An illustrated retelling of Kṛṣṇa Book Chapter 9 (vedabase.io/en/library/kb/9/): the broken yogurt pot, butter-fed monkeys, and the rope forever short by two fingers.',
}

export default function DamodaraLilaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader active="story" activeStory="damodara" />
      <main className="flex-1">
        <PictorialStory config={DAMODARA_STORY} />
      </main>
      <SiteFooter />
    </div>
  )
}
