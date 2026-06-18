import { Link } from '@/lib/i18n/navigation'

export interface Crumb {
  label: string
  href?: string
}

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        return (
          <span key={i}>
            {i > 0 && <span className="mx-2">/</span>}
            {isLast || !item.href ? (
              <span className={isLast ? "text-gray-800" : ""}>{item.label}</span>
            ) : (
              <Link href={item.href} className="hover:text-blue-600">
                {item.label}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
