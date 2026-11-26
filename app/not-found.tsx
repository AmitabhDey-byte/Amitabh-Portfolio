import Link from 'next/link'

export default function NotFound() {
  return <main className="state-shell"><div className="state-card"><p className="state-code">404 / Amitabh Dey</p><h1>Lost signal<span className="amber">.</span></h1><p>There’s no page at this address.</p><Link className="button primary" href="/">Back to portfolio</Link></div></main>
}
