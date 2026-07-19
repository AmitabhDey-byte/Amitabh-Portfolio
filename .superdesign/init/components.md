# Shared Components

The portfolio is intentionally implemented as a single page and has no separate shared UI primitive directory.

## MusicPlayer

- Source: `app/page.tsx`
- Description: Compact audio control for Amitabh's featured song.
- Props: none

```tsx
function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const toggle = async () => {
    if (!audio.current) return
    if (playing) audio.current.pause()
    else {
      try { await audio.current.play() } catch { return }
    }
    setPlaying(!playing)
  }
  return <div className="music-player"><audio ref={audio} src="/media/dandelions.mp3" onEnded={() => setPlaying(false)} /><div className="music-art">M</div><div className="track-copy"><span>now playing</span><strong>Dandelions</strong><small>Ruth B. / Amitabh's pick</small></div><button type="button" onClick={toggle} aria-label={playing ? 'Pause Dandelions' : 'Play Dandelions'}>{playing ? 'PAUSE' : 'PLAY'}</button></div>
}
```
