'use client'

import Slider from 'react-slick'
import Image from 'next/image'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

export default function ProductImageCarouselClient({
  images,
  title,
}: {
  images: string[]
  title: string
}) {
  const settings = {
    dots: images.length > 1,
    infinite: false,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: images.length > 1,
  }

  return (
    <div className="mb-3 relative [&_.slick-dots]:!bottom-1.5 [&_.slick-dots_li_button:before]:!text-white [&_.slick-dots_li_button:before]:![font-size:6px] [&_.slick-prev]:!left-1 [&_.slick-next]:!right-1 [&_.slick-prev]:!z-10 [&_.slick-next]:!z-10 [&_.slick-prev:before]:!text-sm [&_.slick-next:before]:!text-sm">
      <Slider {...settings}>
        {images.map((src, i) => (
          <div key={i}>
            <div className="relative h-36 rounded-lg overflow-hidden bg-slate-100">
              <Image
                src={src}
                alt={`${title} ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 300px"
              />
            </div>
          </div>
        ))}
      </Slider>

    </div>
  )
}
