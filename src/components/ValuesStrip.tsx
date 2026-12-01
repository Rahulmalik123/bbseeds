import { useEffect, useRef, useState, type PointerEvent } from 'react'

const QUALITY_MESSAGES = [
  {
    heading: 'Advanced Testing & Quality Assurance',
    text: 'All our seeds are tested in certified laboratories to ensure high quality, purity, and better yield for farmers.',
  },
  {
    heading: 'उन्नत परीक्षण और गुणवत्ता आश्वासन',
    text: 'हमारे सभी बीज प्रमाणित प्रयोगशालाओं में जाँचे जाते हैं ताकि किसानों को उच्च गुणवत्ता, शुद्धता और बेहतर पैदावार मिले।',
  },
]

const LAB_IMAGES = [
  ['/lab-images/germination-closeup.jpg', 'Seed germination test under laboratory inspection'],
  ['/lab-images/germination-chamber.jpg', 'Seed germination testing chamber'],
  ['/lab-images/germination-test.jpg', 'Seed germination and viability testing'],
  ['/lab-images/seed-testing-lab.png', 'Certified seed testing laboratory'],
  ['/lab-images/icar-seed-lab.jpg', 'Agricultural seed laboratory facility'],
  ['/lab-images/testing-seed-starch.jpg', 'Seed starch quality testing'],
] as const

export function ValuesStrip() {
  const [activeMessage, setActiveMessage] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const galleryRef = useRef<HTMLDivElement>(null)
  const isPausedRef = useRef(false)
  const dragStateRef = useRef<{
    pointerId: number
    startX: number
    startScrollLeft: number
  } | null>(null)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveMessage((current) => (current + 1) % QUALITY_MESSAGES.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let animationFrameId = 0
    let lastTime = performance.now()
    let subPixelCarry = 0

    function step(now: number) {
      const elapsedSeconds = Math.min((now - lastTime) / 1000, 0.1)
      lastTime = now

      if (gallery && !isPausedRef.current) {
        const halfWidth = gallery.scrollWidth / 2
        if (halfWidth > 0) {
          subPixelCarry += elapsedSeconds * 42
          const wholePixels = Math.trunc(subPixelCarry)
          if (wholePixels >= 1) {
            subPixelCarry -= wholePixels
            gallery.scrollLeft += wholePixels
            if (gallery.scrollLeft >= halfWidth) {
              gallery.scrollLeft -= halfWidth
            }
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(step)
    }

    animationFrameId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(animationFrameId)
  }, [])

  function wrapGalleryScroll() {
    const gallery = galleryRef.current
    if (!gallery) return

    const halfWidth = gallery.scrollWidth / 2
    if (halfWidth <= 0) return

    if (gallery.scrollLeft >= halfWidth) {
      gallery.scrollLeft -= halfWidth
    } else if (gallery.scrollLeft <= 0) {
      gallery.scrollLeft += halfWidth
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    isPausedRef.current = true
    if (event.pointerType !== 'mouse' || event.button !== 0) return

    const gallery = galleryRef.current
    if (!gallery) return

    gallery.setPointerCapture(event.pointerId)
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: gallery.scrollLeft,
    }
    setIsDragging(true)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current
    const gallery = galleryRef.current
    if (!drag || !gallery || drag.pointerId !== event.pointerId) return

    const deltaX = event.clientX - drag.startX
    gallery.scrollLeft = drag.startScrollLeft - deltaX

    const halfWidth = gallery.scrollWidth / 2
    if (halfWidth > 0) {
      if (gallery.scrollLeft <= 0) {
        gallery.scrollLeft += halfWidth
        drag.startScrollLeft += halfWidth
      } else if (gallery.scrollLeft >= halfWidth) {
        gallery.scrollLeft -= halfWidth
        drag.startScrollLeft -= halfWidth
      }
    }
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current
    const gallery = galleryRef.current
    if (drag && drag.pointerId === event.pointerId) {
      if (gallery && gallery.hasPointerCapture(event.pointerId)) {
        gallery.releasePointerCapture(event.pointerId)
      }
      dragStateRef.current = null
      setIsDragging(false)
    }
    if (event.pointerType !== 'mouse') {
      isPausedRef.current = false
    }
  }

  const message = QUALITY_MESSAGES[activeMessage]

  return (
    <section className="quality-section" aria-labelledby="quality-heading">
      <div className="quality-content">
        <div className="quality-heading" key={activeMessage}>
          <h2 id="quality-heading">{message.heading}</h2>
          <p>{message.text}</p>
        </div>
        <div
          ref={galleryRef}
          className={`quality-gallery${isDragging ? ' is-dragging' : ''}`}
          aria-label="Seed testing and quality assurance"
          onScroll={wrapGalleryScroll}
          onMouseEnter={() => {
            isPausedRef.current = true
          }}
          onMouseLeave={() => {
            if (!dragStateRef.current) {
              isPausedRef.current = false
            }
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        >
          <div className="quality-gallery-track">
            {LAB_IMAGES.concat(LAB_IMAGES).map(([src, alt], index) => (
              <figure key={`${src}-${index}`}>
                <img src={src} alt={alt} draggable={false} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
