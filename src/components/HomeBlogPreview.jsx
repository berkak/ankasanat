import { Link } from 'react-router-dom'
import { getFeaturedBlogPosts } from '../constants/blog'
import BlogPreviewCard from './BlogPreviewCard'
import './HomeBlogPreview.css'

export default function HomeBlogPreview() {
  const featuredPosts = getFeaturedBlogPosts()

  return (
    <section id="blog" className="home-blog">
      <div className="container home-blog__inner">
        <span className="home-blog__badge">
          <span className="home-blog__badge-dot" />
          BLOG
        </span>

        <div className="about-page__divider">
          <span className="about-page__divider-track">
            <span className="about-page__divider-scissors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
                <circle cx="6" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <line x1="20" y1="4" x2="8.12" y2="15.88" />
                <line x1="14.47" y1="14.48" x2="20" y2="20" />
              </svg>
            </span>
          </span>
        </div>

        <h2 className="home-blog__title">En Çok Merak Edilenler</h2>
        <p className="home-blog__intro">
          Erzincan&apos;da saç bakımı, boyama ve güzellik hizmetleri hakkında detaylı rehberlerimizi keşfedin.
        </p>

        <div className="home-blog__grid">
          {featuredPosts.map((post) => (
            <BlogPreviewCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="home-blog__cta-wrap">
          <Link to="/blog" className="home-blog__cta">
            Tüm Blog Yazılarını Gör
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
