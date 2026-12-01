import type { Product } from '../types'

type ProductRatingProps = Pick<Product, 'rating' | 'reviewCount'>

export function ProductRating({ rating, reviewCount }: ProductRatingProps) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5

  return (
    <div
      className="product-rating"
      aria-label={`${rating.toFixed(1)} out of 5, sample rating`}
    >
      <span className="rating-stars" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => {
          const starClass =
            index < fullStars
              ? 'rating-star is-filled'
              : index === fullStars && hasHalfStar
                ? 'rating-star is-half'
                : 'rating-star is-empty'

          return (
            <span className={starClass} key={index}>
              ★
            </span>
          )
        })}
      </span>
      <span className="rating-score">
        {rating.toFixed(1)} <span>({reviewCount})</span>
      </span>
    </div>
  )
}
