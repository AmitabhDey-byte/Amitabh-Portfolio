import Link from 'next/link'

export default function NotFound() {
  return <main className="state-shell"><div className="state-card"><p className="state-code">404 / lost signal</p><h1>This page drifted off.</h1><p>The route you opened is not in the portfolio map. The good stuff is still waiting on the homepage.</p><Link className="button button-light" href="/">Back home <span>-&gt;</span></Link></div></main>
}
