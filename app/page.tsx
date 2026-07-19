'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Blocks,
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Mail,
  Music2,
  Network,
  Pause,
  Play,
  Rocket,
  Sparkles
} from 'lucide-react'
import { FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'

const projects = [
  {
    number: '01',
    title: 'WasteLens',
    description: 'A CNN-powered waste classifier with image upload, confidence scoring, and disposal guidance.',
    tags: ['React', 'FastAPI', 'PyTorch'],
    href: 'https://github.com/AmitabhDey-byte/CNN-Garbage-classifier',
    accent: 'green',
    icon: BrainCircuit
  },
  {
    number: '02',
    title: 'Bija-5M',
    description: 'A 5-million-parameter decoder-only language model trained from scratch with a custom tokenizer.',
    tags: ['Transformers', 'PyTorch', 'NLP'],
    href: 'https://github.com/AmitabhDey-byte/BIJA-5M-Base',
    accent: 'pink',
    icon: Cpu
  },
  {
    number: '03',
    title: 'SkillChain AI',
    description: 'AI skill verification, GitHub evidence analysis, and portable on-chain credentials on Stellar.',
    tags: ['TypeScript', 'Postgres', 'Stellar'],
    href: 'https://github.com/AmitabhDey-byte/SkillChain_AI',
    accent: 'cyan',
    icon: Network
  },
  {
    number: '04',
    title: 'Nebula Pool',
    description: 'A production-style Stellar testnet dApp with Soroban contracts, wallet flows, and live RPC events.',
    tags: ['Soroban', 'Rust', 'Freighter'],
    href: 'https://github.com/AmitabhDey-byte/dapp-2',
    accent: 'violet',
    icon: Blocks
  },
  {
    number: '05',
    title: 'Mini RAG Search',
    description: 'A compact semantic search engine using embeddings and FAISS for context-aware retrieval.',
    tags: ['Python', 'FAISS', 'Embeddings'],
    href: 'https://github.com/AmitabhDey-byte/semantic-search-engine',
    accent: 'amber',
    icon: Bot
  }
]

const skillGroups = [
  {
    title: 'AI & machine learning',
    copy: 'From computer vision to language models, with the training and evaluation work exposed.',
    skills: ['PyTorch', 'Transformers', 'CNNs', 'Tokenization', 'Embeddings', 'FAISS', 'RAG'],
    icon: BrainCircuit
  },
  {
    title: 'Full-stack systems',
    copy: 'Typed interfaces, resilient APIs, persistence, migrations, and the glue that makes them feel simple.',
    skills: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic'],
    icon: Code2
  },
  {
    title: 'Web3 engineering',
    copy: 'Wallet-aware products backed by testable contracts and real on-chain event flows.',
    skills: ['Stellar', 'Soroban', 'Rust', 'Freighter', 'Smart contracts', 'RPC events'],
    icon: Blocks
  },
  {
    title: 'Shipping discipline',
    copy: 'The less glamorous parts that turn a prototype into something another person can trust.',
    skills: ['REST APIs', 'Testing', 'CI/CD', 'GitHub API', 'Responsive UI', 'Documentation'],
    icon: Rocket
  }
]

const posts = [
  {
    number: '01',
    read: '08 min read',
    title: 'What 5 million parameters taught me about language models.',
    copy: 'A build log on tokenizers, causal attention, noisy evaluation, and the value of treating the first run as a postmortem.',
    href: 'https://github.com/AmitabhDey-byte/BIJA-5M-Base'
  },
  {
    number: '02',
    read: '07 min read',
    title: 'Can proof of skill become portable?',
    copy: 'Inside SkillChain AI: turning repository evidence into structured assessments and wallet-owned credentials.',
    href: 'https://github.com/AmitabhDey-byte/SkillChain_AI'
  },
  {
    number: '03',
    read: '06 min read',
    title: 'Building a dApp reviewers can actually verify.',
    copy: 'Lessons from Nebula Pool on contract evidence, wallet UX, live RPC events, mobile states, and CI that earns trust.',
    href: 'https://github.com/AmitabhDey-byte/dapp-2'
  }
]

function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  async function toggle() {
    if (!audio.current) return
    if (!audio.current.paused) {
      audio.current.pause()
      return
    }
    try {
      await audio.current.play()
    } catch {
      setPlaying(false)
    }
  }

  return (
    <div className="music-player">
      <audio
        ref={audio}
        src="/media/dandelions.mp3"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <div className={`music-art${playing ? ' is-playing' : ''}`}><Music2 aria-hidden="true" /></div>
      <div className="track-copy"><span>Amitabh&apos;s repeat</span><strong>Dandelions</strong><small>Ruth B.</small></div>
      <button className="music-toggle" type="button" onClick={toggle} aria-label={playing ? 'Pause Dandelions' : 'Play Dandelions'}>
        {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </button>
    </div>
  )
}

export default function Home() {
  const [status, setStatus] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending...')
    const form = event.currentTarget
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      })
      if (!response.ok) throw new Error()
      form.reset()
      setStatus('message received - thank you.')
    } catch {
      setStatus('could not send right now - please use one of my socials.')
    }
  }

  return (
    <>
      <div className="noise" />
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark">*</span> amitabh<span className="brand-dot">.</span></a>
        <nav aria-label="Portfolio navigation">
          <a href="#about">about</a>
          <a href="#skills">skills</a>
          <a href="#work">work</a>
          <a href="#writing">writing</a>
          <a href="#contact">contact</a>
        </nav>
        <a className="status" href="#contact"><span /> open to good work</a>
      </header>

      <main>
        <section id="top" className="scene hero scene-signal">
          <div className="scene-art" />
          <div className="hero-layout">
            <div className="hero-copy reveal">
              <p className="eyebrow">Amitabh Dey / portfolio 2026</p>
              <h1>I build systems<br />that <em>think.</em></h1>
              <p className="hero-intro">AI, full-stack, and blockchain builder turning ambitious technical ideas into products people can understand and trust.</p>
              <div className="hero-actions">
                <a className="button button-light" href="#work">Explore the builds <ArrowUpRight aria-hidden="true" /></a>
                <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight aria-hidden="true" /></a>
              </div>
            </div>
            <div className="hero-side reveal">
              <div className="hero-signal"><Sparkles aria-hidden="true" /><span>currently exploring</span><strong>small models, useful agents, verifiable software</strong></div>
              <MusicPlayer />
            </div>
          </div>
          <div className="hero-stamp"><span>scroll</span><b>v</b></div>
          <p className="scene-caption">01 / the introduction</p>
        </section>

        <section id="about" className="scene scene-desk light-scene">
          <div className="scene-art" />
          <div className="section-grid reveal">
            <div><p className="eyebrow">02 / a little context</p><h2>Part engineer,<br /><span>part explorer.</span></h2></div>
            <div className="about-copy">
              <p>I&apos;m Amitabh. I work across machine learning, product engineering, and blockchain, usually wherever the system is complicated and the experience needs to feel calm.</p>
              <p>My repos move from CNN inference to a Transformer trained from scratch, from PostgreSQL-backed APIs to Soroban contracts. Curiosity is the common architecture.</p>
              <a className="text-link dark-link" href="#skills">See the stack <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
          <div className="fact-row reveal">
            <div><b>05</b><span>selected builds</span></div>
            <div><b>04</b><span>technical lanes</span></div>
            <div><b>5M</b><span>small-model parameters</span></div>
          </div>
        </section>

        <section id="skills" className="paper-section skills-section">
          <div className="section-head reveal">
            <div><p className="eyebrow">03 / working knowledge</p><h2>Useful depth,<br /><em>across the stack.</em></h2></div>
            <p>Skills pulled from the systems<br />I&apos;ve actually been building.</p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon
              return (
                <article className="skill-card reveal" key={group.title}>
                  <div className="skill-icon"><Icon aria-hidden="true" /></div>
                  <h3>{group.title}</h3>
                  <p>{group.copy}</p>
                  <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="work" className="scene scene-grid dark-scene">
          <div className="scene-art" />
          <div className="section-head reveal">
            <div><p className="eyebrow">04 / selected GitHub work</p><h2>Five real<br /><em>systems.</em></h2></div>
            <p>AI, APIs, smart contracts,<br />and the product thinking between.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => {
              const Icon = project.icon
              return (
                <a className={`project-card project-${project.accent} reveal`} href={project.href} target="_blank" rel="noreferrer" key={project.number}>
                  <div className="project-top"><span className="project-number">{project.number}</span><span className="project-icon"><Icon aria-hidden="true" /></span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <span className="project-meta">View repository <ArrowUpRight aria-hidden="true" /></span>
                </a>
              )
            })}
          </div>
          <a className="github-cta reveal" href="https://github.com/AmitabhDey-byte" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> Explore all repositories <ArrowUpRight aria-hidden="true" /></a>
        </section>

        <section id="certificates" className="paper-section">
          <div className="section-head reveal">
            <div><p className="eyebrow">05 / proof of practice</p><h2>Certificates &<br /><em>milestones.</em></h2></div>
            <p>The receipts, in case<br />you&apos;re curious.</p>
          </div>
          <div className="certificate-list reveal">
            {[
              ['01', 'Meta Front-End Developer', 'Meta / 2024'],
              ['02', 'Google Data Analytics', 'Google / 2023'],
              ['03', 'Responsive Web Design', 'freeCodeCamp / 2022']
            ].map(([number, name, issuer]) => <div key={number}><span>{number}</span><strong>{name}</strong><small>{issuer}</small><ArrowUpRight aria-hidden="true" /></div>)}
          </div>
        </section>

        <section id="writing" className="scene scene-notes light-scene">
          <div className="scene-art" />
          <div className="section-head reveal">
            <div><p className="eyebrow">06 / build notes</p><h2>Things worth<br /><span>writing down.</span></h2></div>
            <p>Field notes pulled from<br />the work behind the repos.</p>
          </div>
          <div className="post-grid">
            {posts.map((post) => (
              <article className="post-card reveal" key={post.number}>
                <span>{post.number} / {post.read}</span>
                <h3>{post.title}</h3>
                <p>{post.copy}</p>
                <a href={post.href} target="_blank" rel="noreferrer">Read the build notes <ArrowUpRight aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="scene scene-orbit dark-scene contact-section">
          <div className="scene-art" />
          <div className="contact-layout reveal">
            <div>
              <p className="eyebrow">07 / say hello</p>
              <h2>Build something<br /><em>interesting?</em></h2>
              <p className="contact-lede">Tell me what you&apos;re making, learning, or wondering about. My inbox and socials are open.</p>
              <div className="socials">
                <a href="#contact-form"><Mail aria-hidden="true" /><span>Message</span></a>
                <a href="https://github.com/AmitabhDey-byte" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /><span>GitHub</span></a>
                <a href="https://linkedin.com/in/amitabh-dey101" target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden="true" /><span>LinkedIn</span></a>
                <a href="https://www.instagram.com/amitabh_dey/" target="_blank" rel="noreferrer"><FaInstagram aria-hidden="true" /><span>Instagram</span></a>
              </div>
            </div>
            <form id="contact-form" onSubmit={submit}>
              <label>Name<input name="name" required placeholder="Your name" /></label>
              <label>Email<input type="email" name="email" required placeholder="you@example.com" /></label>
              <label>Message<textarea name="message" rows={4} required placeholder="What's on your mind?" /></label>
              <button className="button button-pink" type="submit">Send message <ArrowUpRight aria-hidden="true" /></button>
              <p id="form-status" aria-live="polite">{status}</p>
            </form>
          </div>
          <footer><span>2026 Amitabh Dey</span><span>made with curiosity + caffeine</span><a href="#top">back to top ^</a></footer>
        </section>
      </main>
    </>
  )
}
