import type { Metadata } from 'next'
import Image from 'next/image'
import { Suspense } from 'react'
import { PageHero } from '@/components/page-hero'
import { ContactForm } from '@/components/contact-form'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Speak with the GIFTORA concierge in Chennai about personalized gifts, hampers and celebrations.',
}

const info = [
  { label: 'Brand', value: 'GIFTORA' },
  { label: 'Email', value: 'pooja005@gmail.com', href: 'mailto:pooja005@gmail.com' },
  { label: 'Atelier', value: 'Chennai, India' },
  { label: 'Instagram', value: '@giftora' },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Concierge"
        title={
          <>
            Let&apos;s Make Someone&apos;s Day <em className="text-gold">Special.</em>
          </>
        }
        text="Tell us about the person and the moment. We'll help you find, personalize and present the perfect gift."
      />

      <section aria-label="Contact GIFTORA" className="bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:py-28 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-7">
            <h2 className="font-serif text-4xl text-ink md:text-5xl">Write to us</h2>
            <p className="mt-3 mb-10 text-sm text-ink/70">All fields are required.</p>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-gold pt-8">
              <h2 className="eyebrow text-burgundy">The House of GIFTORA</h2>
              <dl className="mt-8 space-y-7">
                {info.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[0.65rem] uppercase tracking-[0.3em] text-ink/50">{item.label}</dt>
                    <dd className="mt-2 font-serif text-2xl text-ink">
                      {item.href ? (
                        <a href={item.href} className="transition-colors hover:text-burgundy">
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-10 border-t border-border pt-6 text-sm leading-relaxed text-ink/70">
                Our concierge replies Monday to Saturday, 10 am to 7 pm IST.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="A closing note" className="relative h-[70svh] min-h-[420px] overflow-hidden bg-burgundy-deep">
        <Image
          src="/images/contact-closing.png"
          alt="A handwritten card with a gold wax seal resting on a burgundy gift box beside rose petals and candlelight"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/90 via-burgundy-deep/30 to-transparent" />
        <div className="relative flex h-full items-end justify-center px-6 pb-16 text-center md:pb-24">
          <Reveal>
            <p className="eyebrow text-gold">With love, from Chennai</p>
            <p className="mt-5 max-w-3xl text-balance font-serif text-4xl font-light italic leading-tight text-ivory md:text-6xl">
              The best gifts are remembered long after they are unwrapped.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
