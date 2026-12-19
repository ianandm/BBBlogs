'use client'

import Link from 'next/link'
import { startTransition, useEffect, useState } from 'react'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'

type ReadingPlan = {
  id: string
  title: string
  level: string
  duration: string
  bookCount: number
  tagline: string
  description: string
  goals: string[]
  steps: { weeks: string; book: string; instruction: string; href?: string }[]
}

const starterPaths = [
  {
    level: 'Illustrated Story',
    title: 'Krishna & Dhenukasura',
    description: 'An interactive pictorial tale of Talavana with 7 Pahari-style paintings, picture clues, narration, and quiz.',
    meta: '7 scenes · Interactive',
    href: '/reading-paths/krishna-dhenukasura',
    featured: true,
    image: '/stories/krishna-dhenukasura/cover.jpg',
  },
  {
    level: 'Illustrated Story',
    title: 'The Fall of Jarāsandha',
    description: 'Inspired by the Mahābhārata (vedabase.io/en/library/mbk/): how Kṛṣṇa outwitted the tyrant of Magadha and guided Bhīma with a split twig.',
    meta: '7 scenes · Interactive',
    href: '/reading-paths/krishna-jarasandha',
    featured: true,
    image: '/stories/krishna-jarasandha/cover.jpg',
  },
  {
    level: 'Illustrated Story',
    title: 'Mother Yaśodā Binds Lord Kṛṣṇa',
    description: 'From Kṛṣṇa Book Ch. 9 (vedabase.io/en/library/kb/9/): churning butter, boiling milk, and the rope bound by pure love.',
    meta: '3 illustrated scenes · Interactive',
    href: '/reading-paths/mother-yashoda-binds-krishna',
    featured: true,
    image: '/stories/damodara-lila/cover.jpg',
  },
  {
    level: 'Beginner',
    title: 'New to Bhakti',
    description: 'A four-week introduction to devotional practice and philosophy.',
    meta: '1 book · 4 weeks',
    href: '/reading-paths/new-to-bhakti',
  },
  {
    level: 'All Ages',
    title: 'Gita for Children',
    description: 'A guided 12-week journey through the Bhagavad-gita, two chapters each week.',
    meta: '1 book · 12 weeks',
    href: '#gita-for-children',
  },
  {
    level: 'Intermediate',
    title: 'Build Inner Strength',
    description: 'Develop resilience through spiritual wisdom and daily devotional practice.',
    meta: '12 books · 3–4 months',
    href: '#devotion-bhakti',
  },
  {
    level: 'All Levels',
    title: 'Gita for Daily Life',
    description: 'Apply timeless teachings to modern decisions and purpose.',
    meta: '10 books · 4–6 months',
    href: '#leadership-purpose',
  },
  {
    level: 'Advanced',
    title: 'Devotional Deep Dive',
    description: 'Immerse yourself deeply in classic bhakti texts and practice.',
    meta: '20 books · 6–12 months',
    href: '#devotion-bhakti',
  },
]

const plans: ReadingPlan[] = [
  {
    id: 'complete-beginner', title: 'The Complete Beginner', level: 'Beginner', duration: '3 months', bookCount: 4,
    tagline: 'Start from zero, arrive at clarity.',
    description: 'Never read Vedic literature before? This path eases you in gently — beginning with conversational texts before moving to the foundational scriptures.',
    goals: ['Understanding of karma and the soul', 'A foundation in Bhakti philosophy', 'A personal daily spiritual practice'],
    steps: [
      { weeks: 'Weeks 1–2', book: 'Perfect Questions, Perfect Answers', instruction: 'Read chapters 1–4, focusing on the basics of consciousness.' },
      { weeks: 'Weeks 3–5', book: 'The Science of Self-Realization', instruction: 'Read selected chapters on karma and the self.' },
      { weeks: 'Weeks 6–10', book: 'Bhagavad Gita As It Is', instruction: 'Read with the purports; keep a reflection journal.' },
      { weeks: 'Weeks 11–12', book: 'The Journey Home', instruction: "Use the memoir to consolidate what you've learned." },
    ],
  },
  {
    id: 'devotion-bhakti', title: 'Devotion & Bhakti', level: 'Intermediate', duration: '4 months', bookCount: 5,
    tagline: 'Deepen your relationship with the Divine.',
    description: 'For readers who have read the Gita and want to go deeper into the practice and philosophy of Bhakti-yoga.',
    goals: ['An established personal devotional practice', 'Deeper understanding of Bhakti-yoga', "Connection to Lord Chaitanya's tradition"],
    steps: [
      { weeks: 'Weeks 1–3', book: 'Nectar of Devotion', instruction: 'Study the 64 limbs of Bhakti; practice one daily.' },
      { weeks: 'Weeks 4–6', book: 'Teachings of Lord Chaitanya', instruction: 'Understand acintya-bhedabheda.' },
      { weeks: 'Weeks 7–10', book: 'Srimad Bhagavatam, First Canto', instruction: 'Read with commentary; focus on the invocation verses.' },
      { weeks: 'Weeks 11–14', book: 'Krishna Book', instruction: "Meditate on Krishna's pastimes as devotional practice." },
      { weeks: 'Weeks 15–16', book: 'Krishna, the Supreme Personality', instruction: 'Integrate your understanding of the divine identity.' },
    ],
  },
  {
    id: 'leadership-purpose', title: 'Leadership & Purpose', level: 'All Levels', duration: '2 months', bookCount: 3,
    tagline: 'Ancient wisdom for the modern leader.',
    description: "Applies the Gita's guidance on duty, decision-making, and leadership to professional and personal life.",
    goals: ['Clarity on duty and right action', 'Dharma-based decision-making', 'Inner equanimity under pressure'],
    steps: [
      { weeks: 'Weeks 1–4', book: 'Bhagavad Gita As It Is', instruction: 'Focus on chapters 2, 3, and 18 (duty, action, liberation).' },
      { weeks: 'Weeks 5–6', book: 'Perfect Questions, Perfect Answers', instruction: 'Apply the answers to your own leadership questions.' },
      { weeks: 'Weeks 7–8', book: 'The Science of Self-Realization', instruction: 'Use the interviews as a model for self-inquiry at work.' },
    ],
  },
  {
    id: 'gita-for-children', title: 'Gita for Children', level: 'All Ages', duration: '12 weeks', bookCount: 1,
    tagline: 'Explore the Bhagavad-gita together, two chapters at a time.',
    description: 'A family-friendly reading path through all 18 chapters, followed by three weeks to revisit and reflect on favorite chapters.',
    goals: ['A guided introduction to all 18 chapters', 'A regular family reading habit', 'Time to revisit and discuss favorite teachings'],
    steps: [
      { weeks: 'Week 1', book: 'Bhagavad-gita · Chapters 1–2', instruction: 'Read both chapters together and talk about Arjuna’s questions and Krishna’s guidance.', href: '/reading-paths/gita-for-children/week-1' },
      { weeks: 'Week 2', book: 'Bhagavad-gita · Chapters 3–4', instruction: 'Read both chapters together; notice the themes of action and spiritual knowledge.', href: '/reading-paths/gita-for-children/week-2' },
      { weeks: 'Week 3', book: 'Bhagavad-gita · Chapters 5–6', instruction: 'Read both chapters together and discuss practice, focus, and yoga.', href: '/reading-paths/gita-for-children/week-3' },
      { weeks: 'Week 4', book: 'Bhagavad-gita · Chapters 7–8', instruction: 'Read both chapters together and collect questions about Krishna and remembering Him.' },
      { weeks: 'Week 5', book: 'Bhagavad-gita · Chapters 9–10', instruction: 'Read both chapters together; share a teaching or quality that stood out.' },
      { weeks: 'Week 6', book: 'Bhagavad-gita · Chapters 11–12', instruction: 'Read both chapters together and discuss devotion and the descriptions of Krishna.' },
      { weeks: 'Week 7', book: 'Bhagavad-gita · Chapters 13–14', instruction: 'Read both chapters together and note ideas about the self and the material world.' },
      { weeks: 'Week 8', book: 'Bhagavad-gita · Chapters 15–16', instruction: 'Read both chapters together and talk about choices and qualities that help us grow.' },
      { weeks: 'Week 9', book: 'Bhagavad-gita · Chapters 17–18', instruction: 'Read both chapters together and reflect on the Gita’s closing teachings.' },
      { weeks: 'Week 10', book: 'Review · Choose any two chapters', instruction: 'Re-read two chapters your family would like to understand better.' },
      { weeks: 'Week 11', book: 'Review · Choose any two chapters', instruction: 'Re-read two chapters that inspired questions or discussion.' },
      { weeks: 'Week 12', book: 'Review · Choose any two chapters', instruction: 'Choose two favorite chapters and share one takeaway from each.' },
    ],
  },
]

type SavedProgress = Record<string, boolean[]>

export default function ReadingPathsPage() {
  const [progress, setProgress] = useState<SavedProgress>({})

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('bluishboy-reading-path-progress-v1')
      if (saved) {
        const storedProgress = JSON.parse(saved) as SavedProgress
        startTransition(() => setProgress(storedProgress))
      }
    } catch {
      // Start with empty progress when browser storage is unavailable or malformed.
    }
  }, [])

  function updateStep(planId: string, stepIndex: number, checked: boolean) {
    setProgress((current) => {
      const next = { ...current, [planId]: [...(current[planId] ?? [])] }
      next[planId][stepIndex] = checked
      try {
        window.localStorage.setItem('bluishboy-reading-path-progress-v1', JSON.stringify(next))
      } catch {
        // Keep progress available for the current visit if storage is unavailable.
      }
      return next
    })
  }

  return (
    <div className="min-h-screen flex flex-col reading-paths">
      <SiteHeader active="reading-paths" />

      <main className="flex-1">
        <section className="rp-section" aria-labelledby="choose-path-title">
          <div className="rp-container">
            <div className="rp-section-heading">
              <span className="rp-kicker">Find your beginning</span>
              <h1 id="choose-path-title">Choose Your Path</h1>
              <p>Take the route that meets you where you are — from illustrated stories for families to guided journeys through foundational scripture.</p>
            </div>

            <div className="rp-path-grid">
              {starterPaths.map((path) => (
                <article
                  className={`rp-path-card${path.featured ? ' rp-path-card-featured' : ''}`}
                  key={path.title}
                >
                  {path.featured && path.image ? (
                    <>
                      <Link href={path.href} className="rp-card-thumb">
                        <img src={path.image} alt={path.title} />
                      </Link>
                      <div className="rp-card-featured-body">
                        <span className="rp-level">{path.level}</span>
                        <h3>{path.title}</h3>
                        <p className="rp-path-description">{path.description}</p>
                        <div className="rp-stats">
                          <span>{path.meta}</span>
                          <span>·</span>
                          <span>{path.level}</span>
                        </div>
                        <Link className="rp-button" href={path.href}>
                          Open Story <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="rp-level">{path.level}</span>
                      <h3>{path.title}</h3>
                      <p className="rp-path-description">{path.description}</p>
                      <div className="rp-stats">
                        <span>{path.meta}</span>
                        <span>·</span>
                        <span>{path.level}</span>
                      </div>
                      <Link className="rp-button" href={path.href}>
                        Start Path <span aria-hidden="true">→</span>
                      </Link>
                    </>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="rp-section rp-training" id="training-plans" aria-labelledby="training-plans-title">
          <div className="rp-container">
            <div className="rp-section-heading">
              <span className="rp-kicker">A steady step at a time</span>
              <h2 id="training-plans-title">Week-by-Week Training Plans</h2>
              <p>Four guided journeys through foundational texts. Check off each reading as you go; your progress stays on this device.</p>
            </div>
            <div className="rp-plan-list">
              {plans.map((plan) => {
                const completed = plan.steps.reduce((count, _, index) => count + (progress[plan.id]?.[index] ? 1 : 0), 0)
                return (
                  <article className="rp-plan" id={plan.id} key={plan.id}>
                    <div className="rp-plan-aside">
                      <span className="rp-level">{plan.level} · {plan.duration} · {plan.bookCount} {plan.bookCount === 1 ? 'book' : 'books'}</span>
                      <h3>{plan.title}</h3>
                      <p className="rp-tagline">{plan.tagline}</p>
                      <p className="rp-plan-description">{plan.description}</p>
                      <h4>You will gain</h4>
                      <ul className="rp-goals">
                        {plan.goals.map((goal) => <li key={goal}>{goal}</li>)}
                      </ul>
                    </div>
                    <div className="rp-plan-content">
                      <div className="rp-progress-label"><strong>Reading progress</strong><span aria-live="polite">{completed} of {plan.steps.length} complete</span></div>
                      <progress max={plan.steps.length} value={completed} aria-label={`${plan.title} progress`} />
                      <ol className="rp-timeline">
                        {plan.steps.map((step, index) => (
                          <li className="rp-step" key={`${plan.id}-${index}`}>
                            <input
                              id={`${plan.id}-step-${index}`}
                              type="checkbox"
                              checked={progress[plan.id]?.[index] ?? false}
                              aria-label={`Mark ${step.weeks} complete`}
                              onChange={(event) => updateStep(plan.id, index, event.target.checked)}
                            />
                            <div className="rp-step-detail">
                              <span className="rp-week">{step.weeks}</span>
                              {step.href ? (
                                <Link className="rp-book-title rp-book-link" href={step.href}>{step.book}</Link>
                              ) : (
                                <span className="rp-book-title">{step.book}</span>
                              )}
                              <span className="rp-instruction">{step.instruction}</span>
                            </div>
                          </li>
                        ))}
                      </ol>
                      <div className="rp-plan-action">
                        <Link className="rp-button" href={`#${plan.id}`}>Back to this path <span aria-hidden="true">↑</span></Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="rp-howto" aria-labelledby="howto-title">
          <div className="rp-container rp-howto-inner">
            <h2 id="howto-title">How to use a reading path</h2>
            <p><span aria-hidden="true">📖</span> Read a little daily</p>
            <p><span aria-hidden="true">✍</span> Reflect in a journal</p>
            <p><span aria-hidden="true">♡</span> Practice what you learn</p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
