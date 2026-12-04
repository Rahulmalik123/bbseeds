import { PageBreadcrumb } from './PageBreadcrumb'

type BreadcrumbItem = {
  label: string
  href?: string
}

type PageBannerProps = {
  title: string
  titleId?: string
  breadcrumbs: BreadcrumbItem[]
  backgroundImage?: string
  backgroundAlt?: string
  ariaLabel?: string
}

export function PageBanner({
  title,
  titleId,
  breadcrumbs,
  backgroundImage = '/hero-field-sowing.jpg',
  backgroundAlt = '',
  ariaLabel,
}: PageBannerProps) {
  return (
    <section
      className="relative flex min-h-[165px] items-center justify-center overflow-hidden bg-photo-placeholder px-[6%] py-7 text-white md:min-h-[210px] md:px-[5%] md:py-10 lg:min-h-[240px] lg:px-[9%] lg:py-12"
      aria-labelledby={titleId}
      aria-label={titleId ? undefined : ariaLabel ?? title}
    >
      <img
        className="absolute inset-0 h-full w-full object-cover object-[center_58%]"
        src={backgroundImage}
        alt={backgroundAlt}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(23,23,21,0.74),rgba(23,23,21,0.28))]"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center text-center">
        <PageBreadcrumb items={breadcrumbs} />
        <h1
          id={titleId}
          className="m-0 font-display text-[clamp(24px,6.8vw,32px)] leading-[1.05] md:text-[clamp(36px,5vw,58px)]"
        >
          {title}
        </h1>
      </div>
    </section>
  )
}
