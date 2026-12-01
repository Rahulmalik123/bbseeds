import { useEffect, useRef, useState, type PointerEvent } from 'react'

type HeroMessage = {
  language: 'en' | 'hi'
  eyebrow: string
  firstLine: string
  secondLine: string
  highlight: string
  description: string
}

const heroSlides = [
  '/hero-seed-in-hand.jpg',
  '/hero-field-sowing.jpg',
  '/hero-farmers-planting.webp',
]

const heroMessages: HeroMessage[] = [
  {
    language: 'en',
    eyebrow: 'QUALITY SEEDS. BETTER HARVESTS.',
    firstLine: 'Sow today.',
    secondLine: 'Grow ',
    highlight: 'better.',
    description:
      'Quality seeds and thoughtful growing essentials to help every garden grow strong.',
  },
  {
    language: 'hi',
    eyebrow: 'अच्छे बीज। बेहतर पैदावार।',
    firstLine: 'आज बोएँ।',
    secondLine: 'बेहतर ',
    highlight: 'उगाएँ।',
    description:
      'हर बगीचे को फलने-फूलने में मदद देने वाले बेहतरीन बीज और सोच-समझकर चुनी गई बागवानी सामग्री।',
  },
]

const SWIPE_THRESHOLD_PX = 40

export function HeroSection() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0)
  const [activeHeroMessageIndex, setActiveHeroMessageIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const swipeStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null)
  const activeHeroMessage = heroMessages[activeHeroMessageIndex]

  function goToSlide(nextIndex: number) {
    const normalizedIndex = (nextIndex + heroSlides.length) % heroSlides.length
    setActiveHeroSlide(normalizedIndex)
    setActiveHeroMessageIndex(normalizedIndex % heroMessages.length)
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveHeroSlide((slide) => (slide + 1) % heroSlides.length)
      setActiveHeroMessageIndex((message) => (message + 1) % heroMessages.length)
    }, 3000)

    return () => window.clearInterval(intervalId)
  }, [activeHeroSlide])

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    if (event.target instanceof Element && event.target.closest('.hero-pagination')) return

    swipeStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    }
    setIsDragging(true)
  }

  function handlePointerUp(event: PointerEvent<HTMLElement>) {
    const start = swipeStartRef.current
    if (!start || start.pointerId !== event.pointerId) return

    swipeStartRef.current = null
    setIsDragging(false)

    const deltaX = event.clientX - start.x
    const deltaY = event.clientY - start.y
    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return
    }

    if (deltaX < 0) {
      goToSlide(activeHeroSlide + 1)
    } else {
      goToSlide(activeHeroSlide - 1)
    }
  }

  function handlePointerCancel() {
    swipeStartRef.current = null
    setIsDragging(false)
  }

  return (
    <section
      className={`hero${isDragging ? ' is-dragging' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      {heroSlides.map((slide, index) => (
        <img
          key={slide}
          className={index === activeHeroSlide ? 'hero-photo is-active' : 'hero-photo'}
          src={slide}
          alt=""
          aria-hidden="true"
          draggable={false}
        />
      ))}
      <div
        className="hero-copy"
        key={`${activeHeroSlide}-${activeHeroMessageIndex}`}
        lang={activeHeroMessage.language}
      >
        <div className="eyebrow">
          <span className="eyebrow-line" /> {activeHeroMessage.eyebrow}
        </div>
        <h1>
          <span className="hero-heading-line">
            <span className="hero-heading-text hero-heading-text--first">
              {activeHeroMessage.firstLine}
            </span>
          </span>
          <span className="hero-heading-line">
            <span className="hero-heading-text hero-heading-text--second">
              {activeHeroMessage.secondLine}
              <em>{activeHeroMessage.highlight}</em>
            </span>
          </span>
        </h1>
        <p>{activeHeroMessage.description}</p>
      </div>
      <div className="hero-pagination" role="group" aria-label="Choose a hero slide">
        {heroSlides.map((slide, index) => (
          <button
            key={slide}
            className={index === activeHeroSlide ? 'hero-slide-dot is-active' : 'hero-slide-dot'}
            type="button"
            aria-label={`Show hero slide ${index + 1}`}
            aria-pressed={index === activeHeroSlide}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </section>
  )
}
