"use client"

import { useState } from "react"
import Breadcrumb from "@/components/Breadcrumb"
import blogPosts from "@/data/blog.json"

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
  const [activeCategory, setActiveCategory] = useState("")

  const filtered = activeCategory
    ? blogPosts.filter((post) => post.category === activeCategory)
    : blogPosts

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

      <h1 className="text-3xl font-bold mb-2">Icesnow Ice Machine Blog & Buying Guides</h1>
      <p className="text-gray-600 mb-8 text-lg">
        Expert insights on industrial ice machines, applications, maintenance, and buying advice for your business.
      </p>

      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Category filter">
        {categories.map((cat) => {
          const isActive = cat === "All" ? activeCategory === "" : activeCategory === cat
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat === "All" ? "" : cat)}
              className={`px-4 py-1.5 rounded-full text-sm border transition-colors cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-300 hover:bg-blue-50 hover:border-blue-300"
              }`}
            >
              {cat}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((post) => (
          <a
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group border rounded-lg p-6 hover:shadow-md transition-shadow"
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
