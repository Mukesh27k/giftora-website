import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/reveal'
import { TextLink } from '@/components/lux-link'

const collections = [
  {
    title: 'Personalized Treasures',
    text: 'Engraved keepsakes, monogrammed journals and memory frames, made only for them.',
    image: '/images/collection-personalized.png',
    alt: 'Leather journal with gold foil initials beside an engraved pen and brass keepsake box',
    href: '/products?category=personalized',
  },
  {
    title: 'Luxury Gift Hampers',
    text: 'Generous hampers of artisan chocolate, gourmet treats and fragrant candles.',
    image: '/images/collection-hampers.png',
    alt: 'Burgundy hamper box filled with gourmet jars, chocolates, tea tins and a candle',
    href: '/products?category=hampers',
  },
  {
    title: 'Celebration Specials',
    text: 'Showstopping collections for birthdays, anniversaries and every milestone in between.',
    image: '/images/collection-celebration.png',
    alt: 'Ivory gift box with burgundy ribbon, glowing sparklers and gold confetti',
    href: '/products?category=occasion',
  },
]

export function CollectionSection() {
  return (
    <section aria-labelledby="collections-heading" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-burgundy">Exclusive Collections</p>
            <h2 id="collections-heading" className="mt-5 max-w-2xl text-balance font-serif text-5xl font-light leading-[1.05] md:text-7xl">
              Curated to Make Them <em className="text-burgundy">Smile.</em>
            </h2>
          </div>
          <TextLink href="/products">View every gift</TextLink>
        </Reveal>

        <ul className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {collections.map((c, i) => (
            <li key={c.title} className={i === 1 ? 'md:mt-16' : undefined}>
              <Reveal delay={i * 0.12}>
                <Link href={c.href} className="group block" aria-label={`Explore ${c.title}`}>
                  <div className="relative aspect-[3/4] overflow-hidden bg-beige">
                    <Image
                      src={c.image}
                      alt={c.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-5 top-5 font-serif text-lg italic text-ivory drop-shadow">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-3xl text-ink">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{c.text}</p>
                  <span className="mt-5 inline-flex items-center gap-3 border-b border-gold pb-1 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-burgundy transition-colors group-hover:text-ink">
                    Explore Collection
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
