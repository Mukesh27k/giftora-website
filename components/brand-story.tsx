import Image from 'next/image'
import { Reveal } from '@/components/reveal'

const values = [
  {
    numeral: 'I',
    title: 'Thoughtfully Curated',
    text: 'Every piece is chosen by hand, from artisan chocolatiers to master engravers, so nothing in the box is ordinary.',
  },
  {
    numeral: 'II',
    title: 'Beautifully Personalized',
    text: 'Names, dates, photographs and handwritten words. We shape every gift around the person receiving it.',
  },
  {
    numeral: 'III',
    title: 'Unforgettable Experiences',
    text: 'From the weight of the box to the first pull of the ribbon, the unwrapping is part of the gift.',
  },
]

export function BrandStory() {
  return (
    <section id="story" aria-labelledby="story-heading" className="scroll-mt-20 bg-beige">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 md:py-32 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div aria-hidden className="absolute -right-4 -top-4 hidden h-full w-full border border-gold md:block" />
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/brand-story.png"
                alt="Hands tying a champagne gold silk ribbon on a burgundy gift box in the GIFTORA atelier"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              The GIFTORA atelier · Chennai
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-burgundy">Our Story</p>
            <h2 id="story-heading" className="mt-5 text-balance font-serif text-5xl font-light leading-[1.05] text-ink md:text-7xl">
              Every Gift Tells a <em className="text-burgundy">Story.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-pretty leading-relaxed text-ink/75">
              GIFTORA began with a simple belief: a gift is not an object, it is a feeling made visible. It is how we
              say <span className="font-serif text-lg italic text-burgundy">I love you</span>,{' '}
              <span className="font-serif text-lg italic text-burgundy">thank you</span> and{' '}
              <span className="font-serif text-lg italic text-burgundy">let&apos;s celebrate</span> when words are not
              quite enough. Every box that leaves our atelier is made to hold that feeling.
            </p>
          </Reveal>

          <ol className="mt-14 border-t border-gold/50">
            {values.map((value, i) => (
              <li key={value.title} className="border-b border-gold/50">
                <Reveal delay={0.1 * i} className="grid gap-3 py-7 sm:grid-cols-[4rem_1fr_1.4fr] sm:items-baseline sm:gap-6">
                  <span className="font-serif text-2xl italic text-gold">{value.numeral}</span>
                  <h3 className="font-serif text-2xl text-ink">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-ink/70">{value.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
