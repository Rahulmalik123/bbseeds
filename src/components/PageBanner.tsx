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
      className="page-banner"
      aria-labelledby={titleId}
      aria-label={titleId ? undefined : ariaLabel ?? title}
    >
      <img className="page-banner-image" src={backgroundImage} alt={backgroundAlt} />
      <div className="page-banner-copy">
        <PageBreadcrumb items={breadcrumbs} />
        <h1 id={titleId}>{title}</h1>
      </div>
    </section>
  )
}
