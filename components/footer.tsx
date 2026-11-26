'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Footer() {
  const pathname = usePathname()
  if (pathname.startsWith('/campaign')) return null

  return (
    <footer className="bg-burgundy-deep text-ivory">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-10">
        <div className="grid gap-14 border-b border-gold/25 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-4xl tracking-[0.3em]">GIFTORA</p>
            <p className="mt-5 max-w-sm font-serif text-xl italic leading-relaxed text-gold-soft">
              The Art of Making Moments Unforgettable.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-6 space-y-3 text-sm text-ivory/80">
              <li><Link className="transition-colors hover:text-gold" href="/">Home</Link></li>
              <li><Link className="transition-colors hover:text-gold" href="/products">Products</Link></li>
              <li><Link className="transition-colors hover:text-gold" href="/contact">Contact Us</Link></li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow text-gold">Atelier</p>
            <address className="mt-6 space-y-3 text-sm not-italic text-ivory/80">
              <p>Chennai, India</p>
              <p><a className="transition-colors hover:text-gold" href="mailto:pooja005@gmail.com">pooja005@gmail.com</a></p>
              <p>Instagram · @giftora</p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs uppercase tracking-[0.25em] text-ivory/50 md:flex-row md:justify-between">
          <p>© 2026 GIFTORA. All rights reserved.</p>
          <p>Curated with love in Chennai</p>
        </div>
      </div>
    </footer>
  )
}
