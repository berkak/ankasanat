import { useState, useEffect, useRef, useCallback, useLayoutEffect, useMemo } from 'react'
import { googleReviews } from '../constants/reviews'
import './Reviews.css'

const GAP = 20
const PER_PAGE = 3

function GoldStars() {
  return (
    <span className="reviews__stars" aria-label="5 yıldız">
      ★★★★★
    </span>
  )
}

function ReviewCard({ review }) {
  return (
    <article className="reviews__card">
      <div className="reviews__card-top">
        <h3 className="reviews__name">{review.name}</h3>
        <GoldStars />
      </div>
      <p className="reviews__text">{review.text}</p>
      <span className="reviews__meta">
        {review.time} • Google üzerinden
      </span>
    </article>
  )
}

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [cardWidth, setCardWidth] = useState(0)
  const [animating, setAnimating] = useState(true)
  const [paused, setPaused] = useState(false)
  const viewportRef = useRef(null)
  const total = googleReviews.length

  const pages = useMemo(() => {
    const chunks = []
    for (let i = 0; i < total; i += PER_PAGE) {
      chunks.push(googleReviews.slice(i, i + PER_PAGE))
    }
    return chunks
  }, [total])

  const maxDesktop = Math.max(0, total - PER_PAGE)
  const maxMobile = Math.max(0, pages.length - 1)
  const maxIndex = isMobile ? maxMobile : maxDesktop

  const measure = useCallback(() => {
    if (isMobile) return

    const viewport = viewportRef.current
    if (!viewport) return

    const width = (viewport.offsetWidth - GAP * (PER_PAGE - 1)) / PER_PAGE
    setCardWidth(width)
  }, [isMobile])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    setCurrent(0)
  }, [isMobile])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  useEffect(() => {
    if (current > maxIndex) setCurrent(maxIndex)
  }, [current, maxIndex])

  const goNext = useCallback(() => {
    setCurrent((i) => {
      if (i >= maxIndex) {
        setAnimating(false)
        return 0
      }
      return i + 1
    })
  }, [maxIndex])

  const goPrev = () => {
    setCurrent((i) => {
      if (i <= 0) {
        setAnimating(false)
        return maxIndex
      }
      return i - 1
    })
  }

  useLayoutEffect(() => {
    if (!animating) {
      const id = requestAnimationFrame(() => setAnimating(true))
      return () => cancelAnimationFrame(id)
    }
  }, [animating])

  useEffect(() => {
    if (paused) return

    const timer = setInterval(goNext, 4500)
    return () => clearInterval(timer)
  }, [paused, goNext])

  const trackClass = `reviews__track ${animating ? '' : 'reviews__track--instant'}${isMobile ? ' reviews__track--pages' : ''}`

  const trackStyle = isMobile
    ? { transform: `translateX(-${current * 100}%)` }
    : {
        transform: `translateX(-${current * (cardWidth + GAP)}px)`,
        '--review-card-width': `${cardWidth}px`,
      }

  return (
    <section id="yorumlar" className="reviews">
      <div className="container reviews__inner">
        <span className="reviews__badge">
          <span className="reviews__badge-dot" />
          MİSAFİRLERİMİZ NE DİYOR?
        </span>

        <h2 className="reviews__title">
          Google <span className="reviews__title-accent">Yorumları</span>
        </h2>

        <div className="reviews__rating">
          <GoldStars />
          <p>Google yorumları üzerinden ortalama puan</p>
        </div>

        <p className="reviews__intro">
          Bunu biz değil, misafirlerimiz söylüyor. <strong>Anka Sanat</strong> deneyimini yaşayanların
          gerçek yorumları. Biz anlatalım istemedik, sözü onlara bıraktık.
        </p>

        <div
          className="reviews__carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button type="button" className="reviews__nav" onClick={goPrev} aria-label="Önceki yorum">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="reviews__viewport" ref={viewportRef}>
            <div className={trackClass} style={trackStyle}>
              {isMobile
                ? pages.map((group, pageIndex) => (
                    <div key={pageIndex} className="reviews__page">
                      {group.map((review) => (
                        <ReviewCard key={review.id} review={review} />
                      ))}
                    </div>
                  ))
                : googleReviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
            </div>
          </div>

          <button type="button" className="reviews__nav" onClick={goNext} aria-label="Sonraki yorum">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <div className="reviews__dots">
          {isMobile
            ? pages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`reviews__dot ${i === current ? 'reviews__dot--active' : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Yorum grubu ${i + 1}`}
                />
              ))
            : googleReviews.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`reviews__dot ${i === current ? 'reviews__dot--active' : ''}`}
                  onClick={() => setCurrent(Math.min(i, maxDesktop))}
                  aria-label={`Yorum ${i + 1}`}
                />
              ))}
        </div>
      </div>
    </section>
  )
}
