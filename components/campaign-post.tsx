import Image from 'next/image'
import type { CampaignPost as Post } from '@/lib/campaign'
import { cn } from '@/lib/utils'

export function CampaignPostCanvas({ post }: { post: Post }) {
  const dark = post.tone === 'dark'
  return (
    <div
      id="campaign-post"
      className={cn('relative h-[1080px] w-[1080px] overflow-hidden', dark ? 'bg-burgundy-deep text-ivory' : 'bg-beige text-ink')}
    >
      <Image src={post.visual} alt="" fill priority sizes="1080px" className="object-cover" />
      <div
        aria-hidden
        className={cn(
          'absolute inset-0',
          dark
            ? 'bg-[linear-gradient(180deg,rgba(36,7,15,0.88)_0%,rgba(36,7,15,0.35)_45%,rgba(36,7,15,0.15)_70%,rgba(36,7,15,0.7)_100%)]'
            : 'bg-[linear-gradient(180deg,rgba(245,239,230,0.92)_0%,rgba(245,239,230,0.45)_45%,rgba(245,239,230,0)_70%,rgba(245,239,230,0.6)_100%)]',
        )}
      />
      <div aria-hidden className="absolute inset-[44px] border border-gold/70" />

      <div className="relative flex h-full flex-col items-center px-[120px] pt-[120px] text-center">
        <p className="text-[18px] font-medium uppercase tracking-[0.5em] text-gold">
          GIFTORA · {post.label}
        </p>
        <h2 className="mt-[40px] font-serif text-[104px] font-light leading-[0.98] text-balance">{post.headline}</h2>
        <div aria-hidden className="mt-[40px] h-px w-[90px] bg-gold" />
        <p className={cn('mt-[34px] font-serif text-[38px] italic', dark ? 'text-gold-soft' : 'text-burgundy')}>{post.subtext}</p>

        <div className="mt-auto flex w-full items-end justify-between pb-[80px] text-[16px] uppercase tracking-[0.4em]">
          <span className={dark ? 'text-ivory/80' : 'text-ink/80'}>giftora.example</span>
          <span className="font-serif text-[40px] normal-case italic tracking-normal text-gold">{post.number}</span>
          <span className={dark ? 'text-ivory/80' : 'text-ink/80'}>@giftora</span>
        </div>
      </div>
    </div>
  )
}
