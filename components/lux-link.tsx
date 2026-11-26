import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Variant = 'gold' | 'outline-light' | 'outline-dark' | 'burgundy'

const styles: Record<Variant, string> = {
  gold: 'bg-gold text-ink hover:bg-gold-soft',
  burgundy: 'bg-burgundy text-ivory hover:bg-burgundy-deep',
  'outline-light': 'border border-ivory/50 text-ivory hover:border-gold hover:text-gold',
  'outline-dark': 'border border-ink/30 text-ink hover:border-burgundy hover:text-burgundy',
}

export function LuxLink({
  href,
  children,
  variant = 'gold',
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: Variant
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-3 px-8 text-[0.72rem] font-medium uppercase tracking-[0.28em] transition-colors duration-300',
        styles[variant],
        className,
      )}
    >
      {children}
      <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
    </Link>
  )
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-3 border-b border-gold pb-1 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-burgundy transition-colors hover:text-ink',
        className,
      )}
    >
      {children}
      <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
    </Link>
  )
}
