'use client'

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import Image from 'next/image'
import { MotionConfig } from 'framer-motion'
import { DecryptedLine, HeroArtwork, ReadingProgress, Reveal, TechnologyTicker, TiltedProject } from '../components/portfolio-motion'
import { ArrowDownRight, ArrowUp, ArrowUpRight, AudioLines, Menu, Pause, Play, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

const github = 'https://github.com/AmitabhDey-byte'
const linkedin = 'https://linkedin.com/in/amitabh-dey101'
const projects = [
  {
    name: 'Midori', repo: 'Midori', art: 'midori', category: 'Robotics',
    description: 'Teaching a 12-servo quadruped to walk. A MuJoCo simulation for testing gaits and training navigation policies.',
    tools: 'Python / MuJoCo',
  },
  {
    name: 'BIJA-150M-BASE', repo: 'BIJA-150M-BASE', art: 'bija', category: 'Language models',
    description: 'A 149M-parameter language model trained from scratch on 5.84 billion English tokens, with its own tokenizer.',
    tools: 'Transformers / Byte-level BPE',
  },
  {
    name: 'NAZAR ScamShield', repo: 'NAZAR-ScamShield', art: 'nazar', category: 'Applied security',
    description: 'A web and mobile toolkit that checks suspicious messages, links, and QR codes and explains the signs of a scam.',
    tools: 'FastAPI / React / Expo',
  },
]

function Brand() {
  return <a className="brand" href="/" aria-label="Amitabh Dey, project depot">
    <span className="brand-symbol" aria-hidden="true"><AudioLines /></span>
    Amitabh Dey<span className="amber">.</span>
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open])
  return <header className="topbar">
    <ReadingProgress />
    <div className="container nav-row">
      <Brand />
      <nav id="navigation" aria-label="Main navigation" className={open ? 'nav-links open' : 'nav-links'} onClick={() => setOpen(false)}>
        <a href="#work">Projects</a><a href="#about">About</a>
        <a href={github} rel="noreferrer" target="_blank">GitHub <ArrowUpRight size={13} /></a>
      </nav>
      <a className="contact-link" href="#contact" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight size={16} /></a>
      <button className="menu-toggle" ref={toggle} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </div>
  </header>
}

function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  async function toggle() {
    if (!audio.current) return
    if (!audio.current.paused) return audio.current.pause()
    try {
      setFailed(false)
      await audio.current.play()
    } catch {
      setFailed(true)
    }
  }
  return <div id="studio" className="player" data-playing={playing}>
    <audio ref={audio} preload="none" src="/media/Dandelions.mp3" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
    <button className="play-button" type="button" onClick={toggle} aria-label={playing ? 'Pause Dandelions' : 'Play Dandelions'}>
      {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
    </button>
    <div><span className="mono player-label" role="status">{failed ? 'Playback unavailable' : playing ? 'Now playing' : 'Studio playlist'}</span>
      <span className="track">Dandelions <span>/ Ruth B.</span></span></div>
  </div>
}

const technologies = ['Python', 'MuJoCo', 'PyTorch', 'Transformers', 'React', 'FastAPI', 'PostgreSQL']

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!response.ok) throw new Error('Contact service unavailable')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row">
      <label>Name<input autoComplete="name" name="name" required /></label>
      <label>Email<input autoComplete="email" name="email" type="email" required /></label>
    </div>
    <label>Message<textarea name="message" rows={3} required /></label>
    <button className="button primary" disabled={status === 'sending'} type="submit">{status === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRight size={16} /></button>
    <div role="status" className="form-status">
      {status === 'sent' && 'Thanks for reaching out. I’ve received your message.'}
      {status === 'error' && <>The form couldn’t send your message. You can <a href={linkedin}>reach me on LinkedIn</a>.</>}
    </div>
  </form>
}

export default function Portfolio() {
  useEffect(() => {
    function openNotebook() {
      if (window.location.hash === '#writing') {
        document.querySelector<HTMLDetailsElement>('#writing')?.setAttribute('open', '')
      }
    }
    openNotebook()
    window.addEventListener('hashchange', openNotebook)
    return () => window.removeEventListener('hashchange', openNotebook)
  }, [])

  return <MotionConfig reducedMotion="user">
    <a href="#main" className="skip">Skip to content</a>
    <Header />
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <HeroArtwork />
        <div className="hero-shade" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="signal" />AI &amp; full-stack developer</p>
            <h1 id="hero-title">Systems<br /><DecryptedLine text="that think" /><span className="amber">.</span></h1>
            <p className="hero-intro">I’m <strong>Amitabh Dey</strong>. I build walking robots, train language models, and make software that helps people spot scams.</p>
            <div className="actions"><a className="button primary" href="#work">Explore projects <ArrowDownRight size={17} /></a>
              <a className="button outline" href={github} target="_blank" rel="noreferrer"><FaGithub size={17} /> GitHub profile</a></div>
          </div>
          <MusicPlayer />
        </div>
        <div className="wave" aria-hidden="true">{Array.from({ length: 140 }, (_, i) => {
          const envelope = Math.abs(Math.sin(i * .064) * Math.cos(i * .13))
          return <i key={i} style={{ height: Math.round(4 + 29 * envelope * (.2 + .8 * Math.abs(Math.sin(i * 1.32)))) + 'px', '--delay': (i % 11) * -.14 + 's' } as CSSProperties} />
        })}</div>
      </section>
      <TechnologyTicker items={technologies} />
      <section id="work" className="container work" aria-labelledby="projects-heading">
        <Reveal className="section-head"><div><p className="eyebrow"><span className="dash" />Project index</p><h2 id="projects-heading">Selected work<span className="amber">.</span></h2></div>
          <a className="quiet-link" href={github + '?tab=repositories'} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={16} /></a></Reveal>
        <div className="project-grid">{projects.map((project, index) =>
          <Reveal key={project.repo} delay={index * 0.08}>
          <TiltedProject name={project.name} href={github + '/' + project.repo}>
            <div className="cover"><Image src={'/art/' + project.art + '.webp'} alt="" fill unoptimized sizes="(max-width: 700px) 92vw, 31vw" /></div>
            <div className="project-info"><p className="category">{project.category}</p><div className="project-title"><h3>{project.name}</h3><ArrowUpRight size={23} /></div>
              <p>{project.description}</p><div className="project-tools mono">{project.tools}</div></div>
          </TiltedProject>
          </Reveal>)}</div>
      </section>
      <section id="about" className="about">
        <Reveal className="container split">
          <div><p className="eyebrow"><span className="dash" />About me</p><h2>Behind the<br />builds<span className="amber">.</span></h2></div>
          <div className="about-copy"><p>I like building things I can put to the test.</p><p>Sometimes that means watching a robot find its footing in a simulator. Other times it means reading the first few sentences a model generates after a training run.</p>
            <p>I work across Python, machine learning, and full-stack development. Away from the keyboard, I collect references, read about cities, and spend too long on the perfect playlist.</p>
            <details className="about-detail" id="writing"><summary>From the notebook</summary>
              <dl>
                <dt>Good interfaces have a point of view.</dt><dd>On taste, restraint, and making decisions that help people move.</dd>
                <dt>The underrated joy of shipping small.</dt><dd>Why the best projects often begin with a tiny, slightly weird first step.</dd>
                <dt>Designing for the in-between moments.</dt><dd>Thoughts on loading states, empty states, and everything we usually skip.</dd>
              </dl>
            </details>
            <a className="quiet-link" id="certificates" href="https://www.linkedin.com/in/amitabh-dey101/details/certifications/" target="_blank" rel="noreferrer">
              View certifications on LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>
      <section id="contact" className="container split contact">
        <Reveal><p className="eyebrow"><span className="dash" />Contact</p><h2>Let’s talk<span className="amber">.</span></h2>
          <p className="contact-copy">Have a project in mind or a question about a build? I’d like to hear it.</p>
          <div className="socials"><a href={linkedin}>LinkedIn <ArrowUpRight size={14} /></a><a href={github}>GitHub <ArrowUpRight size={14} /></a><a href="https://www.instagram.com/amitabh_dey/">Instagram <ArrowUpRight size={14} /></a></div>
        </Reveal><ContactForm />
      </section>
    </main>
    <footer><div className="container foot"><Brand /><span className="mono">© 2026 Amitabh Dey</span><a href="#top">Back to top <ArrowUp size={15} /></a></div></footer>
  </MotionConfig>
}
