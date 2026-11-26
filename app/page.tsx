import { Hero } from '@/components/hero'
import { BrandStory } from '@/components/brand-story'
import { CollectionSection } from '@/components/collection-section'
import { PromoBanner } from '@/components/promo-banner'
import { CampaignSection } from '@/components/campaign-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStory />
      <CollectionSection />
      <PromoBanner />
      <CampaignSection />
    </>
  )
}
