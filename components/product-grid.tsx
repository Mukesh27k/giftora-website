'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { categories, formatINR, products, type CategoryId, type Product } from '@/lib/products'
import { cn } from '@/lib/utils'

const isCategory = (v: string | null): v is CategoryId => categories.some((c) => c.id === v)

export function ProductGrid() {
  const params = useSearchParams()
  const initial = params.get('category')
  const [active, setActive] = useState<CategoryId>(isCategory(initial) ? initial : 'all')
  const [selected, setSelected] = useState<Product | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const c = params.get('category')
    setActive(isCategory(c) ? c : 'all')
  }, [params])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selected && !dialog.open) dialog.showModal()
    if (!selected && dialog.open) dialog.close()
  }, [selected])

  const selectCategory = (id: CategoryId) => {
    setActive(id)
    const url = id === 'all' ? '/products' : `/products?category=${id}`
    window.history.replaceState(null, '', url)
  }

  const visible = active === 'all' ? products : products.filter((p) => p.category === active)

  return (
    <section aria-label="Gift catalogue" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-10">
        <div className="flex flex-col gap-6 border-b border-gold/50 pb-6 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by category" className="-mx-6 flex gap-2 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:px-0">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={active === c.id}
                onClick={() => selectCategory(c.id)}
                className={cn(
                  'min-h-11 shrink-0 border px-5 text-[0.68rem] font-medium uppercase tracking-[0.25em] transition-colors',
                  active === c.id
                    ? 'border-burgundy bg-burgundy text-ivory'
                    : 'border-ink/20 text-ink hover:border-burgundy hover:text-burgundy',
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground" aria-live="polite">
            {visible.length} {visible.length === 1 ? 'gift' : 'gifts'}
          </p>
        </div>

        <motion.ul layout className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((product) => (
              <motion.li
                key={product.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={product} onExplore={setSelected} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelected(null)
        }}
        aria-labelledby="product-dialog-title"
        className="m-auto w-[min(56rem,calc(100%-2rem))] max-h-[calc(100svh-2rem)] overflow-y-auto bg-ivory p-0 text-ink backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-square md:aspect-auto">
              <Image src={selected.image} alt={selected.alt} fill sizes="(min-width: 768px) 28rem, 100vw" className="object-cover" />
            </div>
            <div className="relative flex flex-col p-8 md:p-10">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 flex size-11 items-center justify-center text-ink/70 hover:text-burgundy"
                aria-label="Close"
              >
                <X className="size-5" strokeWidth={1.25} />
              </button>
              <p className="eyebrow text-burgundy">{categories.find((c) => c.id === selected.category)?.label}</p>
              <h2 id="product-dialog-title" className="mt-4 font-serif text-4xl leading-tight">
                {selected.name}
              </h2>
              <p className="mt-3 text-lg font-medium text-burgundy">{formatINR(selected.price)}</p>
              <p className="mt-5 text-sm leading-relaxed text-ink/75">{selected.description}</p>
              <ul className="mt-6 space-y-3 border-t border-gold/50 pt-6 text-sm text-ink/80">
                {selected.details.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden className="mt-2 size-1 shrink-0 bg-gold" />
                    {d}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?subject=${encodeURIComponent(`Enquiry: ${selected.name}`)}`}
                className="mt-8 inline-flex min-h-12 items-center justify-center bg-burgundy px-8 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-ivory transition-colors hover:bg-burgundy-deep"
              >
                Enquire about this gift
              </Link>
              <p className="mt-4 text-xs text-muted-foreground">Online ordering is coming soon. Enquire and our concierge will help.</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
