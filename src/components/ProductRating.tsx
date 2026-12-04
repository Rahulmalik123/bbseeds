import type { Product } from '../types'

type ProductRatingProps = Pick<Product, 'rating' | 'reviewCount'> & {
  isCard?: boolean
}

export function ProductRating({ rating, reviewCount, isCard = false }: ProductRatingProps) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5

  return (
    <div
      className={
        isCard
          ? 'mx-2 mt-[5px] flex items-center justify-center gap-2 md:mx-3 md:mt-[9px]'
          : 'mt-2.5 flex items-center gap-2'
      }
      aria-label={`${rating.toFixed(1)} out of 5, sample rating`}
    >
      <span
        className={`inline-flex gap-px leading-none ${
          isCard ? 'text-[13px] md:text-[16px]' : 'text-[12px]'
        }`}
        aria-hidden="true"
      >
        {Array.from({ length: 5 }, (_, index) => {
          const starClass =
            index < fullStars
              ? 'text-gold'
              : index === fullStars && hasHalfStar
                ? 'bg-[linear-gradient(90deg,var(--color-gold)_50%,var(--color-rating-empty)_50%)] bg-clip-text text-transparent'
                : 'text-rating-empty'

          return (
            <span className={starClass} key={index}>
              ★
            </span>
          )
        })}
      </span>
      <span className={isCard ? 'hidden' : 'text-[10px] text-muted'}>
        {rating.toFixed(1)} <span className="text-muted-soft">({reviewCount})</span>
      </span>
    </div>
  )
}
