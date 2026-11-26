'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { LuxLink } from '@/components/lux-link'

const GiftBoxScene = dynamic(() => import('@/components/gift-box-3d'), { ssr: false })

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function StaticGift() {
  return (
    <div className="absolute inset-0 flex items-end justify-center pb-10 md:items-center md:justify-end md:pb-0 md:pr-[8vw]">
      <div className="relative aspect-square w-[64vw] max-w-[440px] md:w-[36vw]">
        <div className="absolute inset-0 rounded-full bg-gold/25 blur-3xl" aria-hidden />
        <Image
          src="/images/signature-gift-box.png"
          alt="The GIFTORA signature burgundy gift box with a champagne gold ribbon"
          fill
          priority
          sizes="(min-width: 768px) 36vw, 64vw"
          className="rounded-full object-cover shadow-2xl"
        />
      </div>
    </div>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { margin: '200px' })
  const [webgl, setWebgl] = useState<'pending' | 'yes' | 'no'>('pending')

  const [compact, setCompact] = useState(false)

  useEffect(() => {
    setWebgl(supportsWebGL() ? 'yes' : 'no')
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = () => setCompact(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })

  const introOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0])
  const introY = useTransform(scrollYProgress, [0, 0.16], [0, -60])
  const sceneY = useTransform(scrollYProgress, [0, 0.2], compact ? ['30%', '0%'] : ['0%', '0%'])
  const cueOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0])
  const chapterOpacity = useTransform(scrollYProgress, [0.24, 0.32, 0.5, 0.58], [0, 1, 1, 0])
  const revealOpacity = useTransform(scrollYProgress, [0.66, 0.76, 0.9, 0.96], [0, 1, 1, 0])
  const revealY = useTransform(scrollYProgress, [0.66, 0.78], [40, 0])
  const flashOpacity = useTransform(scrollYProgress, [0.82, 0.95], [0, 0.85])
  const dissolveOpacity = useTransform(scrollYProgress, [0.92, 1], [0, 1])

  const fallback = <StaticGift />

  return (
    <section ref={sectionRef} aria-label="GIFTORA introduction" className="relative h-[360vh] bg-burgundy-deep">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_50%,#7a2340_0%,#4b1226_42%,#24070f_100%)]"
        />
        <div aria-hidden className="absolute inset-x-6 top-24 bottom-6 border border-gold/15 lg:inset-x-10" />

        <motion.div style={{ y: sceneY }} className="absolute inset-0">
          {webgl === 'yes' && (
            <SceneBoundary fallback={fallback}>
              <GiftBoxScene progress={scrollYProgress} active={inView} onError={() => setWebgl('no')} />
            </SceneBoundary>
          )}
          {webgl === 'no' && fallback}
        </motion.div>

        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="relative mx-auto flex h-full max-w-7xl items-start px-6 pt-32 md:items-center md:pt-28 md:pb-10 lg:px-10"
        >
          <div className="max-w-xl text-ivory">
            <p className="eyebrow flex items-center gap-4 text-gold">
              <span className="h-px w-10 bg-gold" aria-hidden />
              The Art of Gifting
            </p>
            <h1 className="mt-6 text-balance font-serif text-[2.6rem] font-light leading-[1.02] sm:text-[min(3.75rem,10svh)] lg:text-[min(5.4rem,10svh)] md:[@media(max-height:700px)]:mt-4">
              Some Moments Deserve <em className="text-gold">More</em> Than Ordinary.
            </h1>
            <p className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-ivory/75 md:text-base md:[@media(max-height:700px)]:mt-4">
              Discover thoughtfully curated gifts and extraordinary surprises designed to make every celebration
              unforgettable.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 md:[@media(max-height:700px)]:mt-6">
              <LuxLink href="/products">Explore Collection</LuxLink>
              <LuxLink href="#story" variant="outline-light">
                Discover Our Story
              </LuxLink>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: chapterOpacity }}
          className="pointer-events-none absolute inset-x-0 top-28 text-center text-ivory md:top-32"
        >
          <p className="eyebrow text-gold">Chapter I</p>
          <p className="mt-3 font-serif text-3xl italic md:text-5xl">The ribbon loosens…</p>
        </motion.div>

        <motion.div
          style={{ opacity: revealOpacity, y: revealY }}
          className="pointer-events-none absolute inset-x-0 bottom-16 px-6 text-center text-ivory md:bottom-20"
        >
          <p className="eyebrow text-gold">Inside every GIFTORA box</p>
          <p className="mx-auto mt-4 max-w-3xl text-balance font-serif text-4xl font-light leading-tight md:text-6xl">
            A moment, waiting to be found.
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: cueOpacity }}
          className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/70 md:[@media(min-height:701px)]:flex"
        >
          <span className="text-[0.65rem] uppercase tracking-[0.4em]">Scroll to unwrap</span>
          <span className="relative h-12 w-px overflow-hidden bg-ivory/20" aria-hidden>
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-gold" />
          </span>
        </motion.div>

        <motion.div
          aria-hidden
          style={{ opacity: flashOpacity }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#fff3d6_0%,rgba(214,183,122,0.75)_35%,rgba(100,28,50,0)_75%)]"
        />
        <motion.div aria-hidden style={{ opacity: dissolveOpacity }} className="pointer-events-none absolute inset-0 bg-beige" />
      </div>
    </section>
  )
}
