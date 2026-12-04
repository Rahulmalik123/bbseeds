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
      className={`grid grid-cols-1 items-stretch gap-[26px] bg-section px-[7%] py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] md:gap-8 md:px-[5%] md:py-12 lg:gap-[clamp(36px,6vw,84px)] lg:px-[9%] lg:py-14 ${
        isVisible ? 'about-section is-visible' : 'about-section'
      }`}
      id="story"
      aria-labelledby="about-heading"
    >
      <div className="about-image-wrap flex items-center justify-center overflow-hidden bg-transparent">
        <img
          className="block h-auto max-h-[540px] w-full object-contain md:max-h-[640px] lg:max-h-[800px]"
          src="/seed-packets/image%20copy%203.png"
          alt="Farmer holding Bhalsi Brother Seeds Wheat Seed bag"
        />
      </div>
      <div className="about-copy block md:flex md:flex-col md:justify-center">
        <h2
          id="about-heading"
          className="mt-0 mb-[18px] font-display text-[clamp(24px,6.5vw,30px)] leading-[1.15] font-normal tracking-[-0.5px] text-ink md:text-[clamp(34px,3.3vw,44px)] md:leading-[1.08]"
        >
          <span className="text-gold-dark">Welcome to</span>
          <br />
          Bhalsi Brother Seeds
        </h2>
        <p className="m-0 text-[15.5px] leading-[1.65] text-muted md:text-[clamp(14px,1.15vw,17px)] md:leading-[1.8]">
          Established in 2025 in Village Bhalsi, Teh. Madlauda, Distt. Panipat, Haryana, Bhalsi
          Brother Seeds is committed to supporting farmers with high-quality hybrid seeds and
          sustainable farming solutions. We focus on dependable seed varieties and practical growing
          guidance to help growers build healthier, stronger harvests. Every seed is selected with
          care to help farmers grow with confidence, season after season. Specializing in
          high-germination Wheat and Paddy seed varieties, each batch undergoes strict laboratory
          testing for purity, vigor, and disease resistance across Haryana and neighboring regions.
        </p>
        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="rounded-xl border border-gold-border bg-white/85 p-4">
            <h3 className="mt-0 mb-1 text-[15px] font-bold text-ink md:text-[16px]">
              Lab-Tested Purity
            </h3>
            <p className="m-0 text-[13.5px] leading-[1.55] text-muted md:text-[14px]">
              Every wheat &amp; paddy lot is checked for high germination and uniform crop stand.
            </p>
          </div>
          <div className="rounded-xl border border-gold-border bg-white/85 p-4">
            <h3 className="mt-0 mb-1 text-[15px] font-bold text-ink md:text-[16px]">
              Farmer-First Guidance
            </h3>
            <p className="m-0 text-[13.5px] leading-[1.55] text-muted md:text-[14px]">
              Practical field support from sowing to harvest for stronger, higher-yield crops.
            </p>
          </div>
        </div>
        <a
          className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-[19px] bg-[#1f5d35] px-[18px] text-[12px] font-bold tracking-[0.2px] text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-forest-hover [&_svg]:h-4 [&_svg]:w-4 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-[1.5]"
          href="/contact"
        >
          Enquiry Now <ArrowIcon />
        </a>
      </div>
    </section>
  )
}
