'use client'

export default function ErrorPage({ reset }: { error: Error & { digest?: string }, reset: () => void }) {
  return <main className="state-shell"><div className="state-card"><p className="state-code">500 / Amitabh Dey</p><h1>Page interrupted<span className="amber">.</span></h1><p>Something went wrong while loading the portfolio.</p><button className="button primary" type="button" onClick={reset}>Try again</button></div></main>
}
