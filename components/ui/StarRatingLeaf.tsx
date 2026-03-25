'use client'

import ReactStars from '@stack-pulse/react-star-rating'

export default function StarRatingLeaf({ rating }: { rating: number }) {
  return (
    <ReactStars
      value={rating}
      edit={false}
      isHalf
      size={20}
      activeColor="#f59e0b"
      color="#e2e8f0"
    />
  )
}
