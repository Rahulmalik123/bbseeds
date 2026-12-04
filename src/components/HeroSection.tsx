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
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRQDzY6ZQxDgBa_C1wFSwb0PPC516qzRqigXJc732WOejLyMIaLgl5U-M&s=10',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8TUeo8CjJovE_DqXimafwdbP6PZg_yN2P23T9VJpd5cT8yFWy8LbEzUs&s=10',
  'https://media.telanganatoday.com/wp-content/uploads/2021/10/Paddy.jpg',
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
      className={`hero relative isolate flex min-h-[500px] touch-pan-y select-none flex-col overflow-hidden bg-hero-background px-[6%] pt-0 pb-[90px] md:min-h-[600px] md:flex-row md:items-center md:px-[5%] md:pt-[30px] md:pb-[100px] lg:min-h-[640px] lg:px-[7.2%] lg:pt-[34px] ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      {heroSlides.map((slide, index) => (
        <img
          key={slide}
          className={`hero-photo absolute inset-0 z-0 h-full w-full select-none object-cover object-center transition-opacity duration-900 ${
            index === activeHeroSlide ? 'is-active opacity-100' : 'opacity-0'
          }`}
          src={slide}
          alt=""
          aria-hidden="true"
          draggable={false}
        />
      ))}
      <div
        className="hero-copy relative z-[2] w-full pt-12 md:w-[min(74%,650px)] md:pt-[60px] md:pb-7 md:pl-[3.2%] lg:w-[min(62%,720px)] lg:pt-10"
        key={`${activeHeroSlide}-${activeHeroMessageIndex}`}
        lang={activeHeroMessage.language}
      >
        <div className="flex items-center gap-[9px] text-[9px] font-bold tracking-[1.35px] text-gold-wash">
          <span className="h-px w-[22px] bg-gold-strong" /> {activeHeroMessage.eyebrow}
        </div>
        <h1 className="mt-3.5 mb-2.5 font-display text-[clamp(30px,8.5vw,38px)] leading-[1.2] font-normal tracking-[-1px] text-white md:mt-[22px] md:mb-[17px] md:text-[clamp(44px,7vw,54px)] md:leading-[1.16] md:tracking-[-2.2px] lg:text-[clamp(48px,5vw,72px)]">
          <span className="-my-1 block overflow-hidden py-1">
            <span className="hero-heading-text hero-heading-text--first">
              {activeHeroMessage.firstLine}
            </span>
          </span>
          <span className="-my-1 block overflow-hidden py-1">
            <span className="hero-heading-text hero-heading-text--second">
              {activeHeroMessage.secondLine}
              <em className="italic text-gold-highlight">{activeHeroMessage.highlight}</em>
            </span>
          </span>
        </h1>
        <p className="mt-0 mb-4 w-[93%] max-w-[330px] text-[13px] leading-[1.5] text-copy-light md:mb-[26px] md:w-auto md:max-w-[390px] md:text-[14px] md:leading-[1.65]">
          {activeHeroMessage.description}
        </p>
      </div>
      <div
        className="absolute bottom-[43px] left-1/2 z-[3] flex -translate-x-1/2 items-center gap-1.5 md:bottom-[46px]"
        role="group"
        aria-label="Choose a hero slide"
      >
        {heroSlides.map((slide, index) => (
          <button
            key={slide}
            className={`h-2 w-2 cursor-pointer rounded-full border p-0 transition-all duration-180 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-cream ${
              index === activeHeroSlide
                ? 'scale-[1.08] border-hero-dot bg-hero-dot'
                : 'border-[rgba(244,244,245,0.55)] bg-transparent'
            }`}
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
