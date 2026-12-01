import { useEffect, useState } from 'react'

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

export function HeroSection() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0)
  const [activeHeroMessageIndex, setActiveHeroMessageIndex] = useState(0)
  const activeHeroMessage = heroMessages[activeHeroMessageIndex]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveHeroSlide((slide) => (slide + 1) % heroSlides.length)
      setActiveHeroMessageIndex((message) => (message + 1) % heroMessages.length)
    }, 3000)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <section className="hero">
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
            onClick={() => {
              setActiveHeroSlide(index)
              setActiveHeroMessageIndex(index % heroMessages.length)
            }}
          />
        ))}
      </div>
    </section>
  )
}
