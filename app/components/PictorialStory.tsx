'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import '@/app/reading-paths/krishna-dhenukasura/krishna-story.css'

export type StoryHotspot = {
  x: number
  y: number
  label: string
  detail: string
}

export type StoryChapter = {
  id: string
  numeral: string
  shortTitle: string
  title: string
  mood: string
  image: string
  alt: string
  epigraph: string
  summary: string
  paragraphs: string[]
  hotspots: StoryHotspot[]
  scriptureNote?: {
    title: string
    body: string
  }
}

export type StoryCharacter = {
  name: string
  role: string
  image: string
  position: string
  description: string
  visualCue: string
}

export type StoryAllegory = {
  icon: string
  title: string
  text: string
}

export type StoryQuizQuestion = {
  image: string
  alt: string
  question: string
  options: string[]
  answerIndex: number
  explanation: string
}

export type PictorialStoryConfig = {
  coverImage: string
  coverAlt: string
  sanskritEpigraph: string
  epigraphCaption: string
  coverTitleLines: string[]
  coverSubtitle: string
  galleryTitle: string
  gallerySubtitle: string
  charactersSubtitle: string
  wisdomTitle: string
  wisdomSubtitle: string
  traditionTitle: string
  traditionCols: { heading: string; body: string }[]
  sourceUrl?: string
  sourceLabel?: string
  perfectScoreMsg: string
  goodScoreMsg: string
  lowScoreMsg: string
  chapters: StoryChapter[]
  characters: StoryCharacter[]
  allegories: StoryAllegory[]
  quizQuestions: StoryQuizQuestion[]
}

type ViewMode = 'cover' | 'storybook' | 'gallery' | 'characters' | 'wisdom'

export function PictorialStory({ config }: { config: PictorialStoryConfig }) {
  const { chapters, characters, allegories, quizQuestions } = config

  const [view, setView] = useState<ViewMode>('cover')
  const [chapterIndex, setChapterIndex] = useState(0)
  const [pinsVisible, setPinsVisible] = useState(true)
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null)
  const [motionEnabled, setMotionEnabled] = useState(false)
  const [largeText, setLargeText] = useState(false)
  const [noteOpen, setNoteOpen] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [narrating, setNarrating] = useState(false)
  const [ambientOn, setAmbientOn] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const [quizIndex, setQuizIndex] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [quizPicked, setQuizPicked] = useState<number | null>(null)

  const petalCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const masterGainRef = useRef<GainNode | null>(null)
  const fluteTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const touchStartX = useRef<number | null>(null)

  const chapter = chapters[chapterIndex]

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const stopNarration = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setNarrating(false)
  }, [])

  const stopAmbient = useCallback(() => {
    if (fluteTimerRef.current) {
      clearInterval(fluteTimerRef.current)
      fluteTimerRef.current = null
    }
    if (audioCtxRef.current && masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.35)
    }
  }, [])

  const startAmbient = useCallback(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) {
      showToast('Ambient audio is not supported in this browser.')
      return false
    }
    if (!audioCtxRef.current) {
      const ctx = new AudioCtx()
      const master = ctx.createGain()
      master.gain.value = 0.0001
      master.connect(ctx.destination)
      ;[146.83, 220.0, 293.66].forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const filter = ctx.createBiquadFilter()
        const g = ctx.createGain()
        osc.type = i === 0 ? 'triangle' : 'sine'
        osc.frequency.value = freq
        filter.type = 'lowpass'
        filter.frequency.value = 460
        g.gain.value = i === 0 ? 0.14 : i === 1 ? 0.08 : 0.05
        osc.connect(filter)
        filter.connect(g)
        g.connect(master)
        osc.start()
      })
      audioCtxRef.current = ctx
      masterGainRef.current = master
    }
    const ctx = audioCtxRef.current
    const master = masterGainRef.current!
    if (ctx.state === 'suspended') ctx.resume()
    master.gain.cancelScheduledValues(ctx.currentTime)
    master.gain.setTargetAtTime(0.28, ctx.currentTime, 0.6)

    const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33]
    const playNote = () => {
      if (!audioCtxRef.current || !masterGainRef.current) return
      const c = audioCtxRef.current
      const osc = c.createOscillator()
      const g = c.createGain()
      const t = c.currentTime
      const freq = scale[Math.floor(Math.random() * scale.length)]
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq * 0.992, t)
      osc.frequency.exponentialRampToValueAtTime(freq, t + 0.18)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.linearRampToValueAtTime(0.06, t + 0.35)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4)
      osc.connect(g)
      g.connect(masterGainRef.current)
      osc.start(t)
      osc.stop(t + 2.5)
    }
    playNote()
    if (fluteTimerRef.current) clearInterval(fluteTimerRef.current)
    fluteTimerRef.current = setInterval(playNote, 3600)
    return true
  }, [showToast])

  useEffect(() => {
    return () => {
      stopNarration()
      stopAmbient()
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [stopNarration, stopAmbient])

  const switchView = useCallback(
    (next: ViewMode, jumpIndex?: number) => {
      stopNarration()
      if (typeof jumpIndex === 'number') setChapterIndex(jumpIndex)
      setActiveHotspot(null)
      setNoteOpen(false)
      setView(next)
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [stopNarration]
  )

  const goToChapter = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= chapters.length) return
      stopNarration()
      setChapterIndex(idx)
      setActiveHotspot(null)
      setNoteOpen(false)
    },
    [stopNarration, chapters.length]
  )

  const toggleNarration = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('Speech narration is not supported in this browser.')
      return
    }
    if (narrating) {
      stopNarration()
      return
    }
    const utter = new SpeechSynthesisUtterance(`${chapter.title}. ${chapter.paragraphs.join(' ')}`)
    utter.rate = 0.94
    utter.pitch = 1.02
    const voices = window.speechSynthesis.getVoices()
    const preferred =
      voices.find((v) => /en-IN/i.test(v.lang)) ||
      voices.find((v) => /Samantha|Google UK English Female|Daniel|Karen/i.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang))
    if (preferred) utter.voice = preferred
    utter.onend = () => setNarrating(false)
    utter.onerror = () => setNarrating(false)
    setNarrating(true)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utter)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === 'Escape') setLightboxOpen(false)
        return
      }
      if (view !== 'storybook') return
      if (e.key === 'ArrowRight') goToChapter(chapterIndex + 1)
      if (e.key === 'ArrowLeft') goToChapter(chapterIndex - 1)
      if (e.key === 'Escape' && activeHotspot !== null) setActiveHotspot(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen, view, chapterIndex, activeHotspot, goToChapter])

  useEffect(() => {
    const canvas = petalCanvasRef.current
    if (!canvas || view !== 'cover') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = canvas.offsetWidth)
    let height = (canvas.height = canvas.offsetHeight)
    const onResize = () => {
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', onResize)

    const petals = Array.from({ length: 22 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2.5 + Math.random() * 4,
      vy: 0.25 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.3,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      color: Math.random() > 0.35 ? 'rgba(240, 207, 123, 0.58)' : 'rgba(224, 118, 79, 0.48)',
    }))

    let rafId = 0
    const frame = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of petals) {
        p.y += p.vy
        p.x += p.vx + Math.sin(p.y * 0.012) * 0.25
        p.rot += p.vrot
        if (p.y > height + 12) {
          p.y = -12
          p.x = Math.random() * width
        }
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
      rafId = requestAnimationFrame(frame)
    }
    rafId = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
    }
  }, [view])

  const activeSpot = activeHotspot !== null ? chapter.hotspots[activeHotspot] : null
  const currentQuiz = quizQuestions[quizIndex]

  return (
    <div className={`talavana-app${largeText ? ' large-text' : ''}`}>
      <div className="t-subbar">
        <div className="t-subbar-inner">
          <Link href="/reading-paths" className="t-back-link">
            ← Reading Paths
          </Link>

          <div className="t-tabs" role="tablist" aria-label="Story views">
            {(
              [
                ['cover', 'Cover'],
                ['storybook', 'Storybook'],
                ['gallery', 'Gallery'],
                ['characters', 'Characters'],
                ['wisdom', 'Wisdom & Quiz'],
              ] as [ViewMode, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={view === key}
                className={`t-tab${view === key ? ' is-active' : ''}`}
                onClick={() => switchView(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="t-tools">
            <button
              type="button"
              className="t-tool-btn"
              aria-pressed={ambientOn}
              onClick={() => {
                if (!ambientOn) {
                  if (startAmbient()) {
                    setAmbientOn(true)
                    showToast('Gentle tanpura & bansuri drone playing')
                  }
                } else {
                  setAmbientOn(false)
                  stopAmbient()
                }
              }}
            >
              <span>{ambientOn ? '♫ On' : '♫ Music'}</span>
            </button>
            <button
              type="button"
              className="t-tool-btn"
              aria-pressed={largeText}
              title="Toggle larger reading text"
              onClick={() => {
                setLargeText((v) => !v)
                showToast(!largeText ? 'Larger reading text enabled' : 'Standard text size restored')
              }}
            >
              <span className="t-font-glyph">A+</span>
            </button>
          </div>
        </div>
      </div>

      {/* COVER */}
      {view === 'cover' && (
        <section className="t-cover-stage" aria-label="Storybook cover">
          <img src={config.coverImage} alt={config.coverAlt} className="t-cover-image" />
          <div className="t-cover-scrim" aria-hidden="true" />
          <canvas ref={petalCanvasRef} className="t-petal-canvas" aria-hidden="true" />

          <div className="t-cover-content">
            <p className="t-cover-epigraph">
              <span className="t-sanskrit-line">{config.sanskritEpigraph}</span>
              <span className="t-epigraph-caption">{config.epigraphCaption}</span>
            </p>
            <h1 className="t-cover-title">
              {config.coverTitleLines.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < config.coverTitleLines.length - 1 && <br />}
                </span>
              ))}
            </h1>
            <p className="t-cover-subtitle">{config.coverSubtitle}</p>
            <div className="t-cover-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => switchView('storybook', 0)}
              >
                <span>Begin the Pictorial Tale</span>
                <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => switchView('gallery')}
              >
                Explore All {chapters.length} Paintings
              </button>
            </div>
          </div>

          <div className="t-cover-strip">
            <div
              className="t-cover-strip-inner"
              style={chapters.length !== 7 ? { gridTemplateColumns: `repeat(${chapters.length}, minmax(0, 1fr))`, maxWidth: `${Math.min(1120, chapters.length * 240)}px` } : undefined}
            >
              {chapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  className="t-cover-thumb"
                  onClick={() => switchView('storybook', idx)}
                >
                  <img src={ch.image} alt={`Scene ${idx + 1}: ${ch.title}`} loading="lazy" />
                  <span className="t-cover-thumb-label">
                    <span className="t-cover-thumb-num">{idx + 1}.</span>
                    {ch.shortTitle}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* STORYBOOK */}
      {view === 'storybook' && (
        <section className="t-storybook-shell" aria-label="Interactive pictorial storybook">
          <div className="t-rail-meta">
            <span className="t-rail-counter">
              Chapter {chapterIndex + 1} of {chapters.length}
            </span>
            <div className="t-stage-controls">
              <button
                type="button"
                className={`t-chip-btn${pinsVisible ? ' is-on' : ''}`}
                aria-pressed={pinsVisible}
                onClick={() => {
                  setPinsVisible((v) => !v)
                  if (pinsVisible) setActiveHotspot(null)
                }}
              >
                <span className="t-pin-dot-mini" aria-hidden="true" />
                <span>Visual Clues</span>
              </button>
              <button
                type="button"
                className={`t-chip-btn${motionEnabled ? ' is-on' : ''}`}
                aria-pressed={motionEnabled}
                onClick={() => setMotionEnabled((v) => !v)}
              >
                Gentle Motion
              </button>
              <button
                type="button"
                className="t-chip-btn"
                onClick={() => setLightboxOpen(true)}
              >
                Inspect ⤢
              </button>
            </div>
          </div>

          <ol
            className="t-chapter-rail"
            style={chapters.length !== 7 ? { gridTemplateColumns: `repeat(${chapters.length}, minmax(0, 1fr))` } : undefined}
          >
            {chapters.map((ch, idx) => (
              <li key={ch.id}>
                <button
                  type="button"
                  className={`t-rail-step${idx === chapterIndex ? ' is-active' : idx < chapterIndex ? ' is-done' : ''}`}
                  aria-current={idx === chapterIndex ? 'step' : undefined}
                  onClick={() => goToChapter(idx)}
                >
                  <span className="t-rail-bead">{idx + 1}</span>
                  <span className="t-rail-name">{ch.shortTitle}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="t-folio-frame">
            <span className="t-corner tl" aria-hidden="true" />
            <span className="t-corner tr" aria-hidden="true" />
            <span className="t-corner bl" aria-hidden="true" />
            <span className="t-corner br" aria-hidden="true" />

            <div
              ref={stageRef}
              className="t-painting-stage"
              onClick={() => {
                if (activeHotspot !== null) setActiveHotspot(null)
              }}
              onTouchStart={(e) => {
                touchStartX.current = e.changedTouches[0].clientX
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return
                const dx = e.changedTouches[0].clientX - touchStartX.current
                touchStartX.current = null
                if (Math.abs(dx) > 55) goToChapter(dx < 0 ? chapterIndex + 1 : chapterIndex - 1)
              }}
            >
              <div className={`t-motion-wrap${motionEnabled ? ' is-moving' : ''}`}>
                <img src={chapter.image} alt={chapter.alt} className="t-stage-image" />
                <div className={`t-hotspot-layer${pinsVisible ? '' : ' is-hidden'}`}>
                  {chapter.hotspots.map((spot, i) => (
                    <button
                      key={spot.label}
                      type="button"
                      className={`t-hotspot-pin${activeHotspot === i ? ' is-active' : ''}`}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      aria-label={`Picture clue ${i + 1}: ${spot.label}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveHotspot((curr) => (curr === i ? null : i))
                      }}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="t-stage-nav prev"
                disabled={chapterIndex === 0}
                aria-label="Previous chapter"
                onClick={(e) => {
                  e.stopPropagation()
                  goToChapter(chapterIndex - 1)
                }}
              >
                ‹
              </button>
              <button
                type="button"
                className="t-stage-nav next"
                disabled={chapterIndex === chapters.length - 1}
                aria-label="Next chapter"
                onClick={(e) => {
                  e.stopPropagation()
                  goToChapter(chapterIndex + 1)
                }}
              >
                ›
              </button>

              {activeSpot && (
                <aside
                  className={`t-popover ${activeSpot.x < 42 && activeSpot.y > 55 ? 'pos-right' : 'pos-left'}`}
                  aria-live="polite"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="t-popover-head">
                    <span className="t-popover-badge">{(activeHotspot ?? 0) + 1}</span>
                    <h3 className="t-popover-title">{activeSpot.label}</h3>
                    <button
                      type="button"
                      className="t-popover-close"
                      aria-label="Close detail note"
                      onClick={() => setActiveHotspot(null)}
                    >
                      ×
                    </button>
                  </div>
                  <p className="t-popover-body">{activeSpot.detail}</p>
                </aside>
              )}
            </div>
          </div>

          <article className="parchment-panel t-story-card">
            <div className="t-story-card-head">
              <div>
                <p className="t-chapter-kicker">
                  <span>Folio {chapter.numeral}</span>
                  <span aria-hidden="true">•</span>
                  <span>{chapter.mood}</span>
                </p>
                <h2 className="t-chapter-title">{chapter.title}</h2>
              </div>

              <button
                type="button"
                className="t-narrate-btn"
                aria-pressed={narrating}
                onClick={toggleNarration}
              >
                <span>{narrating ? '■ Stop Reading' : '🔊 Read Aloud'}</span>
              </button>
            </div>

            <blockquote className="t-epigraph">{chapter.epigraph}</blockquote>

            <div className="t-prose">
              {chapter.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="t-look-closer">
              <div className="t-look-closer-head">
                <span className="t-look-closer-label">Look Closer in the Painting</span>
                <span className="t-look-closer-hint">Click any clue to spotlight it above</span>
              </div>
              <div className="t-clue-chips">
                {chapter.hotspots.map((spot, i) => (
                  <button
                    key={spot.label}
                    type="button"
                    className={`t-clue-chip${activeHotspot === i ? ' is-active' : ''}`}
                    onClick={() => {
                      if (!pinsVisible) setPinsVisible(true)
                      setActiveHotspot((curr) => (curr === i ? null : i))
                      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
                    }}
                  >
                    <span className="t-clue-chip-num">{i + 1}</span>
                    <span>{spot.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {chapter.scriptureNote && (
              <div className="t-scripture-note">
                <button
                  type="button"
                  className="t-scripture-toggle"
                  aria-expanded={noteOpen}
                  onClick={() => setNoteOpen((o) => !o)}
                >
                  <span style={{ color: 'var(--gold)' }}>✦</span>
                  <span>{chapter.scriptureNote.title}</span>
                  <span style={{ marginLeft: 'auto' }}>{noteOpen ? '▲' : '▼'}</span>
                </button>
                {noteOpen && <div className="t-scripture-body">{chapter.scriptureNote.body}</div>}
              </div>
            )}

            <footer className="t-story-footer">
              <button
                type="button"
                className="t-folio-nav"
                disabled={chapterIndex === 0}
                onClick={() => goToChapter(chapterIndex - 1)}
              >
                ← Previous Scene
              </button>
              <span className="hidden sm:inline text-xs text-[#5b4938]">
                Use ← → arrow keys to turn pages
              </span>
              <button
                type="button"
                className="t-folio-nav primary"
                onClick={() => {
                  if (chapterIndex === chapters.length - 1) switchView('wisdom')
                  else goToChapter(chapterIndex + 1)
                }}
              >
                {chapterIndex === chapters.length - 1 ? 'Explore Inner Meaning & Quiz →' : 'Next Scene →'}
              </button>
            </footer>
          </article>
        </section>
      )}

      {/* GALLERY */}
      {view === 'gallery' && (
        <section className="t-section">
          <div className="t-section-header">
            <p className="bb-kicker">Complete Pictorial Arc</p>
            <h2 className="t-section-title">{config.galleryTitle}</h2>
            <p className="t-section-sub">{config.gallerySubtitle}</p>
          </div>
          <div className="t-gallery-grid">
            {chapters.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                className="t-gallery-card"
                onClick={() => switchView('storybook', idx)}
              >
                <div className="t-gallery-thumb">
                  <img src={ch.image} alt={ch.alt} loading="lazy" />
                  <span className="t-gallery-badge">
                    Scene {idx + 1} · {ch.numeral}
                  </span>
                </div>
                <div className="t-gallery-body">
                  <span className="text-[0.72rem] uppercase tracking-wider font-semibold text-[var(--vermilion-soft)]">
                    {ch.mood}
                  </span>
                  <h3 className="m-0 text-lg text-[#fff5df]">{ch.title}</h3>
                  <p className="editorial-serif m-0 text-[1.05rem] text-[var(--text-dim)] flex-1">
                    {ch.summary}
                  </p>
                  <span className="mt-2 text-xs font-semibold text-[var(--gold-bright)]">
                    Open Interactive Scene →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* CHARACTERS */}
      {view === 'characters' && (
        <section className="t-section">
          <div className="t-section-header">
            <p className="bb-kicker">Dramatis Personae &amp; Symbols</p>
            <h2 className="t-section-title">Who Appears in the Tale</h2>
            <p className="t-section-sub">{config.charactersSubtitle}</p>
          </div>
          <div className="t-char-grid">
            {characters.map((c) => (
              <article key={c.name} className="t-char-card">
                <div className="t-char-portrait">
                  <img
                    src={c.image}
                    alt={c.name}
                    style={{ objectPosition: c.position }}
                    loading="lazy"
                  />
                  <span className="t-char-pill">{c.role}</span>
                </div>
                <div className="t-char-body">
                  <h3>{c.name}</h3>
                  <p className="editorial-serif m-0 text-[1.08rem] leading-relaxed text-[#36291d]">
                    {c.description}
                  </p>
                  <p className="t-char-cue">
                    <strong>How to spot:</strong> {c.visualCue}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* WISDOM & QUIZ */}
      {view === 'wisdom' && (
        <section className="t-section">
          <div className="t-section-header">
            <p className="bb-kicker">Reflections &amp; Scriptural Heritage</p>
            <h2 className="t-section-title">{config.wisdomTitle}</h2>
            <p className="t-section-sub">{config.wisdomSubtitle}</p>
          </div>

          <div className="t-allegory-grid">
            {allegories.map((item) => (
              <article key={item.title} className="t-allegory-card">
                <div className="t-allegory-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="mb-2 text-[var(--gold-bright)]">{item.title}</h3>
                <p className="editorial-serif m-0 text-[1.08rem] text-[var(--text-dim)] leading-relaxed">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div className="t-tradition">
            <h3 className="mb-4 text-[#fff5df]">{config.traditionTitle}</h3>
            <div className="t-tradition-cols">
              {config.traditionCols.map((col) => (
                <div key={col.heading}>
                  <h4 className="mb-2 text-sm text-[var(--gold-bright)]">{col.heading}</h4>
                  <p className="editorial-serif m-0 text-[1.08rem] text-[var(--text-dim)] leading-relaxed">
                    {col.body}
                  </p>
                </div>
              ))}
            </div>
            {config.sourceUrl && config.sourceLabel && (
              <p className="mt-5 mb-0 border-t border-[rgba(213,169,78,0.2)] pt-4 text-sm text-[var(--text-dim)]">
                Source reference:{' '}
                <a
                  href={config.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--gold-bright)] underline"
                >
                  {config.sourceLabel}
                </a>
              </p>
            )}
          </div>

          <div className="parchment-panel t-quiz-panel">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-5 pb-3 border-b border-[rgba(160,125,65,0.3)]">
              <div>
                <p className="bb-kicker text-[var(--vermilion)] m-0 mb-1">Test Your Eye</p>
                <h3 className="m-0 text-2xl text-[#1f140c]">Pictorial Story Quiz</h3>
              </div>
              <span className="text-xs font-bold text-[#1e6e7e] bg-[rgba(30,110,126,0.1)] px-3 py-1 rounded-full">
                {quizIndex >= quizQuestions.length
                  ? 'Complete'
                  : `Question ${quizIndex + 1} of ${quizQuestions.length}`}
              </span>
            </div>

            {quizIndex >= quizQuestions.length ? (
              <div className="text-center py-6">
                <p className="font-[var(--font-display)] text-4xl font-bold text-[var(--vermilion)] mb-2">
                  {quizScore} / {quizQuestions.length}
                </p>
                <p className="editorial-serif text-xl text-[#221810] mb-5">
                  {quizScore === quizQuestions.length
                    ? config.perfectScoreMsg
                    : quizScore >= 3
                    ? config.goodScoreMsg
                    : config.lowScoreMsg}
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setQuizIndex(0)
                    setQuizScore(0)
                    setQuizPicked(null)
                  }}
                >
                  Play Quiz Again
                </button>
              </div>
            ) : (
              <div className="t-quiz-layout">
                <img src={currentQuiz.image} alt={currentQuiz.alt} className="t-quiz-thumb" />
                <div>
                  <h4 className="editorial-serif m-0 mb-4 text-xl font-semibold text-[#221810]">
                    {currentQuiz.question}
                  </h4>
                  <div className="flex flex-col gap-2.5">
                    {currentQuiz.options.map((opt, i) => {
                      const answered = quizPicked !== null
                      const isCorrect = i === currentQuiz.answerIndex
                      const isWrong = quizPicked === i && !isCorrect
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={answered}
                          className={`t-quiz-opt${
                            answered && isCorrect ? ' is-correct' : isWrong ? ' is-wrong' : ''
                          }`}
                          onClick={() => {
                            setQuizPicked(i)
                            if (i === currentQuiz.answerIndex) setQuizScore((s) => s + 1)
                          }}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>

                  {quizPicked !== null && (
                    <>
                      <p className="mt-4 p-3 rounded-lg bg-[rgba(213,169,78,0.16)] text-sm text-[#2e2217]">
                        <strong>{quizPicked === currentQuiz.answerIndex ? 'Correct! ' : 'Not quite. '}</strong>
                        {currentQuiz.explanation}
                      </p>
                      <button
                        type="button"
                        className="t-folio-nav primary mt-2"
                        onClick={() => {
                          setQuizIndex((q) => q + 1)
                          setQuizPicked(null)
                        }}
                      >
                        {quizIndex === quizQuestions.length - 1 ? 'See Final Score' : 'Next Question →'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {lightboxOpen && (
        <div
          className="t-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            aria-label="Close full-screen painting"
            className="absolute top-5 right-6 w-11 h-11 rounded-full border border-[var(--gold-bright)] bg-[#0e1c24] text-[var(--gold-bright)] text-2xl cursor-pointer"
            onClick={() => setLightboxOpen(false)}
          >
            ×
          </button>
          <figure className="m-0 text-center" onClick={(e) => e.stopPropagation()}>
            <img src={chapter.image} alt={chapter.alt} />
            <figcaption className="editorial-serif mt-3 text-lg text-[var(--text-light)]">
              Scene {chapterIndex + 1}: {chapter.title} — {chapter.mood}
            </figcaption>
          </figure>
        </div>
      )}

      {toast && (
        <div className="t-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  )
}
