'use client'

import { useState, useCallback, useEffect } from 'react'

interface CarouselCard {
  image?: string
  imageAlt?: string
  title: string
  meta?: string
  description?: string
  link: string
  badge?: string
  badgeVariant?: 'primary' | 'secondary'
}

interface Props {
  cards: CarouselCard[]
  title?: string
  viewAllLink?: string
  autoPlay?: boolean
  autoPlayInterval?: number
}

export default function Carousel({
  cards,
  title,
  viewAllLink,
  autoPlay = false,
  autoPlayInterval = 5000,
}: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showControls, setShowControls] = useState(false)
  const cardsPerView = typeof window !== 'undefined'
    ? window.innerWidth < 640
      ? 1
      : window.innerWidth < 1024
        ? 2
        : 3
    : 3
  const maxIndex = Math.max(0, cards.length - cardsPerView)

  const goTo = useCallback((index: number) => {
    setCurrentIndex(Math.max(0, Math.min(index, maxIndex)))
  }, [maxIndex])

  const goPrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo])
  const goNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo])

  useEffect(() => {
    const handleResize = () => {
      const newCardsPerView = window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3
      const newMaxIndex = Math.max(0, cards.length - newCardsPerView)
      setCurrentIndex(Math.min(currentIndex, newMaxIndex))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [cards.length, currentIndex])

  useEffect(() => {
    if (!autoPlay) return
    const timer = setInterval(() => {
      goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1)
    }, autoPlayInterval)
    return () => clearInterval(timer)
  }, [autoPlay, autoPlayInterval, currentIndex, maxIndex, goTo])

  if (cards.length === 0) return null

  return (
    <section className="carousel-section" aria-labelledby={title ? 'carousel-title' : undefined}>
      {(title || viewAllLink) && (
        <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
          {title && <h2 id="carousel-title" style={{ marginBottom: 0 }}>{title}</h2>}
          {viewAllLink && (
            <a href={viewAllLink} className="btn btn-outline btn-sm" style={{ marginTop: title ? '0.5rem' : 0 }}>
              View All
            </a>
          )}
        </div>
      )}

      <div
        className="carousel"
        role="region"
        aria-label={title || 'Content carousel'}
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
        onFocus={() => setShowControls(true)}
        onBlur={() => setShowControls(false)}
      >
        {cards.map((card, i) => (
          <article
            key={card.link}
            className="carousel-card card"
            style={{ transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)` }}
          >
            {card.image && (
              <a href={card.link} className="card-image-link" aria-label={card.title}>
                <img
                  src={card.image}
                  alt={card.imageAlt || card.title}
                  className="card-image"
                  loading="lazy"
                />
                {card.badge && (
                  <span className={`badge ${card.badgeVariant === 'secondary' ? 'badge-secondary' : ''}`} style={{ position: 'absolute', top: '1rem', left: '1rem', zIndex: 1 }}>
                    {card.badge}
                  </span>
                )}
              </a>
            )}
            <div className="card-content">
              {card.badge && !card.image && (
                <span className={`badge ${card.badgeVariant === 'secondary' ? 'badge-secondary' : ''}`} style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
                  {card.badge}
                </span>
              )}
              <h3 className="card-title">
                <a href={card.link}>{card.title}</a>
              </h3>
              {card.meta && <p className="card-meta">{card.meta}</p>}
              {card.description && <p className="card-description">{card.description}</p>}
            </div>
          </article>
        ))}
      </div>

      {cards.length > cardsPerView && (
        <div className="carousel-controls" aria-label="Carousel navigation">
          <button
            className="carousel-btn"
            onClick={goPrev}
            disabled={currentIndex === 0}
            aria-label="Previous"
            aria-disabled={currentIndex === 0}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <div className="carousel-indicators" role="tablist" aria-label="Slide indicators">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === currentIndex}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => goTo(i)}
                className={`carousel-indicator ${i === currentIndex ? 'active' : ''}`}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: i === currentIndex ? 'var(--accent)' : 'var(--border)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              />
            ))}
          </div>
          <button
            className="carousel-btn"
            onClick={goNext}
            disabled={currentIndex >= maxIndex}
            aria-label="Next"
            aria-disabled={currentIndex >= maxIndex}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      )}
    </section>
  )
}