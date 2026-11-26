'use client'

import Image from 'next/image'
import { categories, formatINR, type Product } from '@/lib/products'

export function ProductCard({ product, onExplore }: { product: Product; onExplore: (p: Product) => void }) {
  const category = categories.find((c) => c.id === product.category)?.label
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-beige">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 bg-ivory/90 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.25em] text-burgundy">
          {category}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-2xl leading-tight text-ink md:text-[1.7rem]">{product.name}</h2>
          <p className="shrink-0 text-sm font-medium text-burgundy">{formatINR(product.price)}</p>
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{product.description}</p>
        <button
          type="button"
          onClick={() => onExplore(product)}
          className="mt-6 min-h-12 w-full border border-ink/25 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-ink transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Explore<span className="sr-only"> {product.name}</span>
        </button>
      </div>
    </article>
  )
}
