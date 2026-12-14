import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { cdn } from '@/config/wedding'
import type { Photo } from '@/config/wedding'
import { Finial, Lotus } from './ornaments'

export type ArchShape = 'mughal' | 'cusped' | 'round'

/**
 * SVG clip paths in objectBoundingBox units, so one definition scales to any
 * frame size and aspect ratio. Rendered once per page.
 */
export function ArchClipDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }} focusable="false">
      <defs>
        <clipPath id="arch-mughal" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.34 C0,0.19 0.17,0.12 0.32,0.075 C0.42,0.045 0.47,0.025 0.5,0 C0.53,0.025 0.58,0.045 0.68,0.075 C0.83,0.12 1,0.19 1,0.34 L1,1 Z" />
        </clipPath>
        <clipPath id="arch-cusped" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.38 Q0,0.31 0.05,0.29 Q0.04,0.2 0.12,0.165 Q0.15,0.085 0.25,0.08 Q0.31,0.02 0.4,0.035 Q0.45,0 0.5,0 Q0.55,0 0.6,0.035 Q0.69,0.02 0.75,0.08 Q0.85,0.085 0.88,0.165 Q0.96,0.2 0.95,0.29 Q1,0.31 1,0.38 L1,1 Z" />
        </clipPath>
        <clipPath id="arch-round" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.36 C0,0.16 0.22,0 0.5,0 C0.78,0 1,0.16 1,0.36 L1,1 Z" />
        </clipPath>
      </defs>
    </svg>
  )
}

const WIDTHS = [480, 720, 960, 1400]

export function ArchFrame({
  photo,
  shape = 'mughal',
  tone = 'ivory',
  placeholderTitle,
  placeholderCaption = 'Photograph coming soon',
  sizes = '(min-width: 1024px) 40vw, 90vw',
  eager = false,
  className = '',
}: {
  photo: Photo
  shape?: ArchShape
  tone?: 'ivory' | 'burgundy' | 'midnight'
  placeholderTitle?: string
  placeholderCaption?: string
  sizes?: string
  eager?: boolean
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const showPhoto = photo.src && !failed
  const img = useRef<HTMLImageElement>(null)

  // The image may finish (or fail) before React hydrates and attaches handlers.
  useEffect(() => {
    const el = img.current
    if (el?.complete) {
      if (el.naturalWidth > 0) setLoaded(true)
      else setFailed(true)
    }
  }, [])

  return (
    <figure
      className={`arch arch--${tone} ${className}`}
      style={{ '--arch-ratio': photo.aspectRatio, '--clip': `url(#arch-${shape})` } as CSSProperties}
    >
      <Finial className="arch__finial" />
      <div className="arch__body">
        <div className="arch__outer">
          <div className="arch__inner">
            <div className="arch__photo">
              {showPhoto ? (
                <img
                  ref={img}
                  src={cdn(photo.src!, 960)}
                  srcSet={WIDTHS.map((w) => `${cdn(photo.src!, w)} ${w}w`).join(', ')}
                  sizes={sizes}
                  alt={photo.alt}
                  loading={eager ? 'eager' : 'lazy'}
                  decoding="async"
                  onLoad={() => setLoaded(true)}
                  onError={() => setFailed(true)}
                  className={`arch__img ${loaded ? 'is-loaded' : ''}`}
                  style={{ objectPosition: photo.position ?? 'center' }}
                />
              ) : (
                <div className="arch__placeholder" role="img" aria-label={`${photo.alt} — ${placeholderCaption}`}>
                  <div className="arch__jali" />
                  <div className="arch__placeholder-content">
                    <Lotus className="arch__placeholder-lotus" />
                    {placeholderTitle && <span className="arch__placeholder-title">{placeholderTitle}</span>}
                    <span className="arch__placeholder-caption">{placeholderCaption}</span>
                  </div>
                </div>
              )}
              <div className="arch__glow" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
      <div className="arch__ledge" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </figure>
  )
}
