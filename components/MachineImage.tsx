"use client"

import { useState } from "react"
import Image from "next/image"

export default function MachineImage({ src, alt }: { src: string; alt: string }) {
  const [hidden, setHidden] = useState(false)

  if (hidden) return null

  return (
    <div className="mb-6 rounded-xl overflow-hidden border bg-white relative">
      <Image
        src={src}
        alt={alt}
        width={800}
        height={600}
        className="w-full h-auto object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
        loading="lazy"
        onError={() => setHidden(true)}
      />
    </div>
  )
}
