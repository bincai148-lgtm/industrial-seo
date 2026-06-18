import type { Metadata } from "next"
import Breadcrumb from "@/components/Breadcrumb"
import blogPosts from "@/data/blog.json"

export const revalidate = 86400

export const metadata: Metadata = {
  title: "Icesnow Ice Machine Blog & Buying Guides | Industrial Ice Makers",
  description: "Expert guides on industrial ice machines, flake ice, tube ice, block ice makers. Learn about ice production, maintenance, applications, and buying tips from Icesnow.",
}

const categories = ["All", "Buying Guide", "Industry Insight", "Technical", "Application Guide"]

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function excerpt(html: string, maxLen = 160): string {
  const plain = html.replace(/<[^>]+>/g, "").trim()
  if (plain.length <= maxLen) return plain
  return plain.slice(0, maxLen).replace(/\s+\S*$/, "") + "..."
}

export default function BlogPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

      <h1 className="text-3xl font-bold mb-2">Icesnow Ice Machine Blog & Buying Guides</h1>
      <p className="text-gray-600 mb-8 text-lg">
        Expert insights on industrial ice machines, applications, maintenance, and buying advice for your business.
      </p>

      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Category filter">
        {categories.map((cat) => (
          <button
            key={cat}
            data-category={cat === "All" ? "" : cat}
            className="category-filter-btn px-4 py-1.5 rounded-full text-sm border border-gray-300 hover:bg-blue-50 hover:border-blue-300 transition-colors data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:border-blue-600"
            data-active={cat === "All" ? "true" : "false"}
            onClick={(e) => {
              const buttons = document.querySelectorAll(".category-filter-btn")
              buttons.forEach((b) => b.setAttribute("data-active", "false"))
              e.currentTarget.setAttribute("data-active", "true")

              const selected = e.currentTarget.getAttribute("data-category") || ""
              document.querySelectorAll<HTMLElement>(".blog-card").forEach((card) => {
                card.style.display =
                  !selected || card.getAttribute("data-category") === selected ? "" : "none"
              })
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blogPosts.map((post) => (
          <a
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="blog-card group border rounded-lg p-6 hover:shadow-md transition-shadow"
            data-category={post.category}
          >
            <span className="inline-block text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full mb-3">
              {post.category}
            </span>
            <h2 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors">
              {post.title}
            </h2>
            <div className="text-xs text-gray-400 mb-3">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="mx-2">&middot;</span>
              <span>{post.readTime} min read</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              {excerpt(post.content)}
            </p>
          </a>
        ))}
      </div>
    </main>
  )
}
