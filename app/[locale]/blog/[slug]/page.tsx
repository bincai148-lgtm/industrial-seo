import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Breadcrumb from "@/components/Breadcrumb"
import { SITE_URL } from "@/lib/constants"
import { breadcrumbJsonLd } from "@/seo/json-ld"
import blogPosts from "@/data/blog.json"

export const revalidate = 86400

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  return locales.flatMap((locale: string) =>
    blogPosts.map((post) => ({ locale, slug: post.slug }))
  )
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function articleJsonLd(post: (typeof blogPosts)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.description,
    "datePublished": post.date,
    "author": {
      "@type": "Organization",
      "name": "Icesnow Ice Machines",
    },
    "publisher": {
      "@type": "Organization",
      "name": "Icesnow Ice Machines",
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_URL}/en/blog/${post.slug}`,
    },
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return {}
  }

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/blog/${slug}`
  }

  return {
    title: post.title + " | Icesnow Ice Machines",
    description: post.description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/blog/${slug}`,
      languages,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = blogPosts.filter(
    (p) => p.category === post.category && p.slug !== post.slug
  ).slice(0, 3)

  const articleLd = articleJsonLd(post)
  const breadcrumbLd = breadcrumbJsonLd([
    { name: "Home", url: `${SITE_URL}/${locale}` },
    { name: "Blog", url: `${SITE_URL}/${locale}/blog` },
    { name: post.title, url: `${SITE_URL}/${locale}/blog/${slug}` },
  ])

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <Breadcrumb
        items={[
          { label: "Home", href: `/${locale}` },
          { label: "Blog", href: `/${locale}/blog` },
          { label: post.title },
        ]}
      />

      <span className="inline-block text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full mb-4">
        {post.category}
      </span>

      <h1 className="text-3xl font-bold mb-3">{post.title}</h1>

      <div className="text-sm text-gray-400 mb-8">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span className="mx-2">&middot;</span>
        <span>{post.readTime} min read</span>
      </div>

      <article
        className="prose prose-slate max-w-none prose-headings:scroll-mt-20"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {relatedPosts.length > 0 && (
        <section className="mt-16 pt-8 border-t">
          <h2 className="text-xl font-semibold mb-4">Related Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPosts.map((rp) => (
              <a
                key={rp.slug}
                href={`/${locale}/blog/${rp.slug}`}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow group"
              >
                <span className="text-xs text-blue-600 font-medium">{rp.category}</span>
                <h3 className="text-sm font-medium mt-1 group-hover:text-blue-600 transition-colors">
                  {rp.title}
                </h3>
                <div className="text-xs text-gray-400 mt-1">
                  <time dateTime={rp.date}>{formatDate(rp.date)}</time>
                  <span className="mx-1">&middot;</span>
                  <span>{rp.readTime} min read</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
