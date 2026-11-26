'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/contact', label: 'Contact Us' },
]

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (pathname.startsWith('/campaign')) return null

  const solid = scrolled || open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500',
        solid ? 'bg-ivory/95 text-ink shadow-[0_1px_0_0_rgba(214,183,122,0.45)] backdrop-blur-md' : 'bg-transparent text-ivory',
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="group flex flex-col leading-none" aria-label="GIFTORA home">
          <span className="font-serif text-2xl font-medium tracking-[0.32em]">GIFTORA</span>
          <span className={cn('mt-1 text-[0.55rem] uppercase tracking-[0.5em]', solid ? 'text-burgundy' : 'text-gold')}>
            The Art of Gifting
          </span>
        </Link>

        <ul className="hidden items-center gap-12 md:flex">
          {links.map((link) => {
            const active = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className="group relative py-2 text-[0.72rem] font-medium uppercase tracking-[0.28em]"
                >
                  {link.label}
                  <span
                    className={cn(
                      'absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500',
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          className="flex size-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" strokeWidth={1.25} /> : <Menu className="size-5" strokeWidth={1.25} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100svh-5rem)] border-t border-gold/40 bg-ivory px-6 md:hidden"
      >
        <ul className="flex flex-col gap-2 pt-10">
          {links.map((link, i) => (
            <li key={link.href} className="border-b border-border">
              <Link
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className="flex items-baseline gap-4 py-5 font-serif text-4xl text-ink"
              >
                <span className="font-sans text-xs text-gold">0{i + 1}</span>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-muted-foreground">pooja005@gmail.com · Chennai, India</p>
      </div>
    </header>
  )
}
