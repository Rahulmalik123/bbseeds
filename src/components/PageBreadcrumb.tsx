type BreadcrumbItem = {
  label: string
  href?: string
}

type PageBreadcrumbProps = {
  items: BreadcrumbItem[]
}

export function PageBreadcrumb({ items }: PageBreadcrumbProps) {
  return (
    <nav
      className="mb-2 flex w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-2 text-[13.5px] font-semibold text-white md:mb-2.5 md:text-[18px]"
      aria-label="Breadcrumb"
    >
      {items.map((item, index) => (
        <span className="inline-flex items-center gap-2" key={`${item.label}-${index}`}>
          {item.href ? (
            <a className="text-white underline underline-offset-[3px]" href={item.href}>
              {item.label}
            </a>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
          {index < items.length - 1 && (
            <span className="page-breadcrumb-separator" aria-hidden="true">
              &gt;
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
