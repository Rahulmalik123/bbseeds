import { useEffect, useRef, useState } from 'react'
import { ArrowIcon } from './icons'

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -100px 0px', threshold: 0.2 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={isVisible ? 'about-section is-visible' : 'about-section'}
      id="story"
      aria-labelledby="about-heading"
    >
      <div className="about-image-wrap">
        <img
          src="/hero-farmers-planting.webp"
          alt="Farmers planting seedlings together in a field"
        />
      </div>
      <div className="about-copy">
        <h2 id="about-heading">
          <span className="about-heading-welcome">Welcome to</span>
          <br />
          Bhalsi Brother Seeds Pvt. Ltd.
        </h2>
        <p>
          Established in 2025 in Hisar, Haryana, Bhalsi Brother Seeds Pvt. Ltd. is committed to
          supporting farmers with high-quality hybrid seeds and sustainable farming solutions.
          We focus on dependable seed varieties and practical growing guidance to help growers
          build healthier, stronger harvests. Every seed is selected with care to help farmers
          grow with confidence, season after season.
        </p>
        <a className="button about-enquiry" href="/contact">Enquiry Now <ArrowIcon /></a>
      </div>
    </section>
  )
}
