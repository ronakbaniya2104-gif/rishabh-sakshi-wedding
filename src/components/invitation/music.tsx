import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { wedding } from '@/config/wedding'
import { RagaScore } from '@/lib/raga-score'

type Status = 'idle' | 'loading' | 'playing' | 'paused' | 'unavailable'

type MusicState = {
  status: Status
  toggle: () => void
}

const MusicContext = createContext<MusicState>({ status: 'idle', toggle: () => {} })

export const useMusic = () => useContext(MusicContext)

/**
 * Keeps one audio source alive for the whole visit, so music never restarts
 * while guests scroll. Playback only begins after a real interaction
 * (tap, click or key press), as browsers require.
 */
export function MusicProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('idle')
  const track = useRef<HTMLAudioElement | null>(null)
  const score = useRef<RagaScore | null>(null)
  const optedOut = useRef(false)
  const statusRef = useRef<Status>('idle')
  useEffect(() => {
    statusRef.current = status
  }, [status])

  const playScore = useCallback(async () => {
    try {
      if (!score.current) score.current = new RagaScore(wedding.music.volume)
      await score.current.start()
      setStatus('playing')
    } catch {
      setStatus('unavailable')
    }
  }, [])

  const play = useCallback(async () => {
    setStatus((s) => (s === 'idle' ? 'loading' : s))
    if (wedding.music.src && !score.current) {
      try {
        if (!track.current) {
          const audio = new Audio(wedding.music.src)
          audio.loop = true
          audio.preload = 'auto'
          audio.volume = wedding.music.volume
          track.current = audio
        }
        await track.current.play()
        setStatus('playing')
        return
      } catch {
        // The file is missing or blocked: fall back to the live score.
        track.current = null
      }
    }
    await playScore()
  }, [playScore])

  const pause = useCallback(() => {
    track.current?.pause()
    void score.current?.stop()
    setStatus('paused')
  }, [])

  const toggle = useCallback(() => {
    const s = statusRef.current
    if (s === 'playing' || s === 'loading') {
      optedOut.current = true
      pause()
    } else if (s !== 'unavailable') {
      optedOut.current = false
      void play()
    }
  }, [pause, play])

  // Start on the visitor's first genuine interaction with the page.
  useEffect(() => {
    const events = ['pointerup', 'keydown', 'touchend'] as const
    const onFirst = (e: Event) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('[data-music-control]')) return
      if (e instanceof KeyboardEvent && ['Tab', 'Shift', 'Alt', 'Meta', 'Control'].includes(e.key)) return
      remove()
      if (!optedOut.current && statusRef.current === 'idle') void play()
    }
    const remove = () => events.forEach((name) => window.removeEventListener(name, onFirst))
    events.forEach((name) => window.addEventListener(name, onFirst, { passive: true }))
    return remove
  }, [play])

  return <MusicContext.Provider value={{ status, toggle }}>{children}</MusicContext.Provider>
}
