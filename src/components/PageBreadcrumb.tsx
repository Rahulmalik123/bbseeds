type BreadcrumbItem = {
  label: string
  href?: string
}

type PageBreadcrumbProps = {
  items: BreadcrumbItem[]
}

export function PageBreadcrumb({ items }: PageBreadcrumbProps) {
  return (
    <nav className="page-breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span className="page-breadcrumb-item" key={`${item.label}-${index}`}>
          {item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}
          {index < items.length - 1 && <span className="page-breadcrumb-separator" aria-hidden="true">&gt;</span>}
        </span>
      ))}
    </nav>
  )
}
