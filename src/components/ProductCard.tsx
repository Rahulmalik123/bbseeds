import type { Product } from '../types'
import { ProductRating } from './ProductRating'

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[14px] border border-border bg-cream shadow-[0_6px_18px_rgba(23,23,21,0.05)] transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(23,23,21,0.09)] md:rounded-[18px]">
      <div className="relative flex h-[175px] w-full shrink-0 items-center justify-center overflow-hidden bg-transparent p-2 sm:h-[200px] md:h-[235px] md:px-[30px] md:py-3">
        <img
          className="block h-full max-h-full w-full max-w-full object-contain brightness-[1.04] contrast-[1.03] mix-blend-multiply transition-transform duration-450 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.025]"
          src={product.packImage}
          alt={`${product.name} ${product.variety} seed bag`}
        />
      </div>
      <div className="flex min-h-[2.8em] items-center justify-center px-2 pt-1.5 pb-0 text-center md:min-h-[3.2em] md:px-3 md:pt-3">
        <h3 className="m-0 line-clamp-2 font-body text-[13.5px] leading-[1.25] font-semibold tracking-[0.01em] text-[#234b3d] md:text-[21px] md:leading-[1.3]">
          {product.name}
        </h3>
      </div>
      <div className="mb-2.5 md:mb-[17px]">
        <ProductRating rating={product.rating} reviewCount={product.reviewCount} isCard />
      </div>
      <a
        className="mt-auto mb-3 inline-flex items-center justify-center self-center rounded-[6px] border border-[#009f55] bg-[#009f55] px-3 py-[5px] text-[11px] font-bold text-white no-underline transition-colors duration-150 hover:border-[#087c47] hover:bg-[#087c47] md:mb-4 md:rounded-[7px] md:px-[23px] md:py-[9px] md:text-[13px]"
        href={`/?product=${product.id}`}
      >
        Read More
      </a>
    </article>
  )
}
