import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageHero } from '@/components/page-hero'
import { ProductGrid } from '@/components/product-grid'
import { PromoBanner } from '@/components/promo-banner'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Personalized frames, custom mugs, luxury hampers and chocolate gift boxes, curated by GIFTORA.',
}

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Collection"
        title={
          <>
            Find Something <em className="text-gold">Extraordinary.</em>
          </>
        }
        text="Thoughtful gifts, beautiful details and unforgettable surprises."
      />
      <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>
        <ProductGrid />
      </Suspense>
      <PromoBanner />
    </>
  )
}
