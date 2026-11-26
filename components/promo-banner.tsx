import { LuxLink } from '@/components/lux-link'
import { Reveal } from '@/components/reveal'

export function PromoBanner() {
  return (
    <section aria-labelledby="promo-heading" className="bg-ivory px-6 pb-24 md:pb-32 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden bg-burgundy px-8 py-20 text-center text-ivory md:py-28">
        <div aria-hidden className="absolute inset-4 border border-gold/40 md:inset-6" />
        <Reveal className="relative">
          <p className="eyebrow text-gold">For every celebration</p>
          <h2 id="promo-heading" className="mx-auto mt-6 max-w-4xl text-balance font-serif text-5xl font-light leading-[1.05] md:text-7xl">
            Make Every Occasion <em className="text-gold">Extraordinary.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-ivory/75">
            Birthdays, weddings, Diwali, anniversaries and quiet thank-yous. There is a GIFTORA for every moment worth remembering.
          </p>
          <div className="mt-10">
            <LuxLink href="/products">Explore All Gifts</LuxLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
