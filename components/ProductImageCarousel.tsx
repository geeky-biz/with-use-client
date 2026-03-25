'use client'

import Image from 'next/image'

export default function ProductImageCarousel({
  images,
  title,
}: {
  images: string[]
  title: string
}) {
  return (
    <div className="mb-3 relative">
      {/* Scrollable strip — CSS scroll-snap, no JS */}
      <div
        className="flex overflow-x-auto snap-x snap-mandatory rounded-lg gap-1"
        style={{ scrollbarWidth: 'none' }}
      >
        {images.map((src, i) => (
          <div key={i} className="snap-start shrink-0 w-full relative h-36 bg-slate-100 rounded-lg overflow-hidden">
            <Image
              src={src}
              alt={`${title} ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 300px"
            />
          </div>
        ))}
      </div>

      {/* Dot indicators (static — no JS to update them) */}
      {images.length > 1 && (
        <div className="flex justify-center gap-1 mt-1.5">
          {images.map((_, i) => (
            <span
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-slate-500' : 'bg-slate-200'}`}
            />
          ))}
        </div>
      )}

      {/* Hint label */}
      <span className="absolute top-1.5 right-1.5 bg-black/40 text-white text-[10px] px-1.5 py-0.5 rounded font-mono">
        CSS only
      </span>
    </div>
  )
}
