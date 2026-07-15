import { useEffect } from 'react'
import { Link, useNavigationType } from 'react-router-dom'
import { blogPosts, BLOG_YEAR } from '../constants/blog'
import './BlogPage.css'

export default function BlogPage() {
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0)
    }
  }, [navigationType])

  return (
    <div className="blog-page">
      <section className="blog-page__hero">
        <div className="container">
          <h1 className="blog-page__title">Blog</h1>
        </div>
      </section>

      <section className="blog-page__content">
        <div className="container">
          <div className="blog-page__grid">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="blog-card"
              >
                <div className="blog-card__media">
                  {post.category && (
                    <span className="blog-card__badge">{post.category}</span>
                  )}
                  <img
                    className="blog-card__image"
                    src={post.cover}
                    alt={post.coverAlt}
                    loading="lazy"
                    width="800"
                    height="520"
                  />
                </div>

                <div className="blog-card__body">
                  <h2 className="blog-card__title">{post.title}</h2>
                  <div className="blog-card__meta">
                    <span className="blog-card__meta-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      {BLOG_YEAR}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
