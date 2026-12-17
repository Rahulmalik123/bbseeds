type HighlightIconName = 'quality' | 'varieties' | 'support' | 'local'

type Highlight = {
  heading: string
  text: string
  icon: HighlightIconName
}

const leftHighlights: Highlight[] = [
  {
    heading: 'Quality-Checked Seeds',
    text: 'Purity and germination checked.',
    icon: 'quality',
  },
  {
    heading: 'Wheat & Paddy Options',
    text: 'Choices to fit your sowing plan.',
    icon: 'varieties',
  },
]

const rightHighlights: Highlight[] = [
  {
    heading: 'Farmer Support',
    text: 'Practical help through the season.',
    icon: 'support',
  },
  {
    heading: 'Rooted in Haryana',
    text: 'Local knowledge. Farmer-first service.',
    icon: 'local',
  },
]

function HighlightIcon({ name }: { name: HighlightIconName }) {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === 'quality' && (
        <>
          <path d="m12 3 7 3v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z" />
          <path d="m8.5 11.8 2.2 2.2 4.8-5" />
        </>
      )}
      {name === 'varieties' && (
        <>
          <path d="M12 21v-9" />
          <path d="M12 15c-4.5 0-7-2.5-7-7 4.5 0 7 2.5 7 7Z" />
          <path d="M12 12c0-4.5 2.5-7 7-7 0 4.5-2.5 7-7 7Z" />
        </>
      )}
      {name === 'support' && (
        <>
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-5.2a7.5 7.5 0 1 1 17-4.3Z" />
          <path d="M8 11h.01M12 11h.01M16 11h.01" />
        </>
      )}
      {name === 'local' && (
        <>
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.2" />
        </>
      )}
    </svg>
  )
}

function HighlightItem({
  highlight,
  alignTowardImage = false,
}: {
  highlight: Highlight
  alignTowardImage?: boolean
}) {
  return (
    <article
      className={`flex items-start gap-3 text-left ${
        alignTowardImage ? 'lg:flex-row-reverse lg:gap-4 lg:text-right' : 'lg:gap-4'
      }`}
    >
      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gold-pale text-[#1f5d35]"
      >
        <HighlightIcon name={highlight.icon} />
      </span>
      <div>
        <h3 className="m-0 text-[16px] leading-[1.3] font-bold text-ink md:text-[18px]">
          {highlight.heading}
        </h3>
        <p className="mt-1.5 mb-0 text-[14px] leading-[1.5] text-muted md:text-[15px]">
          {highlight.text}
        </p>
      </div>
    </article>
  )
}

export function SeedHighlightsSection() {
  return (
    <section
      className="bg-white px-[6%] py-10 md:py-14 lg:px-[9%] lg:py-[76px]"
      aria-labelledby="seed-highlights-heading"
    >
      <h2 id="seed-highlights-heading" className="sr-only">
        Seed quality and farmer support
      </h2>
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(300px,1.3fr)_minmax(0,1fr)] lg:gap-x-5">
        <div className="order-2 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-9">
          {leftHighlights.map((highlight) => (
            <HighlightItem
              alignTowardImage
              highlight={highlight}
              key={highlight.heading}
            />
          ))}
        </div>
        <img
          className="order-1 mx-auto block h-auto w-full max-w-[470px] object-contain lg:order-2"
          src="/image.png"
          alt="Sacks of paddy and wheat grains with wheat ears"
          loading="lazy"
          decoding="async"
        />
        <div className="order-3 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-9">
          {rightHighlights.map((highlight) => (
            <HighlightItem highlight={highlight} key={highlight.heading} />
          ))}
        </div>
      </div>
    </section>
  )
}
