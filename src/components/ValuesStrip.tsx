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
  [
    'https://www.sgs.com/-/media/sgscorp/images/temporary/hero-agricultural-commodities-testing-1600px.cdn.en-CA.png',
    'Agricultural commodities and seed quality testing',
  ],
  [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUSxiVtmF8l881C_tsCnh5YCpThjuhZf8xpXOK4_EYN7gVUYDpMjihawM&s=10',
    'Seed testing laboratory inspection',
  ],
  [
    'https://4.imimg.com/data4/IO/UQ/MY-2581604/grain-testing-laboratory-500x500.jpeg',
    'Grain and seed testing laboratory',
  ],
  [
    'https://content.jdmagicbox.com/v2/comp/dhanbad/l3/9999px326.x326.200921160418.y7l3/catalogue/rexeon-solutions-pvt-ltd-combined-bldg-road-dhanbad-laboratory-testing-for-chemicals-g74vc1fuwo.jpg',
    'Laboratory quality assurance testing',
  ],
  [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWfzOUmHxW-Nh23Z9WNLvhLq9q2gM8xAGVTNeh2G9v8sgv7A_eNh6Apfg&s=10',
    'Seed purity and germination testing',
  ],
  [
    'https://alphatesthouse.com/images/services/ser19-1.jpg',
    'Seed sample analysis in testing lab',
  ],
  [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLPL8Acc0pEO1afSVlY4KlZ1Vl-V5IkmFmZorr6m91BJsCpnkLHasrPaFP&s=10',
    'Certified agricultural seed testing facility',
  ],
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
    <section className="bg-section text-ink" aria-labelledby="quality-heading">
      <div className="min-h-auto px-[6%] pt-[42px] pb-[38px] text-center md:min-h-[372px] md:px-[5%] md:pt-[58px] md:pb-[52px] lg:px-[9%]">
        <div className="quality-heading" key={activeMessage}>
          <h2
            id="quality-heading"
            className="m-0 flex h-auto items-center justify-center font-display text-[24px] leading-[1.18] text-ink md:h-[54px] md:text-[clamp(32px,4vw,46px)] md:leading-[1.08]"
          >
            {message.heading}
          </h2>
          <p className="mx-auto mt-2.5 mb-[18px] h-auto max-w-[340px] text-[12.5px] leading-[1.5] text-muted md:mt-3 md:mb-7 md:h-12 md:max-w-[740px] md:text-[14px] md:leading-[1.7]">
            {message.text}
          </p>
        </div>
        <div
          ref={galleryRef}
          className={`quality-gallery h-[170px] touch-pan-x touch-pan-y select-none overflow-x-auto overflow-y-hidden [mask-image:linear-gradient(to_right,transparent_0,black_3%,black_97%,transparent_100%)] [scrollbar-width:none] md:h-[196px] [&::-webkit-scrollbar]:hidden ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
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
          <div className="flex h-[170px] w-max gap-4 md:h-[196px]">
            {LAB_IMAGES.concat(LAB_IMAGES).map(([src, alt], index) => (
              <figure
                className="m-0 h-[170px] w-[238px] shrink-0 overflow-hidden rounded-xl bg-photo-placeholder md:h-[196px] md:w-[clamp(280px,29vw,390px)]"
                key={`${src}-${index}`}
              >
                <img className="block h-full w-full object-cover" src={src} alt={alt} draggable={false} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
