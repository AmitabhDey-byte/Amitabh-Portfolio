'use client'

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent, type ReactNode } from 'react'
import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion'
import Image from 'next/image'
import { Pause, Play } from 'lucide-react'

const preference = '(prefers-reduced-motion: reduce)'
function subscribe(listener: () => void) {
  const query = window.matchMedia(preference)
  query.addEventListener('change', listener)
  return () => query.removeEventListener('change', listener)
}

function useStillMode() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(preference).matches, () => true)
}

export function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  return <motion.div className="reading-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
}

export function HeroArtwork() {
  const ref = useRef<HTMLDivElement>(null)
  const still = useStillMode()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '13%'])
  return <div className="hero-art" ref={ref} aria-hidden="true">
    <motion.div className="hero-art-layer" style={{ y: still ? 0 : y }}>
      <Image className="hero-image" src="/art/workbench.webp" alt="" fill sizes="100vw" priority unoptimized />
    </motion.div>
  </div>
}

// A monospace-style scramble with each glyph fitted to the final headline.
// Adapted from React Bits DecryptedText. See the adjacent React Bits license.
export function DecryptedLine({ text }: { text: string }) {
  const still = useStillMode()
  const [frame, setFrame] = useState<number | null>(null)
  const [replay, setReplay] = useState(0)
  const steps = text.length + 3
  useEffect(() => {
    if (still) return
    let tick = 0
    setFrame(0)
    const timer = window.setInterval(() => {
      tick++
      setFrame(tick < steps ? tick : null)
      if (tick >= steps) window.clearInterval(timer)
    }, 55)
    return () => window.clearInterval(timer)
  }, [still, replay, steps])

  const glyphs = 'ABDEHIKMNORSTVXY0123456789'
  return <span className="decode-line" onPointerEnter={event => {
    if (!still && frame === null && event.pointerType === 'mouse') setReplay(value => value + 1)
  }}>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">{Array.from(text).map((char, i) => {
      const scrambling = !still && frame !== null && i >= frame - 2 && char !== ' '
      return <span className="decode-cell" key={i}>
        <span className={scrambling ? 'glyph-space' : undefined}>{char}</span>
        {scrambling && <span className="glyph-ink">{glyphs[(i * 7 + frame * 11) % glyphs.length]}</span>}
      </span>
    })}</span>
  </span>
}

const settle = [0.16, 1, 0.3, 1] as const

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const still = useStillMode()
  return <motion.div className={className} initial={false}
    whileInView={still ? undefined : { y: [30, 0], opacity: [0.5, 1] }}
    viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, ease: settle, delay }}>
    {children}
  </motion.div>
}

// React Bits TiltedCard's pointer-relative pitch and yaw, driven by Motion springs.
export function TiltedProject({ href, name, children }: { href: string; name: string; children: ReactNode }) {
  const still = useStillMode()
  const spring = { stiffness: 240, damping: 24 }
  const rotateX = useSpring(0, spring)
  const rotateY = useSpring(0, spring)
  function tilt(event: PointerEvent<HTMLElement>) {
    if (still || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    rotateX.set((0.5 - (event.clientY - box.top) / box.height) * 10)
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 12)
  }
  function reset() {
    rotateX.set(0)
    rotateY.set(0)
  }
  return <div className="tilt-frame" onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
    <motion.a href={href} className="project" aria-label={'Explore ' + name + ' on GitHub'} target="_blank" rel="noreferrer"
      style={{ rotateX: still ? 0 : rotateX, rotateY: still ? 0 : rotateY }}
      whileHover={still ? undefined : { y: -4 }} whileTap={still ? undefined : { scale: 0.99 }}>
      {children}
    </motion.a>
  </div>
}

export function TechnologyTicker({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  return <div className="tool-strip" ref={ref}>
    <div className="container ticker">
      <div className="ticker-window">
        <div className="ticker-track" style={{ animationPlayState: visible && !paused ? 'running' : 'paused' }}>
          {[0, 1].map(copy => <ul key={copy} className="ticker-set" aria-label="Technologies" aria-hidden={copy === 1 || undefined}>
            {items.map(tool => <li key={tool}>{tool}</li>)}
          </ul>)}
        </div>
      </div>
      <button className="ticker-control" type="button" aria-label={paused ? 'Resume technology ticker' : 'Pause technology ticker'}
        onClick={() => setPaused(value => !value)}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>
    </div>
  </div>
}
