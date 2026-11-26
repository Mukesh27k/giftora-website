import Image from 'next/image'
import { Download } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { campaignPosts } from '@/lib/campaign'

export function CampaignSection() {
  return (
    <section aria-labelledby="campaign-heading" className="bg-beige">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-burgundy">The Campaign</p>
          <h2 id="campaign-heading" className="mt-5 text-balance font-serif text-5xl font-light leading-[1.05] md:text-6xl">
            Gifting, as seen on <em className="text-burgundy">@giftora</em>
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-ink/70">
            Three square stories from our launch season, each designed at 1080 × 1080 for social sharing.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {campaignPosts.map((post, i) => (
            <li key={post.slug} className={i === 2 ? 'sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:w-full' : undefined}>
              <Reveal delay={i * 0.1}>
                <figure>
                  <div className="relative aspect-square overflow-hidden bg-burgundy-deep shadow-[0_30px_60px_-30px_rgba(40,32,31,0.45)]">
                    <Image src={post.png} alt={post.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-ink/70">
                    <span>
                      <span className="font-serif text-base normal-case italic tracking-normal text-burgundy">{post.number}</span>{' '}
                      {post.label}
                    </span>
                    <a href={post.png} download className="inline-flex min-h-11 items-center gap-2 text-burgundy hover:text-ink">
                      <Download className="size-3.5" strokeWidth={1.5} aria-hidden />
                      PNG<span className="sr-only">: download {post.label} post</span>
                    </a>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
