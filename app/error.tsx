'use client'

export default function ErrorPage({ reset }: { error: Error & { digest?: string }, reset: () => void }) {
  return <main className="state-shell"><div className="state-card"><p className="state-code">500 / runtime wobble</p><h1>Something misfired.</h1><p>The page hit a temporary error. Try again, and if it still acts weird, the contact section is still the best fallback.</p><button className="button button-pink" type="button" onClick={reset}>Try again <span>-&gt;</span></button></div></main>
}
